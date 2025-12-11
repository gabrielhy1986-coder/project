<template>
  <div class="grid grid-cols-3 gap-6">

    <div
      v-for="item in items"
      :key="item"
      class="flex flex-col items-center"
    >
      <div class="text-5xl"><FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-7xl pb-3"/></div>
      <p>{{ item }}</p>
    </div>

  </div>
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
defineProps({
  items: Array
});
</script>
