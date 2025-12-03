<template>
  <div @click="$emit('select', user)">
    <div>
      <FontAwesomeIcon :icon="['far', 'circle-user']" />
    </div>

    <p class="text-lg font-semibold">{{ user.name }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

defineProps({
  user: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped></style>
