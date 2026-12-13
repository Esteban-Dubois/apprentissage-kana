<script setup lang="ts"></script>

<template>
  <div class="home-page">
    <section class="hero-section">
      <div class="title-block">
        <h1>Apprendre les Kanas :)</h1>
        <div class="title-line"></div>
      </div>
    </section>

    <section class="info-section">
      <div class="info-container">
        <h2>C'est quoi les Kanas ?</h2>

        <div class="cards-grid">
          <div class="alphabet-card">
            <h3>Hiragana (ひらがな)</h3>
            <p>
              Le syllabaire cursif de base. Il sert à écrire les mots d'origine purement japonaise,
              les terminaisons grammaticales et les particules.
            </p>
          </div>

          <div class="alphabet-card">
            <h3>Katakana (カタカナ)</h3>
            <p>
              Le syllabaire plus anguleux. Il est principalement utilisé pour transcrire les mots
              étrangers, les noms propres étrangers et les onomatopées.
            </p>
          </div>

          <div class="alphabet-card">
            <h3>Kanji (漢字)</h3>
            <p>
              Les idéogrammes d'origine chinoise. Chaque caractère porte un sens précis et se
              combine avec les kanas pour former la majorité du vocabulaire.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 60px);
}

.hero-section {
  flex: 1;
  background-image: linear-gradient(
      to right,
      rgba(255, 255, 255, 0.78) 0%,
      rgba(255, 255, 255, 0.25) 55%,
      rgba(255, 255, 255, 0) 100%
    ),
    url('@/assets/images/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  padding: 60px 8%;
}

.title-block {
  max-width: 550px;
}

.title-block h1 {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.15;
  margin: 0;
  color: var(--kawaii-p-500);
  text-shadow: 0 2px 10px rgba(255, 255, 255, 0.9);
}

.title-line {
  width: 220px;
  height: 4px;
  background-color: var(--kawaii-p-500);
  margin-top: 12px;
  border-radius: 2px;
}

.info-section {
  background-color: var(--kawaii-p-100);
  border-top: 2px solid var(--kawaii-p-300, var(--kawaii-p-400));
  padding: 50px 8% 70px;
}

.info-container {
  max-width: 1100px;
  margin: 0 auto;
}

.info-container h2 {
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 32px;
  color: var(--kawaii-p-500);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.alphabet-card {
  background-color: var(--kawaii-w-100);
  border: 1px solid var(--kawaii-p-400);
  border-radius: 12px;
  padding: 28px 24px;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 4px 10px var(--kawaii-p-400);
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.alphabet-card:hover {
  transform: translateY(-4px);
  background-color: var(--kawaii-p-100);
  border-color: var(--kawaii-p-500);
}

.alphabet-card h3 {
  font-size: 1.35rem;
  margin: 0;
  color: var(--kawaii-p-500);
}

.alphabet-card p {
  font-size: 1rem;
  line-height: 1.5;
  margin: 0;
}

@media (max-width: 850px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>