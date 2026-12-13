<script setup lang="ts">
import { useQuizzKanaStore } from '@/stores/quizzKana';
import { onMounted } from 'vue';

const quizzKanaStore = useQuizzKanaStore();

onMounted(() => {
  quizzKanaStore.startQCMCharByType('hiragana');
});

function getButtonClass(choice: string) {
  if (quizzKanaStore.selectedAnswer === null) {
    return '';
  }
  if (choice === quizzKanaStore.currentKana?.romaji) {
    return 'correct';
  }
  if (choice === quizzKanaStore.selectedAnswer) {
    return 'wrong';
  }
  return '';
}
</script>

<template>
  <div class="qcm-container">
    <div v-if="!quizzKanaStore.isFinished && quizzKanaStore.currentKana" class="qcm-game">
      <p class="score">Score : {{ quizzKanaStore.score }} / {{ quizzKanaStore.kanaList.length }}</p>

      <div class="char-card">
        <p>{{ quizzKanaStore.currentKana.char }}</p>
      </div>

      <div class="romaji-grid">
        <button
          v-for="choice in quizzKanaStore.currentChoices"
          :key="choice"
          class="romaji-card"
          :class="getButtonClass(choice)"
          @click="quizzKanaStore.submitAnswer(choice)"
        >
          {{ choice }}
        </button>
      </div>

      <button
        v-if="quizzKanaStore.selectedAnswer !== null"
        class="next-btn"
        @click="quizzKanaStore.nextQuestion()"
      >
        Suivant
      </button>
    </div>

    <div v-else-if="quizzKanaStore.isFinished" class="qcm-end">
      <h2>Quiz terminé !</h2>
      <p>Score final : {{ quizzKanaStore.score }} / {{ quizzKanaStore.kanaList.length }}</p>
      <button class="next-btn" @click="quizzKanaStore.startQCMCharByType('hiragana')">
        Recommencer
      </button>
    </div>
  </div>
</template>

<style scoped>
.qcm-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  gap: 24px;
}

.qcm-game,
.qcm-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  max-width: 600px;
}

.score {
  font-size: 1.2rem;
  font-weight: bold;
}

.char-card {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 180px;
  height: 180px;
  font-size: 4.5rem;
  border: 1px solid var(--kawaii-w-500);
  border-radius: 12px;
  background-color: var(--kawaii-w-100);
  box-shadow: 0 4px 6px var(--kawaii-w-400);
  user-select: none;
}

.romaji-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  width: 100%;
}

.romaji-card {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-size: 1.5rem;
  border: 1px solid var(--kawaii-w-500);
  border-radius: 8px;
  background-color: var(--kawaii-w-100);
  box-shadow: 0 4px 6px var(--kawaii-w-400);
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}

.romaji-card:hover {
  background-color: var(--kawaii-p-100);
  border-color: var(--kawaii-p-500);
  box-shadow: 0 4px 6px var(--kawaii-p-400);
}

.romaji-card.correct {
  background-color: #d4edda;
  border-color: #28a745;
  color: #155724;
}

.romaji-card.wrong {
  background-color: #f8d7da;
  border-color: #dc3545;
  color: #721c24;
}

.next-btn {
  padding: 12px 28px;
  font-size: 1.1rem;
  border: 1px solid var(--kawaii-p-500);
  border-radius: 8px;
  background-color: var(--kawaii-p-100);
  cursor: pointer;
}
</style>