<template>
  <button @click="$emit('toggle')">
    <FontAwesomeIcon :icon="['fas', 'bars']" />
  </button>
</template>

<script lang="ts" setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
// sin lógica extra
</script>
