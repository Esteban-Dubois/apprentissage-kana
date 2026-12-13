import LocalSource from "@/services/localsource.service";

// Fonctions qui appellent LocalSource

async function getAllKanasFromLocalSource() {
    return LocalSource.getAllKanas();
}

async function getKanaListByTypeFromLocalSource( type : string ) {
    return LocalSource.getKanaListByType( type );
}

async function getKanaByIDFromLocalSource( id : string) {
    return LocalSource.getKanaByID( id );
}

async function getKanaByRomajiAndTypeFromLocalSource( romaji : string, type : string) {
    return LocalSource.getKanaByRomajiAndType( romaji, type );
}

async function getKanaListByRomajiFromLocalSource( romaji : string ) {
    return LocalSource.getKanaListByRomaji( romaji );
}

async function getKanaByCharFromLocalSource( char : string ) {
    return LocalSource.getKanaByChar( char );
}

// Fonctions qui n'appellent pas LocalSource

async function getAllKanas() {
    let response = null;
    try {
        response = await getAllKanasFromLocalSource();
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function getKanaListByType( type : string ) {
    let response = null;
    try {
        response = await getKanaListByTypeFromLocalSource( type );
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function getKanaByID( id : string ) {
    let response = null;
    try {
        response = await getKanaByIDFromLocalSource( id );
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function getKanaByRomajiAndType( romaji : string, type : string ) {
    let response = null;
    try {
        response = await getKanaByRomajiAndTypeFromLocalSource( romaji, type );
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function getKanaListByRomaji( romaji : string ) {
    let response = null;
    try {
        response = await getKanaListByRomajiFromLocalSource( romaji );
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

async function getKanaByChar( char : string ) {
    let response = null;
    try {
        response = await getKanaByCharFromLocalSource( char );
    } catch (error) {
        response = { error: 1, data: "Erreur de connexion avec la base de données" };
    }
    return response;
}

export default {
    getAllKanas,
    getKanaListByType,
    getKanaByID,
    getKanaByRomajiAndType,
    getKanaListByRomaji,
    getKanaByChar
}