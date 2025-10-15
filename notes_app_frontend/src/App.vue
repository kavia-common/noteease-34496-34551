<script setup lang="ts">
import NotesSidebar from '@/components/Sidebar.vue'
import NotesEditor from '@/components/Editor.vue'
</script>

<template>
  <div class="app-shell">
    <NotesSidebar />
    <NotesEditor />
  </div>
</template>

<style scoped>
/* Layout handled by base.css .app-shell */
</style>
