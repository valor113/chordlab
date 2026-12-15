<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink :to="{ name: 'Home' }">Home</RouterLink>
    <RouterLink :to="{ name: 'Practice' }">Practice</RouterLink>
    <RouterLink :to="{ name: 'Chords' }">Chords</RouterLink>
    <RouterLink :to="{ name: 'Progressions' }">Progressions</RouterLink>
  </nav>
  <h1>ChordLab</h1>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
}
</style>
