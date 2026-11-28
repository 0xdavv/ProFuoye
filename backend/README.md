# ProFuoye backend

## Run it

Windows:
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt
    copy .env.example .env

Mac/Linux:
    python -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    cp .env.example .env

Open .env and add your key and model name, then:

    uvicorn main:app --reload

Test it at http://127.0.0.1:8000/docs (try POST /chat there).

## Endpoints

GET  /health     check the server is up
GET  /checklist  the checklist items (id + title) for the frontend to draw
POST /chat       send the chat, get ProFuoye's reply

POST /chat body:
{
  "messages": [
    {"role": "user", "content": "hello"},
    {"role": "assistant", "content": "Hi there! I am ProFuoye..."},
    {"role": "user", "content": "what do I do first?"}
  ],
  "completed": ["birth_certificate"]
}

Response: {"reply": "..."}

The frontend keeps the chat history and ticked items, and sends them every time.

## Updating the info

Edit system_prompt.txt and save. No restart needed, it is read on every message.
Keep {{PROGRESS}} in the file, that is where the student's ticked items are inserted.
If you add or rename a checklist item, change it in both system_prompt.txt and CHECKLIST in main.py.
