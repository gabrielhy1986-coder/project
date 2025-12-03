<template>
    <nav><TopBar/></nav>
    <h2>CREE UN USUARIO</h2>
    <div>
        <BaseInput label="Nombre del Usuario" placeholder="Ingrese nombre del usuario"/>
        <BaseInput 
            label="Tipo de Usuario"
            kind="select"
            v-model="userType"
            :options="[
                { label: 'Administrador', value: 'admin' },
                { label: 'Empleado', value: 'employee' },
                { label: 'Cliente', value: 'client' }
            ]"
        />
        <BaseInput label="Documento" placeholder="Ingrese número de documento"/>
        <BaseInput 
            label="Permisos Específicos"
            kind="checkbox"
            v-model="permisos"
            :options="[
                { label: 'Permiso específico1', value: 'permit1' },
                { label: 'Permiso específico2', value: 'permit2' },
                { label: 'Permiso específico3', value: 'permit3' }
            ]"
    />
    </div>
    <div>
        <BaseButton>Crear</BaseButton>
    </div>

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