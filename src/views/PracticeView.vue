<script setup>
import { ref, computed } from 'vue'
import ChordSequence from '../components/ChordSequence.vue'

const chords = ['Am', 'C', 'G', 'D']
const currentIndex = ref(0)

const chordName = computed(() => chords[currentIndex.value])

function changeChord() {
  if (currentIndex.value < chords.length - 1) {
    currentIndex.value += 1
  } else {
    currentIndex.value = 0
  }
}
</script>

<template>
  <h1>Practice</h1>
  <p>Current chord: {{ chordName }}</p>
  <ChordSequence :chords="chords" :currentIndex="currentIndex" />
  <button @click="changeChord">Next chord</button>
</template>

<style scoped></style>
