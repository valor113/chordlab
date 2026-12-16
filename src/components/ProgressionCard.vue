<script setup>
defineProps(['progression'])
</script>

<template>
  <article>
    <h3>{{ progression.name }}</h3>
    <p>{{ progression.chords.join(' → ') }}</p>
  </article>
</template>
