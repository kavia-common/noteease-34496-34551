import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export type Note = {
  id: string
  title: string
  content: string
  updatedAt: number
}

const STORAGE_KEY = 'notes_app_data_v1'

// PUBLIC_INTERFACE
export const useNotesStore = defineStore('notes', () => {
  /** In-memory notes list */
  const notes = ref<Note[]>([])
  /** Currently selected note id */
  const selectedId = ref<string | null>(null)
  /** Search query */
  const query = ref('')

  /** Load from localStorage at init */
  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Note[]
        notes.value = parsed.sort((a, b) => b.updatedAt - a.updatedAt)
        if (notes.value.length > 0) {
          selectedId.value = notes.value[0].id
        }
      }
    } catch (e) {
      // If corrupted, ignore and reset
      console.warn('Failed to parse notes from storage', e)
      notes.value = []
      selectedId.value = null
    }
  }

  /** Persist to localStorage whenever notes change */
  watch(
    notes,
    (val) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    },
    { deep: true }
  )

  /** Computed: filtered and sorted notes by query and updatedAt desc */
  const filteredNotes = computed(() => {
    const q = query.value.trim().toLowerCase()
    const list = q.length
      ? notes.value.filter((n) => n.title.toLowerCase().includes(q))
      : notes.value
    return list.slice().sort((a, b) => b.updatedAt - a.updatedAt)
  })

  /** Get the currently selected note */
  const currentNote = computed(() => notes.value.find((n) => n.id === selectedId.value) || null)

  /** Generate unique id */
  const genId = () => `${Date.now()}_${Math.random().toString(16).slice(2)}`

  // PUBLIC_INTERFACE
  const createNote = () => {
    const id = genId()
    const now = Date.now()
    const newNote: Note = {
      id,
      title: 'Untitled',
      content: '',
      updatedAt: now,
    }
    notes.value.unshift(newNote)
    selectedId.value = id
  }

  // PUBLIC_INTERFACE
  const selectNote = (id: string) => {
    selectedId.value = id
  }

  // PUBLIC_INTERFACE
  const updateNote = (id: string, patch: Partial<Omit<Note, 'id'>>) => {
    const idx = notes.value.findIndex((n) => n.id === id)
    if (idx !== -1) {
      notes.value[idx] = {
        ...notes.value[idx],
        ...patch,
        updatedAt: Date.now(),
      }
    }
  }

  // PUBLIC_INTERFACE
  const deleteNote = (id: string) => {
    const idx = notes.value.findIndex((n) => n.id === id)
    if (idx !== -1) {
      notes.value.splice(idx, 1)
    }
    if (selectedId.value === id) {
      selectedId.value = notes.value.length ? notes.value[0].id : null
    }
  }

  // PUBLIC_INTERFACE
  const setQuery = (q: string) => {
    query.value = q
  }

  // Initialize on first use
  if (typeof window !== 'undefined') {
    load()
  }

  return {
    notes,
    selectedId,
    query,
    filteredNotes,
    currentNote,
    createNote,
    selectNote,
    updateNote,
    deleteNote,
    setQuery,
  }
})
