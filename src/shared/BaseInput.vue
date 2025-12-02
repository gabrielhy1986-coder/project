<template>
  <label>
    <span v-if="label">{{ label }}</span>
    <input
      :type="type"
      :placeholder="placeholder"
      v-model="modelValueLocal"
    />
  </label>
</template>

<script setup>
import { computed } from 'vue'

// Definimos props
const props = defineProps({
  label: String,
  modelValue: String,
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' }
})

// Definimos evento de emisión
const emit = defineEmits(['update:modelValue'])

// Computed para manejar v-model local
const modelValueLocal = computed({
  get: () => props.modelValue,
  set: v => emit('update:modelValue', v)
})
</script>
