<template>
  <button @click="$emit('toggle')">
    <FontAwesomeIcon :icon="['far', 'circle-user']" />
  </button>
</template>

<script lang="ts" setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

</script>
