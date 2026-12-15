<script setup>
import { ref, computed } from 'vue'
import ChordSequence from '../components/ChordSequence.vue'
import ChordCard from '../components/ChordCard.vue'
import { chordCatalog } from '../data/chords.js'
import { usePracticeStore } from '../stores/practice.js'

const practiceStore = usePracticeStore()
const chords = computed(() => practiceStore.chords)
const currentIndex = ref(0)

const chordName = computed(() => chords.value[currentIndex.value])

const currentChord = computed(() => chordCatalog.find((chord) => chord.name === chordName.value))

const progressionName = ref('')

function changeChord() {
  if (currentIndex.value < chords.value.length - 1) {
    currentIndex.value += 1
  } else {
    currentIndex.value = 0
  }
}

function handleRemove(index) {
  practiceStore.removeChord(index)
  currentIndex.value = 0
}
</script>

<template>
  <h2>Practice</h2>
  <label for="progression-name">Progression name</label>
  <input id="progression-name" v-model="progressionName" type="text" />

  <button
    type="button"
    :disabled="progressionName.trim() === '' || chords.length === 0"
    @click="practiceStore.saveProgression(progressionName.trim())"
  >
    Save progression
  </button>

  <p>Saved progressions: {{ practiceStore.savedProgressions.length }}</p>

  <ChordCard v-if="currentChord" :chord="currentChord" />
  <p v-if="chords.length === 0">
    Your practice sequence is empty. Add a chord from the Chords page.
  </p>
  <ChordSequence :chords="chords" :currentIndex="currentIndex" @remove="handleRemove" />
  <button :disabled="chords.length === 0" @click="changeChord">Next chord</button>
</template>

<style scoped></style>
