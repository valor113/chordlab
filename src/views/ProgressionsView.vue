<script setup>
import { usePracticeStore } from '../stores/practice'
import { useRouter } from 'vue-router'

const practiceStore = usePracticeStore()
const router = useRouter()

function startProgression(progression) {
  practiceStore.loadProgression(progression)
  router.push({ name: 'Practice' })
}
</script>

<template>
  <h2>My progressions</h2>

  <p v-if="practiceStore.savedProgressions.length === 0">You haven't saved any progressions yet.</p>

  <ul v-else>
    <li v-for="(progression, index) in practiceStore.savedProgressions" :key="index">
      {{ progression.name }}: {{ progression.chords.join(' → ') }}
      <button type="button" @click="startProgression(progression)">Load into practice</button>
    </li>
  </ul>
</template>
