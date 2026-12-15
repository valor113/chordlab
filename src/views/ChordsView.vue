<script setup>
import ChordCard from '../components/ChordCard.vue'
import { chordCatalog } from '../data/chords.js'
import { usePracticeStore } from '../stores/practice.js'

const practiceStore = usePracticeStore()
</script>

<template>
  <h2>Chords</h2>

  <div v-for="chord in chordCatalog" :key="chord.name">
    <ChordCard :chord="chord" />
    <button type="button" @click="practiceStore.addChord(chord.name)">
      Add {{ chord.name }} to practice
    </button>
  </div>
</template>
