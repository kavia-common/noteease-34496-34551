# NoteEase — Ocean Professional

A modern, minimalist notes application built with Vue 3, Vite, and Pinia. Features a responsive two‑pane layout with a sidebar and a main editor, local persistence via localStorage, search, sorting by last updated, autosave, and keyboard shortcuts.

## Features

- Two‑pane layout: sidebar with search and list; main editor with title and content
- Create, select, edit, and delete notes (with confirmation)
- Search/filter by title, sorted by last updated (desc)
- Autosave on input (500ms debounce) + explicit Save button
- Keyboard shortcut: Ctrl/Cmd + S to save, Enter in title focuses content
- Local persistence under localStorage key: `notes_app_data_v1`
- Ocean Professional theme: blue and amber accents, gradients, rounded corners, subtle shadows

## Run locally

- npm install
- npm run dev
- Open http://localhost:3000

## Notes

No backend is required; data persists in the browser only.
