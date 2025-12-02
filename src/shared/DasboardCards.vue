<template>
  <div class="grid grid-cols-3 gap-6">

    <div
      v-for="item in items"
      :key="item"
      class="flex flex-col items-center"
    >
      <div class="text-5xl">📄</div>
      <p>{{ item }}</p>
    </div>

  </div>
</template>

<script setup>
defineProps({
  items: Array
});
</script>
