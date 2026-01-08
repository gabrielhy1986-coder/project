<template>
  <header class="bg-verde-personalizado bg-opacity-50 p-2 flex items-center justify-between border-b border-gray-400 sticky top-0 z-40">
    <div class="flex items-center space-x-8 px-4 text-[10px] font-bold">
      <div class="flex flex-col">
        <span>TIPO DE PREGUNTA</span>
        <div class="flex space-x-4 text-xl mt-1">
          <button @click="store.addQuestion('text')" class="hover:scale-110 transition-transform" title="Texto">TT</button>
          <button @click="store.addQuestion('radio')" class="hover:scale-110 transition-transform" title="Única">◯</button>
          <button @click="store.addQuestion('checkbox')" class="hover:scale-110 transition-transform" title="Múltiple">☑</button>
        </div>
      </div>
    </div>
    <BaseButton class="bg-azul-personalizado text-white px-6 py-1 rounded hover:bg-purple-400 hover:text-gray-600 font-bold mr-4"
        @click="store.publishSurvey" >
        PUBLICAR
    </BaseButton>
  </header>
</template>

<script setup lang="ts">
import BaseButton from '@/shared/BaseButton.vue';
import { useSurveyStore } from '../stores/survey';
const store = useSurveyStore();
</script>

