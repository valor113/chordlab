import { ref } from 'vue'
import { defineStore } from 'pinia'

export const usePracticeStore = defineStore('practice', () => {
  const chords = ref(['Am', 'C', 'G', 'D'])

  function addChord(chordName) {
    chords.value.push(chordName)
  }

  function removeChord(index) {
    chords.value.splice(index, 1)
  }

  return { chords, addChord, removeChord }
})
