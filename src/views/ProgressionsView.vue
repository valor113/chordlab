<script setup>
import { usePracticeStore } from '../stores/practice'
import { useRouter } from 'vue-router'
import ProgressionCard from '../components/ProgressionCard.vue'
import EmptyState from '../components/EmptyState.vue'

const practiceStore = usePracticeStore()
const router = useRouter()

function startProgression(progression) {
  practiceStore.loadProgression(progression)
  router.push({ name: 'Practice' })
}
</script>

<template>
  <h2>My progressions</h2>

  <EmptyState
    v-if="practiceStore.savedProgressions.length === 0"
    message="You haven't saved any progressions yet."
  />

  <ul v-else class="cards progressions">
    <li v-for="(progression, index) in practiceStore.savedProgressions" :key="index" class="card">
      <ProgressionCard :progression="progression" />
      <button type="button" @click="startProgression(progression)">Load into practice</button>
      <button class="secondary" type="button" @click="practiceStore.deleteProgression(index)">Delete</button>
    </li>
  </ul>
</template>
