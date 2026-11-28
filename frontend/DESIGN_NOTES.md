# ProFuoye Design Notes

Reference design tokens and component styles extracted from the 6 HTML screens in `stitch-reference/`.

## 1. Design Tokens (Configured in `src/index.css` via `@theme`)

### Colors
- **Semantic status:**
  - `success`: `#146C43`, `on-success`: `#FFFFFF`, `success-container`: `#D1F2E0`, `on-success-container`: `#0B462B`
  - `warning`: `#8A5300`, `on-warning`: `#FFFFFF`, `warning-container`: `#FFF0D4`, `on-warning-container`: `#5C3600` (defined in theme; not used for checklist badges—see placeholders section)
- **Light surface & brand palette (active UI):**
  - Primary: `light-primary` (`#004527`), `light-on-primary` (`#FFFFFF`), `light-primary-container` (`#155E3A`), `light-on-primary-container` (`#FFFFFF`), `light-primary-tint` (`#E6F4EC`), `light-on-primary-tint` (`#00391F`)
  - Secondary: `light-secondary` (`#4A6452`), `light-on-secondary` (`#FFFFFF`), `light-secondary-container` (`#CAE7D0`), `light-on-secondary-container` (`#1D3526`)
  - Tertiary: `light-tertiary` (`#65272C`), `light-on-tertiary` (`#FFFFFF`)
  - Error: `light-error` (`#BA1A1A`), `light-on-error` (`#FFFFFF`), `light-error-container` (`#FFDAD6`), `light-on-error-container` (`#93000A`)
  - Surfaces: `light-background` / `light-surface` (`#F7FAF4`), `light-surface-dim` (`#D8DBD5`), `light-surface-bright` / `light-surface-container-lowest` (`#FFFFFF`), `light-surface-container-low` (`#F2F4EF`), `light-surface-container` (`#ECEFE9`), `light-surface-container-high` (`#E6E9E3`), `light-surface-container-highest` (`#E0E3DE`)
  - Content & borders: `light-on-background` / `light-on-surface` (`#191C19`), `light-surface-variant` (`#DBE5DB`), `light-on-surface-variant` (`#404942`), `light-outline` (`#707971`), `light-outline-variant` (`#BFC9BF`)
  - Inverse: `light-inverse-surface` (`#2D312E`), `light-inverse-on-surface` (`#EFF2EC`), `light-inverse-primary` (`#8FD6A8`)
- **Dark palette (`dark-*`):** All 27 `dark-*` tokens from Stitch are ported into `@theme` for token parity, though the app uses the light palette only.

### Spacing (`gutter-*`)
- `gutter-xs`: `4px`
- `gutter-sm`: `8px`
- `gutter-md`: `16px`
- `gutter-lg`: `24px`
- `gutter-xl`: `32px`
- `section`: `48px`
- `page-margin`: `16px`

### Border Radius
- `sm`: `6px`
- `DEFAULT` (`rounded`): `12px`
- `md`: `14px`
- `lg`: `16px`
- `xl`: `24px`
- `full`: `9999px`

### Transitions
- Durations: `duration-state-change` (`120ms`), `duration-surface-enter` (`240ms`), `duration-surface-exit` (`160ms`)
- Delays: `delay-state-change` (`0ms`), `delay-surface-enter` (`0ms`), `delay-surface-exit` (`0ms`)
- Timing functions: `ease-state-change` (`ease-out`), `ease-surface-enter` (`cubic-bezier(0.2, 0, 0, 1)`), `ease-surface-exit` (`cubic-bezier(0.3, 0, 1, 1)`)

## 2. Font Families & Where Each Font Is Used

- **Plus Jakarta Sans** (`font-display`, `font-headline`, `font-title`):
  - App title `"ProFuoye"` (`font-headline text-title-lg` on mobile, `text-headline-md` on desktop)
  - Section headings `"My checklist"` (`font-headline text-title-lg`, `text-headline-md` in drawer)
  - Empty state card title `"Freshers Onboarding Checklist"` (`font-headline text-title-md`)
  - Celebration banner heading (`font-headline text-title-md`)
