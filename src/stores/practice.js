import { ref } from 'vue'
import { defineStore } from 'pinia'

export const usePracticeStore = defineStore('practice', () => {
  const chords = ref(['Am', 'C', 'G', 'D'])
  const savedProgressions = ref([])

  function addChord(chordName) {
    chords.value.push(chordName)
  }

  function removeChord(index) {
    chords.value.splice(index, 1)
  }

  function saveProgression(name) {
    const progression = {
      name: name,
      chords: chords.value.slice(),
    }
    savedProgressions.value.push(progression)
  }

  function loadProgression(progression) {
    chords.value = progression.chords.slice()
  }

  return { chords, addChord, removeChord, savedProgressions, saveProgression, loadProgression }
})
