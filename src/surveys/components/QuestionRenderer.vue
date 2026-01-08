<template>
  <div class="mt-4">
    <div v-if="question.type === 'text'" class="border-b border-gray-300 w-full pb-1 text-gray-400 italic text-sm">
      Línea para respuesta de texto...
    </div>

    <div v-if="question.type === 'radio' || question.type === 'checkbox'" class="space-y-2">
      <div v-for="(_opt, index) in question.options" :key="index" class="flex items-center space-x-2 group/opt">
        <div :class="['w-4 h-4 border-2 border-gray-400 shrink-0', question.type === 'radio' ? 'rounded-full' : 'rounded-sm']"></div>
        <input v-model="question.options![index]" 
        :placeholder="'Opción ' + (index + 1)" 
        class="text-sm outline-none border-b border-transparent focus:border-blue-400 w-full" />
        <button v-if="question.options!.length > 1" @click="store.removeOption(question.id, index)" class="opacity-0 group-hover/opt:opacity-100 text-red-400 px-2">✕</button>
      </div>
      <button @click="store.addOption(question.id)" class="text-[10px] font-bold text-blue-500 mt-2">+ AÑADIR OPCIÓN</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Question } from '../types/survey';
import { useSurveyStore } from '../stores/survey';

defineProps<{ question: Question }>();
const store = useSurveyStore();
</script>
