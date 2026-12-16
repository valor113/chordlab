<script setup>
import { ref, computed } from 'vue'
import ChordSequence from '../components/ChordSequence.vue'
import ChordCard from '../components/ChordCard.vue'
import { chordCatalog } from '../data/chords.js'
import { usePracticeStore } from '../stores/practice.js'
import EmptyState from '../components/EmptyState.vue'

const practiceStore = usePracticeStore()
const chords = computed(() => practiceStore.chords)
const currentIndex = ref(0)

const chordName = computed(() => chords.value[currentIndex.value])

const currentChord = computed(() => chordCatalog.find((chord) => chord.name === chordName.value))

const progressionName = ref('')

const saveMessage = ref('')

function changeChord() {
  if (currentIndex.value < chords.value.length - 1) {
    currentIndex.value += 1
  } else {
    currentIndex.value = 0
  }
}
function previousChord() {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1
  } else {
    currentIndex.value = chords.value.length - 1
  }
}

function handleRemove(index) {
  practiceStore.removeChord(index)
  currentIndex.value = 0
}

function handleSaveProgression() {
  const name = progressionName.value.trim()

  practiceStore.saveProgression(name)
  saveMessage.value = `Saved "${name}".`
  progressionName.value = ''
}
</script>

<template>
  <h2>Practice</h2>
  <div class="card save-form">
    <label for="progression-name">Progression name</label>
    <input id="progression-name" v-model="progressionName" type="text" />

    <button
      type="button"
      :disabled="progressionName.trim() === '' || chords.length === 0"
      @click="handleSaveProgression"
    >
      Save progression
    </button>
    <p role="status">{{ saveMessage }}</p>
    <p>Saved progressions: {{ practiceStore.savedProgressions.length }}</p>
  </div>

  <div class="card practice">
    <ChordCard v-if="currentChord" :chord="currentChord" />
    <EmptyState
      v-if="chords.length === 0"
      message="Your practice sequence is empty. Add a chord from the Chords page."
    />
    <ChordSequence :chords="chords" :currentIndex="currentIndex" @remove="handleRemove" />
    <div class="controls">
      <button :disabled="chords.length === 0" @click="previousChord">Previous chord</button>
      <button :disabled="chords.length === 0" @click="changeChord">Next chord</button>
    </div>
  </div>
</template>

<style scoped></style>
