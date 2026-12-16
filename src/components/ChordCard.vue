<script setup>
import ChordDiagram from './ChordDiagram.vue'
defineProps(['chord'])
</script>

<template>
  <article class="chord">
    <h3>{{ chord.name }}</h3>
    <p>Frets: {{ chord.frets.join(' | ') }}</p>
    <ChordDiagram :frets="chord.frets" />
  </article>
</template>
