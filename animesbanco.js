const animes = require("./animes.json")



function criaArquivo(obj){
    const animesJSON = JSON.stringify(obj)
    const fs = require("fs")
    fs.writeFileSync("animes.json", animesJSON)
}


function addAnime(obj){
    animes.push (obj)
}

addAnime({
    titulo: "Berserk",
    protagonista: "Guts",
    vilao: "Griffith",
    episodios: 25,
    sinopse: "Um mercenário solitário se junta a um grupo de elite e enfrenta traições e forças demoníacas.",
    autor: "Kentaro Miura"
})


function mostrarOrganizados(lista) {
    console.log("========================================");
    console.log("     LISTA DE ANIMES CADASTRADOS        ");
    console.log("========================================\n");

    lista.forEach((anime) => {
        console.log(`Título:      ${anime.titulo}`);
        console.log(`Autor:       ${anime.autor}`);
        console.log(`Protagonista: ${anime.protagonista}`);
        console.log(`Vilão:       ${anime.vilao}`);
        console.log(`Episódios:   ${anime.episodios}`);
        console.log(`Sinopse:     ${anime.sinopse}`);
        console.log("----------------------------------------");
    });

}


let animesCurtos = animes.filter ((anime) => anime.episodios < 100);
console.log("--- ANIMES COM MENOS DE 100 EPISÓDIOS ---");



let titulomaiusculo = animes.map((anime) => {
    return {...anime, titulo: anime.titulo.toUpperCase()}});

mostrarOrganizados(animes);



mostrarOrganizados(animesCurtos)

mostrarOrganizados(titulomaiusculo)

//criaArquivo (animes)
