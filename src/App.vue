<template>
  <LoginPage/>
  <CreateUser/>
  <SelectUser/>
  <UsersPage/>
</template>

<script lang="ts" setup>
import LoginPage from './auth/pages/LoginPage.vue';
import CreateUser from './users/pages/CreateUser.vue';
import SelectUser from './users/pages/SelectUser.vue';
import UsersPage from './users/pages/UsersPage.vue';
</script>

<style scoped>
</style>
