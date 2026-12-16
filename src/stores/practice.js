import { ref } from 'vue'
import { defineStore } from 'pinia'

export const usePracticeStore = defineStore('practice', () => {
  const chords = ref(['Am', 'C', 'G', 'D'])
  const storedProgressions = localStorage.getItem('chordlab-progressions')
  const savedProgressions = ref(storedProgressions === null ? [] : JSON.parse(storedProgressions))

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
    localStorage.setItem('chordlab-progressions', JSON.stringify(savedProgressions.value))
  }

  function loadProgression(progression) {
    chords.value = progression.chords.slice()
  }

  function deleteProgression(index) {
    savedProgressions.value.splice(index, 1)
    localStorage.setItem('chordlab-progressions', JSON.stringify(savedProgressions.value))
  }

  return {
    chords,
    addChord,
    removeChord,
    savedProgressions,
    saveProgression,
    loadProgression,
    deleteProgression,
  }
})
