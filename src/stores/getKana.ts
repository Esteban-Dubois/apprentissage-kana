import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import getKanaService from '@/services/getKana.service'
import type { Kana } from '@/types/kana'

export const useGetKanaStore = defineStore('getkana', () => {
    const kanaList= ref<Kana[]>([]);

    async function getAllKanas() {
        const response = await getKanaService.getAllKanas();
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    async function getKanaListByType( type: string ) {
        const response = await getKanaService.getKanaListByType( type );
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    async function getKanaByID( id: string ) {
        const response = await getKanaService.getKanaByID( id );
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    async function getKanaByRomajiAndType( romaji: string, type: string ) {
        const response = await getKanaService.getKanaByRomajiAndType( romaji, type );
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    async function getKanaListByRomaji( romaji: string ) {
        const response = await getKanaService.getKanaListByRomaji( romaji );
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    async function getKanaByChar( char: string ) {
        const response = await getKanaService.getKanaByChar( char );
        if (response.error > 0) {
            console.log( "code erreur : " + response.error + " - message : " + response.data );
            kanaList.value = [];
        } else if (Array.isArray(response.data)) {
            kanaList.value = response.data;
        }
    }

    return { kanaList, getAllKanas, getKanaListByType, getKanaByID, getKanaByRomajiAndType, getKanaListByRomaji, getKanaByChar }
})

