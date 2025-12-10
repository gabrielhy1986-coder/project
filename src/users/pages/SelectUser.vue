<template>
    <header>
        <TopBar/>
    </header>

    <main class="bg-azul-personalizado bg-opacity-50 h-screen flex">
        <section class="w-3/5">
        <h2  class="py-6 pl-12 font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-tight">
            ELIJA UN USUARIO
        </h2>
        <div>
            <BaseButton class="bg-azul-personalizado text-white hover:bg-verde-personalizado hover:text-azul-personalizado">Ver más</BaseButton>
        </div>
        </section>
        <aside class="w-2/5">
            <div class="flex justify-end mr-8 text-sm font-semibold tracking-tight ">  
                <div class="px-2 flex flex-col items-center">
                <BaseButton class="flex flex-col items-center hover:border-2 border-azul-personalizado"> PERMISOS
                    <FontAwesomeIcon icon="fa-regular fa-star" class="p-2 text-black text-3xl"/>
                </BaseButton>
                    
                </div>
                <BaseButton class="flex flex-col items-center hover:border-2 border-azul-personalizado"> EDITAR
                    <FontAwesomeIcon icon="fa-solid fa-pencil" class="p-2 text-black text-3xl"/>
                </BaseButton>
                <BaseButton class="flex flex-col items-center hover:border-2 border-azul-personalizado"> ELIMINAR
                   <FontAwesomeIcon icon="fa-regular fa-trash-can" class="p-2 text-black text-3xl"/>
                </BaseButton>
                

            </div>
        </aside>
    </main>
    
</template>

<script setup lang="ts">
import BaseButton from '@/shared/BaseButton.vue';
import TopBar from '@/shared/TopBar.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
</script>

