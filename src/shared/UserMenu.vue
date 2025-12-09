<template>
  <nav>
    <UserButton @toggle="toggleMenu" class="text-azul-personalizado text-4xl"/>

    <div v-if="open">
      
        <RightSideBar/>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import RightSideBar from './RightSideBar.vue';
import UserButton from './layouts/UserButton.vue';

const open = ref(false)

const toggleMenu = () => {
  open.value = !open.value
}
</script>
