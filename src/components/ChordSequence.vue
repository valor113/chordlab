<script setup>
defineProps(['chords', 'currentIndex'])
</script>

<template>
  <ol>
    <li v-for="(chord, index) in chords" :key="index">
      {{ chord }}
      <span v-if="index === currentIndex"> ← Current</span>
    </li>
  </ol>
</template>
