<template>
    <header><TopBar/></header>
    
    <main class=" bg-azul-personalizado bg-opacity-50 h-screen">
        <h2 class="flex py-6 pl-12 font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-tight">
            CREE UN USUARIO
        </h2>
        
        <div class="flex flex-col items-center">
            
        <BaseInput label="Nombre del Usuario" placeholder="Ingrese nombre del usuario" class="w-1/3"/>
        <BaseInput label="Tipo de Usuario"  
            class="w-1/3"            
            kind="select"
            v-model="userType"
            :options="[
                { label: 'Administrador', value: 'admin' },
                { label: 'Empleado', value: 'employee' },
                { label: 'Cliente', value: 'client' }
            ]"
        />
        <BaseInput label="Documento" placeholder="Ingrese número de documento" class="w-1/3"/>
        <BaseInput label="Permisos Específicos"
            class="w-1/3"
            kind="checkbox"
            v-model="permisos"
            :options="[
                { label: 'Permiso específico1', value: 'permit1' },
                { label: 'Permiso específico2', value: 'permit2' },
                { label: 'Permiso específico3', value: 'permit3' }
            ]"
        /> 
        <div class="flex items-center">
            <BaseButton type="submit" class="bg-blue-500 text-white mt-14 hover:bg-verde-personalizado hover:text-azul-personalizado w-40">
            Crear
            </BaseButton>
        </div>
        </div>
    </main>
</template>


<script setup>
import { ref } from 'vue'
import TopBar from '@/shared/TopBar.vue'
import BaseInput from "@/shared/BaseInput.vue"
import BaseButton from '@/shared/BaseButton.vue'

const userType = ref("")
const permisos = ref([])
</script>

<style>
</style>