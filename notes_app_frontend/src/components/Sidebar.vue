<script setup lang="ts">
import { computed } from 'vue'
import { useNotesStore, type Note } from '@/store/notesStore'

// Explicitly set a multi-word component name for linting rules
defineOptions({ name: 'NotesSidebar' })

// PUBLIC_INTERFACE
/**
 * Sidebar lists notes, provides search and a button to create a new note.
 * - Emits no events; directly interacts with Pinia store.
 * - Accessibility: list has role="list", items have role="listitem".
 */
const store = useNotesStore()

const notes = computed<Note[]>(() => store.filteredNotes)
const selectedId = computed(() => store.selectedId)
const query = computed({
  get: () => store.query,
  set: (v: string) => store.setQuery(v),
})

const onCreate = () => {
  store.createNote()
}

const onSelect = (id: string) => {
  store.selectNote(id)
}

const onDelete = (e: Event, id: string, title: string) => {
  e.stopPropagation()
  const ok = window.confirm(
    `Delete note "${title || 'Untitled'}"? This action cannot be undone.`
  )
  if (ok) store.deleteNote(id)
}

const formatDate = (ts: number) => {
  const d = new Date(ts)
  return d.toLocaleString()
}
</script>

<template>
  <aside class="sidebar theme-gradient">
    <div class="sidebar-inner">
      <div class="sidebar-header">
        <h1 class="brand">
          NoteEase
          <span class="badge">Ocean Professional</span>
        </h1>
        <button
          class="button button-primary"
          aria-label="Create a new note"
          @click="onCreate"
        >
          + New Note
        </button>
      </div>

      <div class="search-wrap">
        <input
          class="search"
          aria-label="Search notes"
          type="search"
          placeholder="Search by title..."
          v-model="query"
        />
      </div>

      <hr class="divider" />

      <ul class="list notes-list" role="list">
        <transition-group name="slide" tag="template">
          <li
            v-for="note in notes"
            :key="note.id"
            role="listitem"
            class="list-item note-item surface"
            :class="{ active: note.id === selectedId }"
            @click="onSelect(note.id)"
          >
            <div class="note-meta">
              <h3 class="note-title">{{ note.title || 'Untitled' }}</h3>
              <time class="note-time">{{ formatDate(note.updatedAt) }}</time>
            </div>
            <div class="note-actions">
              <button
                class="button button-danger"
                aria-label="Delete note"
                title="Delete"
                @click="(e) => onDelete(e, note.id, note.title)"
              >
                Delete
              </button>
            </div>
          </li>
        </transition-group>
      </ul>

      <p v-if="!notes.length" class="empty-copy">
        No notes yet. Click “New Note” to get started.
      </p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  height: 100%;
  border-right: 1px solid #e5e7eb;
}

.sidebar-inner {
  height: 100%;
  padding: 1rem;
  display: grid;
  grid-template-rows: auto auto auto 1fr;
  gap: 0.75rem;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
}

.brand {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--ocean-text);
  display: flex;
  align-items: center;
  gap: .5rem;
}

.search-wrap {
  position: sticky;
  top: 0;
  z-index: 2;
}

.notes-list {
  display: grid;
  gap: 0.5rem;
  padding-right: 2px;
}

.note-item {
  padding: 0.7rem 0.75rem;
  border: 1px solid #e5e7eb;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem;
  align-items: center;
  cursor: pointer;
}

.note-item.active {
  border-color: var(--ocean-primary);
  box-shadow: 0 0 0 3px var(--ocean-ring);
}

.note-item:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.note-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.note-title {
  font-weight: 700;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.note-time {
  font-size: 0.8rem;
  color: #6b7280;
}

.note-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.empty-copy {
  color: #6b7280;
  font-size: 0.95rem;
  padding: 0.5rem;
}

@media (max-width: 960px) {
  .sidebar {
    order: -1;
  }
}
</style>
