<template>
    <header>
        <TopBar/>
    </header>
    <main class="bg-azul-personalizado bg-opacity-50 h-screen flex flex-col">
        <section class="h-1/2">
            <h1 class="p-5 text-3xl font-semibold">ELIJA UNA PLANTILLA</h1>
            <div class="flex flex-row ml-10">
                <BaseButton class=" items-center m-10 p-4 hover:border-2 hover:border-azul-personalizado">
                    <FontAwesomeIcon icon="fa-solid fa-file-circle-plus" class="text-white text-9xl pb-3"/>
                    <p class="text-lg">Plantilla en Blanco</p>
                
                </BaseButton>
                
                <div class="flex">
                    
                <BaseButton class="flex flex-col items-center m-10 p-4 hover:border-2 hover:border-azul-personalizado">
                    <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                    <p class="text-lg">Plantilla en Blanco</p>                
                </BaseButton>
                    
                <BaseButton class="flex flex-col items-center m-10 p-4 hover:border-2 hover:border-azul-personalizado">
                    <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                    <p class="text-lg">Plantilla en Blanco</p>                
                </BaseButton>
                    
                <BaseButton class="flex flex-col items-center m-10 p-4 hover:border-2 hover:border-azul-personalizado">
                    <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                    <p class="text-lg">Plantilla en Blanco</p>                
                </BaseButton>
                </div>
                <div class="flex items-center ml-11">
                    <BaseButton class="bg-azul-personalizado p-3 text-white hover:bg-verde-personalizado hover:text-azul-personalizado">
                        Ver más
                    </BaseButton>
                </div>
            </div>
        </section>
        <section class="flex h-1/2">
            <div class="w-1/2">
                <h1 class="pl-5 text-2xl font-semibold">Recientes</h1>
                <div class="flex flex-row">
                    
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                        
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                        
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                    <div class="flex items-center ml-11">
                        <BaseButton class="bg-azul-personalizado p-3 text-white hover:bg-verde-personalizado hover:text-azul-personalizado">
                            Ver más
                        </BaseButton>
                    </div>
                </div>
                
            </div>
            
            <div class="w-1/2">
                <h1 class="text-2xl font-semibold">Favoritas</h1>
                <div class="flex flex-row">
                    
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                        
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                        
                    <BaseButton class="flex flex-col items-center mt-10 hover:border-2 hover:border-azul-personalizado">
                        <FontAwesomeIcon icon="fa-solid fa-file-lines" class="text-white text-9xl pb-3"/>
                        <p class="text-lg">Plantilla en Blanco</p>                
                    </BaseButton>
                    <div class="flex items-center ml-11">
                        <BaseButton class="bg-azul-personalizado p-3 text-white hover:bg-verde-personalizado hover:text-azul-personalizado">
                            Ver más
                        </BaseButton>
                    </div>
                </div>
                
            </div>

        </section>
    </main>
</template>

<script setup lang="ts">
import BaseButton from '@/shared/BaseButton.vue';
import TopBar from '@/shared/TopBar.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
</script>