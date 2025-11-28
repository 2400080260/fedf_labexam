# Live Search Browser

Small Vite + React demo that implements a live-search over a static `students` array.

Run (PowerShell):

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

Next suggested improvements:
- Add debounce to the input to avoid filtering on every keystroke.
- Highlight matched substrings in results.
- Improve ID searching (numeric-only handling, partial matches).
- Add keyboard accessibility and ARIA attributes.
- Add unit tests with Jest + Testing Library.
