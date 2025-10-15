# NoteEase Frontend (Vue 3 + Vite)

This is a simple, modern notes application following the "Ocean Professional" theme.

- Two‑pane layout (Sidebar + Editor)
- Create, edit (title + body), delete with confirmation
- Search/filter by title; sort by last updated
- Autosave (500ms debounce) and Save button
- Local persistence using localStorage (`notes_app_data_v1`)
- Smooth transitions, rounded corners, subtle shadows, and gradients

## Getting started

- npm install
- npm run dev
- Visit http://localhost:3000

## Structure

- src/store/notesStore.ts — Pinia store with localStorage persistence
- src/components/Sidebar.vue — Notes list, search, and actions
- src/components/Editor.vue — Title/body editor with autosave and Save button
- src/assets/styles/theme.css — Theme tokens and UI patterns
- src/assets/styles/base.css — Global layout and transitions
- src/App.vue — App shell composing Sidebar and Editor

For more details, see README_NOTES_APP.md.
