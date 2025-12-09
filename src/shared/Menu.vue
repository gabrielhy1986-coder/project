<template>
  <nav>
    <MenuButton @toggle="toggleMenu" class="text-azul-personalizado text-2xl"/>

    <div v-if="open">
      
        <LeftSideBar/>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import MenuButton from './MenuButton.vue'
import LeftSideBar from "./LeftSideBar.vue";

const open = ref(false)

const toggleMenu = () => {
  open.value = !open.value
}
</script>
