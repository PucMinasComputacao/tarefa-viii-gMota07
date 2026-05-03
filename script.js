const catalogo = [
    {
        "id":1,
        "titulo":"Vingadores",
        "tipo":"filme",
        "ano": 2016,
        "generos": ["Ação", "Aventura"],
        "nota": 10,
        "assistido": true
    },
    {
        "id":2,
        "titulo":"Pica Pau",
        "tipo":"serie",
        "ano": 1999,
        "generos": ["Comédia", "Aventura"],
        "nota": 9,
        "assistido": false
    },
    {
        "id":3,
        "titulo":"Rei Leão",
        "tipo":"filme",
        "ano": 2007,
        "generos": ["Drama", "Suspense"],
        "nota": 5,
        "assistido": false
    },
    {
        "id":4,
        "titulo":"Maze Runner",
        "tipo":"filme",
        "ano": 2015,
        "generos": ["Ação", "Aventura", "Suspense"],
        "nota": 10,
        "assistido": true
    },
    {
        "id":5,
        "titulo":"Ronaldinho Documentário",
        "tipo":"serie",
        "ano": 2025,
        "generos": ["Documentário"],
        "nota": 10,
        "assistido": true
    },
    {
        "id":6,
        "titulo":"Homem de ferro",
        "tipo":"filme",
        "ano": 2007,
        "generos": ["Ação", "Aventura", "Comédia"],
        "nota": 7,
        "assistido": false
    }
]

console.log(catalogo.length)

for(i=0; i < catalogo.length; i++){
    if(i == 0){
        console.log("Titulo do primeiro: "+ catalogo[i].titulo)
    }
    if(i==5){
        console.log("Ano do ultimo: "+ catalogo[i].ano)
    }
    if(i==2){
        if(catalogo[i].generos[1]){
            console.log("Segundi genero 3 item: "+ catalogo[i].generos[1])
        }else{
            console.log("Não tem segundo genero do terceiro item")
        }
    }
}

catalogo.forEach(filme => {
    console.log(`[${filme.tipo}] ${filme.titulo} (${filme.ano})`)
});
const titulosEmCaixaAlta = catalogo.map(filme => filme.titulo.toUpperCase())
console.log(`Titulos em Caixa alta: `+ titulosEmCaixaAlta)

const naoAssistidos = catalogo.filter(filme => filme.assistido == false)
console.log("Não assistidos: " + naoAssistidos.length)