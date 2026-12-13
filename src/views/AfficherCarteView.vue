<script setup lang="ts">

import { useGetKanaStore } from '@/stores/getKana';
import { ref, onMounted } from 'vue';

const getKanaStore = useGetKanaStore();

const romajiIsActive = ref(false);

onMounted(() => {
  getKanaStore.getAllKanas();
})

const activeKanaId = ref<string | null>(null);

function switchRomajiAndChar(id: string) {
  if (activeKanaId.value === id) {
    activeKanaId.value = null;
  } else {
    activeKanaId.value = id;
  }
}

</script>

<template>

  <br></br>

  <div class="kana-card-grid">
    <div class="kana-card" @click="switchRomajiAndChar(kana.id)" v-for="kana in getKanaStore.kanaList" :key="kana.id">
      <p v-if="activeKanaId === kana.id">{{ kana.romaji }}</p>
      <p v-else>{{ kana.char }}</p>
    </div>
  </div>

  <br></br>

</template>



<style scoped>

  .kana-card-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
    max-width: 70%; 
    margin: 0 auto;
  }

  .kana-card {
    font-family: 'NotoSansJP', sans-serif;
    display: flex; 
    justify-content: center; 
    align-items: center;
    border: 1px solid var(--kawaii-w-500);
    border-radius: 8px;
    padding: 20px;
    font-size: 2rem;
    box-shadow: 0 4px 6px var(--kawaii-w-400);
    background-color: var(--kawaii-w-100);
  }

  .kana-card:hover {
    background-color: var(--kawaii-p-100);
    border: 1px solid var(--kawaii-p-500);
    box-shadow: 0 4px 6px var(--kawaii-p-400);
  }

</style>