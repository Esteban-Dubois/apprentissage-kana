<script setup lang="ts"></script>

<template>
  <header class="navbar">
    <router-link to="/" custom v-slot="{ navigate }">
      <button @click="navigate" type="button" class="nav-btn">Accueil</button>
    </router-link>

    <router-link to="/all" custom v-slot="{ navigate }">
      <button @click="navigate" type="button" class="nav-btn">Les Kanas</button>
    </router-link>

    <router-link to="/qcm" custom v-slot="{ navigate }">
      <button @click="navigate" type="button" class="nav-btn">QCM</button>
    </router-link>
  </header>

  <main>
    <router-view></router-view>
  </main>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  gap: 20px;
  background-color: var(--kawaii-p-100);
  border-bottom: 1px solid var(--kawaii-p-400);
  padding: 12px 24px;
  height: 60px;
  box-sizing: border-box;
}

.nav-btn {
  background-color: var(--kawaii-p-400);
  color: #ffffff;
  border: 1px solid var(--kawaii-p-500);
  border-radius: 6px;
  padding: 8px 24px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.nav-btn:hover {
  background-color: var(--kawaii-p-500);
  transform: translateY(-1px);
}
</style>