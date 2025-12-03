<template>
  <div>

    <div>
      <div>
        <span>PERMISOS</span>
        <FontAwesomeIcon :icon="['far', 'star']" />
      </div>

      <div>
        <span>EDITAR</span>
        <FontAwesomeIcon :icon="['fas', 'pen']"/>
      </div>

      <div>
        <span>ELIMINAR</span>
        <FontAwesomeIcon :icon="['fas', 'trash']"/>
      </div>
    </div>

    <div v-if="user">
      <h2>{{ user.name }}</h2>

      <h3>Información del Usuario</h3>
      <p>{{ user.info }}</p>

      <h3>Permisos Asignados</h3>

      <ul>
        <li v-for="(perm, index) in user.permissions" :key="index">
          {{ perm }}
        </li>
      </ul>
    </div>

    <div v-else>
      Seleccione un usuario para ver la información.
    </div>

  </div>
</template>

<script setup lang="ts">

defineProps({
  user: {
    type: Object,
    default: null,
  },
});
</script>

<style scoped></style>
