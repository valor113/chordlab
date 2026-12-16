<script setup></script>

<template>
  <div class="card home">
    <h2>Home</h2>
    <p>Welcome to the chord practice app!</p>
    <RouterLink :to="{ name: 'Practice' }">Start Practicing</RouterLink>
  </div>
</template>
