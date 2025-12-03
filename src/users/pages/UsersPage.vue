<template>
    <nav>
        <TopBar/>
    </nav>
  <div>

    <!-- LISTA DE USUARIOS (IZQUIERDA) -->
    <section>
      <h2>ELIJA UN USUARIO</h2>

      <div>
        <UserCard
          v-for="user in visibleUsers"
          :key="user.id"
          :user="user"
          @select="selectUser"
        />
      </div>

      <!-- BOTÓN VER MÁS -->
      <div>
        <button @click="loadMore">
          Ver más
        </button>
      </div>
    </section>

    <!-- DETALLES DEL USUARIO (DERECHA) -->
    <section>
      <UserDetailCard />
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import UserCard from "../components/UserCard.vue";
import UserDetailCard from "../components/UserDetailCard.vue";
import { computed } from 'vue';
import TopBar from "@/shared/TopBar.vue";

interface User {
  id: number;
  name: string;
  info: string;
  permissions: string[];
}

// Datos Mock
const users = ref<User[]>([
  { id: 1, name: "Usuario1", info: "Información del Usuario 1", permissions: ["Ver"] },
  { id: 2, name: "Usuario2", info: "Información del Usuario 2", permissions: [] },
  { id: 3, name: "Usuario3", info: "Información del Usuario 3", permissions: [] },
  { id: 4, name: "Usuario4", info: "Información del Usuario 4", permissions: [] },
  { id: 5, name: "Usuario5", info: "Información del Usuario 5", permissions: [] },
  { id: 6, name: "Usuario6", info: "Información del Usuario 6", permissions: [] },
  { id: 7, name: "Usuario7", info: "Información del Usuario 7", permissions: [] },
]);

const itemsToShow = ref(5);
const visibleUsers = computed(() => users.value.slice(0, itemsToShow.value));

const selectedUser = ref<User | null>(null);

const selectUser = (user: User) => {
  selectedUser.value = user;
};

const loadMore = () => {
  itemsToShow.value += 3;
};
</script>

<style scoped></style>
