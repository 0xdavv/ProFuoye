import os
import time
from pathlib import Path
from typing import List, Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors, types
from pydantic import BaseModel

load_dotenv()

# ---------- Config (all from .env) ----------
API_KEYS = [k.strip() for k in os.getenv("GEMINI_API_KEYS", "").split(",") if k.strip()]
MODEL = os.getenv("GEMINI_MODEL", "").strip()

if not API_KEYS:
    raise RuntimeError("Set GEMINI_API_KEYS in your .env file (comma separated for several keys).")
if not MODEL:
    raise RuntimeError("Set GEMINI_MODEL in your .env file (a model with a free API tier).")

PROMPT_FILE = Path(__file__).parent / "system_prompt.txt"
MAX_HISTORY = 20   # only send the last N messages, keeps calls small
MAX_ATTEMPTS = 4   # tries per message (rotates keys, waits a little between tries)

clients = [genai.Client(api_key=k) for k in API_KEYS]

# ---------- Checklist ----------
# The frontend uses this to draw the checklist. The ids are what it sends back in "completed".
# Keep the titles the same as the ones in system_prompt.txt.
CHECKLIST = [
    {"id": "state_of_origin", "title": "State of Origin certificate"},
    {"id": "birth_certificate", "title": "Birth certificate"},
    {"id": "olevel_result", "title": "O level result"},
    {"id": "jamb_result", "title": "JAMB result"},
    {"id": "alevel_result", "title": "A level result"},
    {"id": "jamb_admission_letter", "title": "JAMB admission letter"},
    {"id": "school_admission_letter", "title": "School admission letter"},
    {"id": "guarantor_letter", "title": "Guarantor's letter"},
    {"id": "matriculation_oath", "title": "Matriculation oath"},
    {"id": "attestation_letter", "title": "Attestation letter"},
    {"id": "online_registration", "title": "Online registration"},
    {"id": "manual_registration", "title": "Manual registration"},
]

# ---------- App ----------
app = FastAPI(title="ProFuoye API")

# Open CORS is fine for a hackathon demo. Lock this to your frontend URL later.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Message(BaseModel):
    role: Literal["user", "assistant", "model"]
    content: str


class ChatRequest(BaseModel):
    messages: List[Message]          # the whole chat so far, last one is the student's new message
    completed: List[str] = []        # checklist ids the student has ticked


def build_system_instruction(completed_ids: List[str]) -> str:
    # Read the file on every request, so edits to system_prompt.txt apply without restarting.
    base = PROMPT_FILE.read_text(encoding="utf-8")

    done = [i["title"] for i in CHECKLIST if i["id"] in completed_ids]
    not_done = [i["title"] for i in CHECKLIST if i["id"] not in completed_ids]

    block = (
        "STUDENT PROGRESS (sent by the app, treat the ticked items as done)\n"
        f"Ticked as done: {', '.join(done) if done else 'nothing yet'}\n"
        f"Not ticked yet: {', '.join(not_done) if not_done else 'nothing, all done'}\n"
        "The student may also tell you in chat what they have done. Use both."
    )

    if "{{PROGRESS}}" in base:
        return base.replace("{{PROGRESS}}", block)
    return base + "\n\n" + block


def call_gemini(contents, system_instruction: str) -> str:
    last_error = None
    for attempt in range(MAX_ATTEMPTS):
        client = clients[attempt % len(clients)]   # move to the next key on each retry
        try:
            response = client.models.generate_content(
                model=MODEL,
                contents=contents,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.4,
                ),
            )
            text = response.text
            if text:
                return text
            return "Sorry, I could not come up with an answer. Please try asking again."
        except errors.APIError as e:
            last_error = e
            # 429 = rate limited, 500/503 = Google is busy. Wait a bit and try again.
            if e.code in (429, 500, 503):
                time.sleep(1 + attempt)
                continue
            raise
    raise last_error


@app.get("/health")
def health():
    return {"status": "ok", "model": MODEL, "keys_loaded": len(clients)}


@app.get("/checklist")
def get_checklist():
    return {"items": CHECKLIST}


@app.post("/chat")
def chat(req: ChatRequest):
    if not req.messages or req.messages[-1].role != "user":
        raise HTTPException(status_code=400, detail="The last message must be from the user.")

    recent = req.messages[-MAX_HISTORY:]
    # Gemini wants the conversation to start with a user message.
    while recent and recent[0].role != "user":
        recent = recent[1:]

    contents = [
        types.Content(
            role="user" if m.role == "user" else "model",
            parts=[types.Part(text=m.content)],
        )
        for m in recent
    ]

    system_instruction = build_system_instruction(req.completed)

    try:
        reply = call_gemini(contents, system_instruction)
    except errors.APIError as e:
        print(f"Gemini error {e.code}: {e}")
        raise HTTPException(
            status_code=503,
            detail="ProFuoye is busy right now. Please try again in a few seconds.",
        )

    return {"reply": reply}
