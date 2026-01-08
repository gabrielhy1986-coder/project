<template>
    <header>
        <TopBar/>
        <SurveyToolbar/>
    </header>
    <main class=" mx-auto bg-azul-personalizado bg-opacity-50 shadow-2xl overflow-y-auto h-screen p-12 relative">

        <section class="max-w-4xl mx-auto mt-8 bg-white shadow-2xl  overflow-y-auto p-12 h-screen  relative">
            
            <div class="border-2 border-dashed border-gray-300 p-6 mb-4 w-5/6">
                <input v-model="surveyStore.header" class="text-2xl font-bold w-4/5 outline-none uppercase placeholder-gray-300" placeholder="ENCABEZADO" />
            </div>
            <div class="border-2 border-dashed border-gray-300 p-6 mb-10 mt-5">
                <input v-model="surveyStore.title" class="text-4xl font-black w-4/5 outline-none uppercase placeholder-gray-300" placeholder="TÍTULO DE LA ENCUESTA" />
            </div>      
            <div class="absolute right-6 top-6 border-2 border-dashed border-gray-300 w-1/6 h-1/6 flex items-center justify-center text-[10px] font-bold text-gray-400">
                LOGO
            </div>

                <draggable 
                v-model="surveyStore.questions" 
                item-key="id"
                handle=".drag-handle"
                ghost-class="bg-blue-50"
                class="max-w-4xl mx-auto mt-8 bg-white shadow-2xl min-h-[80vh] p-12  relative ">

                    <template #item="{ element }">
                    <div class="group border-2 border-dashed border-transparent hover:border-gray-300 p-6 transition-all relative bg-white">
                        <div class="drag-handle absolute -left-8 top-1/2 -translate-y-1/2 cursor-move text-gray-400 text-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 group-hover:delay-0 delay-500">
                        ⠿
                        </div>

                        <div class="flex flex-col">
                        <div class="flex items-center justify-between">
                            <input v-model="element.label" class="font-bold text-xl outline-none w-full bg-transparent" placeholder="Pregunta sin título" />
                            <div class="flex items-center space-x-2 shrink-0">
                            <span class="text-[9px] font-bold text-gray-400 uppercase">Obligatoria</span>
                            <input type="checkbox" v-model="element.required" class="w-4 h-4 accent-black">
                            </div>
                        </div>
                        <QuestionRenderer :question="element" />
                        </div>

                        <button @click="surveyStore.removeQuestion(element.id)" class="absolute -right-2 -top-2 bg-white text-gray-400 hover:text-red-500 rounded-full shadow-sm p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        ✕
                        </button>
                    </div>
                    </template>
                </draggable>
           
    </section>

    </main>
</template>

<script setup lang="ts">
import TopBar from '@/shared/TopBar.vue';
import SurveyToolbar from './components/SurveyToolbar.vue';

import draggable from 'vuedraggable';
import QuestionRenderer from './components/QuestionRenderer.vue';
import { useSurveyStore } from './stores/survey';

const surveyStore = useSurveyStore();


</script>