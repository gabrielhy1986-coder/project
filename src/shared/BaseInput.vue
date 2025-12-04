<template>
  <label class="flex flex-col mt-4 text-md">
    <span v-if="label">{{ label }}</span>

    <!-- INPUT -->
    <input class="m-1 border p-2 rounded-lg"
      v-if="kind === 'input'"
      :type="type"
      :placeholder="placeholder"
      v-model="modelValueLocal"
    />

    <!-- SELECT -->
    <select 
      v-else-if="kind === 'select'" 
      v-model="modelValueLocal"
    >
      <option disabled value="">-- Seleccione --</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>

    <!-- CHECKBOXES -->
    <div v-else-if="kind === 'checkbox'">
      <label v-for="opt in options" :key="opt.value" style="display: block;">
        <input
          type="checkbox"
          :value="opt.value"
          v-model="modelValueLocal"
        />
        {{ opt.label }}
      </label>
    </div>

  </label>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: String,
  placeholder: String,
  type: { type: String, default: 'text' },

  // Tipo de input
  kind: { 
    type: String,
    default: "input"  // input | select | checkbox
  },

  // Para select o checkboxes
  options: {
    type: Array,
    default: () => []
  },

  modelValue: {
    type: [String, Array],
    default: ""
  }
})

const emit = defineEmits(['update:modelValue'])

const modelValueLocal = computed({
  get: () => props.modelValue,
  set: v => emit("update:modelValue", v)
})
</script>

