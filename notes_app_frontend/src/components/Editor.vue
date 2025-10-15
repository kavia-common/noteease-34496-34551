<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useNotesStore } from '@/store/notesStore'

// Explicitly set a multi-word component name for linting rules
defineOptions({ name: 'NotesEditor' })

/**
 * Debounce utility: run fn after wait milliseconds since last call.
 * Avoids use of 'any' for eslint by using unknown and generic tuple typing.
 */
function useDebounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  wait = 500
) {
  let t: number | undefined
  const wrapper = (...args: TArgs) => {
    if (t) window.clearTimeout(t)
    t = window.setTimeout(() => fn(...args), wait)
  }
  const cancel = () => {
    if (t) {
      window.clearTimeout(t)
      t = undefined
    }
  }
  return { run: wrapper, cancel }
}

const store = useNotesStore()

const localTitle = ref<string>('')
const localContent = ref<string>('')

/** Sync local editor state with the selected note */
watch(
  () => store.currentNote,
  (n) => {
    localTitle.value = n?.title || ''
    localContent.value = n?.content || ''
  },
  { immediate: true }
)

const doSave = () => {
  if (!store.currentNote) return
  store.updateNote(store.currentNote.id, {
    title: localTitle.value.trim() || 'Untitled',
    content: localContent.value,
  })
}

const { run: autosave, cancel: cancelAutosave } = useDebounce(doSave, 500)

const onTitleInput = () => {
  autosave()
}

const onContentInput = () => {
  autosave()
}

const onKeydown = (e: KeyboardEvent) => {
  // Cmd/Ctrl + S
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
    e.preventDefault()
    doSave()
  }
}

const focusContent = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    const el = document.getElementById('note-content')
    el?.focus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  cancelAutosave()
})
</script>

<template>
  <section class="editor-wrap">
    <div v-if="store.currentNote" class="editor-card card">
      <header class="editor-header">
        <input
          class="input title-input"
          type="text"
          aria-label="Note title"
          placeholder="Title"
          v-model="localTitle"
          @input="onTitleInput"
          @keydown="focusContent"
        />
        <div class="actions">
          <button class="button button-secondary" aria-label="Save note" @click="doSave">
            Save
          </button>
        </div>
      </header>

      <main class="editor-body">
        <textarea
          id="note-content"
          class="textarea content-input"
          aria-label="Note content"
          placeholder="Start typing..."
          v-model="localContent"
          @input="onContentInput"
        />
        <p class="hint">
          Autosaves after 500ms of inactivity.
          Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>S</kbd> to save manually.
        </p>
      </main>
    </div>

    <div v-else class="empty card">
      <h2>No note selected</h2>
      <p>Select a note from the sidebar or create a new one to begin.</p>
    </div>
  </section>
</template>

<style scoped>
.editor-wrap {
  height: 100%;
  padding: 1rem;
}

.editor-card {
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 0.75rem;
  padding: 1rem;
}

.editor-header {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.75rem;
  align-items: center;
}

.title-input {
  font-size: 1.15rem;
  font-weight: 700;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.editor-body {
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 0.5rem;
}

.content-input {
  width: 100%;
  height: 100%;
}

.hint {
  color: #6b7280;
  font-size: 0.85rem;
}

.empty {
  padding: 2rem;
  text-align: center;
}

.empty h2 {
  margin-bottom: 0.5rem;
}
</style>
