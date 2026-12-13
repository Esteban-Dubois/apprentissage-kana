import { kanas } from "@/datasource/data";

function getAllKanas() {
    return { error: 0, data: kanas };
}

function getKanaListByType( type : string) {
    let kanaList = [];
    for ( const kana of kanas ) {
        if ( kana.type === type ) {
            kanaList.push(kana);
        }
    }
    if ( kanaList.length > 0 ) {
        return { error: 0, data: kanaList };
    } else {
        return { error: 2, data: "Aucun caractère trouvé - Type" };
    }
}

function getKanaByID( id : string) {
    for ( const kana of kanas ) {
        if ( kana.id === id ) {
            return { error: 0, data: [kana] };
        }
    }
    return { error: 2, data: "Aucun caractère trouvé - ID" };
}

function getKanaByRomajiAndType( romaji : string, type : string) {
    for ( const kana of kanas ) {
        if ( kana.romaji === romaji && kana.type === type ) {
            return { error: 0, data: [kana] };
        }
    }
    return { error: 2, data: "Aucun caractère trouvé - Romaji et Type" };
}

function getKanaListByRomaji( romaji : string) {
    let kanaList = [];
    for ( const kana of kanas ) {
        if ( kana.romaji === romaji ) {
            kanaList.push(kana);
        }
    }
    if (kanaList.length > 0) {
        return { error: 0, data: kanaList };
    } else {
        return { error: 2, data: "Aucun caractère trouvé - Romaji" }
    }
}

function getKanaByChar( char : string) {
    for ( const kana of kanas ) {
        if ( kana.char === char ) {
            return { error: 0, data: [kana] };
        }
    }
    return { error: 2, data: "Aucun caractère trouvé - Char" };
}

export default{
    getAllKanas,
    getKanaListByType,
    getKanaByID,
    getKanaByRomajiAndType,
    getKanaListByRomaji,
    getKanaByChar
};