- **Instrument Sans** (`font-body`, `font-label`):
  - Base body font (`body` defaults to `font-body`)
  - Chat messages (`font-body text-body-md`), subtitles and helper text (`font-body text-body-sm`), checklist item titles (`font-body text-body-md`), input field (`font-body text-body-md`)
  - Sender name `"ProFuoye"`, quick reply chips, status badges, and secondary buttons (`font-label text-label-md` / `text-label-lg`)
- **Red Hat Mono** (`font-mono`):
  - Progress indicators with `tabular-nums`: `"X of 12 done"` in header `ProgressPill` and drawer header, `"X / 12"` in `ChecklistPanel` and `EmptyStateCard` (`font-mono text-mono-md tabular-nums`)

### Typography Scale
- `display-lg`: `36px / 44px`, `-0.5px`, `700`
- `display-lg-mobile`: `28px / 36px`, `-0.25px`, `700`
- `headline-lg`: `24px / 32px`, `-0.2px`, `700`
- `headline-md`: `20px / 28px`, `-0.1px`, `600`
- `title-lg`: `18px / 26px`, `0px`, `600`
- `title-md`: `16px / 22px`, `0px`, `600`
- `body-lg`: `16px / 24px`, `0px`, `400`
- `body-md`: `15px / 22px`, `0px`, `400`
- `body-sm`: `13px / 18px`, `0.1px`, `400`
- `label-lg`: `14px / 20px`, `0.1px`, `600`
- `label-md`: `12px / 16px`, `0.2px`, `600`
- `label-sm`: `11px / 14px`, `0.3px`, `600`
- `mono-md`: `13px / 18px`, `0px`, `500`

## 3. Shared Component Styles

- **Bot bubble:** Left-aligned (`flex items-start gap-gutter-sm`, `max-w-[88%]` on mobile, `lg:max-w-[78%]` on desktop). Avatar is a circular badge (`w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-light-primary-tint border border-light-outline-variant`) with filled `school` Material Symbol (`text-light-primary`). Bubble uses `rounded-lg rounded-tl-sm border border-light-outline-variant/40`, `bg-light-surface-container-lowest shadow-[0_2px_10px_rgba(0,69,39,0.05)] px-gutter-md py-gutter-sm` on mobile and `bg-light-surface-container-low px-gutter-md py-gutter-md` on desktop, with optional `"ProFuoye"` label (`font-label text-label-md text-light-on-surface-variant`).
- **Student bubble:** Right-aligned (`flex items-end justify-end self-end max-w-[82%] lg:max-w-[75%]`) with `bg-light-primary text-light-on-primary rounded-lg rounded-br-sm px-gutter-md py-gutter-sm shadow-sm` and `font-body text-body-md text-pretty`.
- **Chip (`chip-suggestion`):** Pill button (`rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-primary-tint hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change`). Mobile uses `px-gutter-md py-1.5` with `text-label-md` in a horizontal scroll row; desktop uses `px-gutter-md py-gutter-xs shadow-sm` with `text-label-lg` wrapped.
- **Icon button (`button-icon`):** `w-11 h-11 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.96] transition-colors transition-transform duration-state-change ease-state-change shrink-0` containing the `send` Material Symbol (`text-[20px]`).
- **Secondary button (`button-secondary`):** Mobile checklist trigger pill (`inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-10 rounded-full bg-light-primary-tint text-light-on-primary-tint border border-light-primary/30 hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change shrink-0`) with `checklist` icon (`text-[18px]`) and `font-label text-label-lg`.
- **Input (`input-field-text`):** Full-width pill text input (`w-full px-gutter-md py-gutter-sm min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change ease-state-change`) paired with an `sr-only` label.
- **Progress ring (`ProgressPill`):** Pill container (`rounded-full`) with an inline `-rotate-90` SVG (`viewBox="0 0 36 36"`, circle radius `14`, circumference `87.96`). Track stroke `#DBE5DB`; active stroke `#004527` (`#146C43` at 12/12). Container styles adapt by state: neutral (`bg-light-surface-container-low border-light-outline-variant/60 text-light-on-surface-variant`) at 0/12, active (`bg-light-primary-tint border-light-outline-variant/60 text-light-on-primary-tint`) in progress, and celebration (`bg-success-container border-success/25 text-on-success-container`) at 12/12.
- **Progress bar:** `w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden` (`h-2` inside `EmptyStateCard`), with fill `h-full rounded-full transition-all duration-state-change`, `bg-light-primary` normally and `bg-success` at 100%.
- **Status badges:** Pill badges (`shrink-0 px-gutter-sm py-0.5 rounded-full font-label text-label-md`):
  - `Done`: `bg-success-container text-on-success-container` (row title has `line-through text-light-on-surface-variant`)
  - `Next step`: `bg-light-primary text-light-on-primary` (row container highlighted with `bg-light-primary-tint border-2 border-light-primary`, title `font-semibold text-light-on-primary-tint`)
  - `Not started`: `bg-light-surface-container text-light-on-surface-variant` (row title `text-light-on-surface`)
