import { useGetKanaStore } from '@/stores/getKana';
import type { Kana } from '@/types/kana';
import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useQuizzKanaStore = defineStore('quizzkana', () => {
    const getKanaStore = useGetKanaStore();

    const kanaList = ref<Kana[]>([]);
    const score = ref(0);
    const currentIndex = ref(0);
    const selectedAnswer = ref<string | null>(null);

    const currentKana = computed(() => {
        if (kanaList.value.length === 0) {
            return null;
        }
        if (currentIndex.value >= kanaList.value.length) {
            return null;
        }
        return kanaList.value[currentIndex.value]!;
    });

    const isFinished = computed(() => {
        if (kanaList.value.length === 0) {
            return false;
        }
        return currentIndex.value >= kanaList.value.length;
    });

    const currentChoices = computed(() => {
        if (currentKana.value === null) {
            return [];
        }

        const goodRomaji = currentKana.value.romaji;
        const wrongRomajis: string[] = [];

        for (let i = 0; i < kanaList.value.length; i++) {
            const item = kanaList.value[i]!;
            if (item.romaji !== goodRomaji && !wrongRomajis.includes(item.romaji)) {
                wrongRomajis.push(item.romaji);
            }
        }

        for (let i = wrongRomajis.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = wrongRomajis[i]!;
            wrongRomajis[i] = wrongRomajis[j]!;
            wrongRomajis[j] = temp;
        }

        const choices: string[] = [
            goodRomaji,
            wrongRomajis[0]!,
            wrongRomajis[1]!,
            wrongRomajis[2]!
        ];

        for (let i = choices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = choices[i]!;
            choices[i] = choices[j]!;
            choices[j] = temp;
        }

        return choices;
    });

    async function getKanaListByType(type: string) {
        await getKanaStore.getKanaListByType(type);
        kanaList.value = [...getKanaStore.kanaList];
    }

    function shuffleKana() {
        const compteur = kanaList.value.length - 1;
        for (let i = compteur; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = kanaList.value[i]!;
            kanaList.value[i] = kanaList.value[j]!;
            kanaList.value[j] = temp;
        }
    }

    async function startQCMCharByType(type: string) {
        score.value = 0;
        currentIndex.value = 0;
        selectedAnswer.value = null;

        await getKanaListByType(type);
        shuffleKana();
    }

    function submitAnswer(choice: string) {
        if (selectedAnswer.value !== null) {
            return;
        }
        if (currentKana.value === null) {
            return;
        }

        selectedAnswer.value = choice;

        if (choice === currentKana.value.romaji) {
            score.value++;
        }
    }

    function nextQuestion() {
        selectedAnswer.value = null;
        currentIndex.value++;
    }

    return {
        kanaList,
        score,
        currentIndex,
        selectedAnswer,
        currentKana,
        isFinished,
        currentChoices,
        startQCMCharByType,
        submitAnswer,
        nextQuestion
    };
});