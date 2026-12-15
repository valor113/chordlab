<script setup>
defineProps(['chords', 'currentIndex'])
const emit = defineEmits(['remove'])
</script>

<template>
  <ol>
    <li v-for="(chord, index) in chords" :key="index">
      {{ chord }}
      <span v-if="index === currentIndex"> ← Current</span>
      <button type="button" @click="emit('remove', index)">Remove</button>
    </li>
  </ol>
</template>