- **Success banner (`banner-success`):** `flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded-lg bg-success-container text-on-success-container border border-success/20` with filled `celebration` icon (`text-[24px] text-success shrink-0`).
- **Error banner (`banner-error`):** `flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-error-container text-light-on-error-container border border-light-error/20` with `error` icon (`text-[20px] text-light-error shrink-0`) and a pill `Retry` button (`rounded-full bg-light-surface-container-lowest text-light-on-error-container hover:bg-light-surface-container`).
- **Drawer (`ChecklistDrawer`):** Fixed mobile bottom-sheet scrim (`fixed inset-0 z-30 bg-light-on-surface/40 flex flex-col justify-end`) wrapping a top-rounded sheet (`bg-light-surface-container-lowest rounded-t-xl px-gutter-md pt-gutter-sm pb-gutter-lg max-h-[82dvh] flex flex-col gap-gutter-md shadow-[0_-8px_32px_rgba(0,0,0,0.12)]`), top drag handle (`w-10 h-1 rounded-full bg-light-outline-variant mx-auto`), header with close icon button (`w-9 h-9 rounded-full bg-light-surface-container-low`), progress bar, and scrollable checklist.

## 4. Placeholder things in the Stitch files that I will NOT copy

- **Fake messages:** All hardcoded student questions and follow-up bot replies across `desktop-main.html`, `mobile-main.html`, `state-all-done.html`, and `state-error.html` will NOT be copied. Only the single official local greeting is rendered on a fresh chat; all subsequent replies come from `POST /chat`.
- **Hardcoded heights:** Fixed pixel heights such as `min-h-[1024px]`, `min-h-[884px]`, `min-h-[780px]`, and `max-h-[724px]` will NOT be copied. They will be replaced with viewport-relative classes (`min-h-screen`, `h-dvh`, `max-h-[82dvh]`) as indicated by `data-stitch-vh`.
- **"Pending" status:** Item 5 (`A level result`) in `desktop-main.html` and `state-drawer.html` shows a `"Pending"` badge with `bg-warning-container text-on-warning-container`. Per project rules, only `Done`, `Next step`, and `Not started` statuses will be used.
- **Inline scripts:** All `<script>` blocks in the Stitch files (CDN Tailwind runtime config, `toggleItem`, `sendQuickReply`, `handleSend`, `appendStudentMessage`, `openDrawer`, `closeDrawer`, inline `onclick`/`onsubmit` handlers, and `innerHTML` DOM manipulation) will NOT be copied. State and actions will live in `useProfuoye` via `useReducer`, with no `dangerouslySetInnerHTML`.
