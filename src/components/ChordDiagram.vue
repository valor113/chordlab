<script setup>
defineProps(['frets'])
</script>

<template>
  <div class="string-markers">
    <span v-for="(fret, index) in frets" :key="index">
      <template v-if="fret === 'x'">×</template>
      <template v-else-if="fret === '0'">○</template>
    </span>
  </div>
  <div v-for="fretNumber in 3" :key="fretNumber" class="fret-row">
    <span v-if="fretNumber === 1" class="fret-label">1</span>
    <span v-for="(fret, index) in frets" :key="index" class="fret-cell">
      <strong v-if="fret === String(fretNumber)">●</strong>
    </span>
  </div>
</template>

<style scoped>
.string-markers,
.fret-row {
  display: grid;
  grid-template-columns: repeat(6, 1.5rem);
  margin-left: 1.5rem;
  text-align: center;
}

.fret-row {
  position: relative;
}

.fret-cell {
  min-height: 1.5rem;
  border-bottom: 1px solid #888;
  background: linear-gradient(#888, #888) center / 1px 100% no-repeat;
}

.fret-label {
  position: absolute;
  right: 100%;
  width: 1.5rem;
  line-height: 1.5rem;
}
</style>
