//B.1. Definição dos dados (JSON)
const catalogo = [
    {
        "id": 1,
        "titulo": "Vingadores",
        "tipo": "filme",
        "ano": 2016,
        "generos": ["Ação", "Aventura"],
        "nota": 10,
        "assistido": true
    },
    {
        "id": 2,
        "titulo": "Pica Pau",
        "tipo": "serie",
        "ano": 1999,
        "generos": ["Comédia", "Aventura"],
        "nota": 9,
        "assistido": false
    },
    {
        "id": 3,
        "titulo": "Rei Leão",
        "tipo": "filme",
        "ano": 2007,
        "generos": ["Drama", "Suspense"],
        "nota": 5,
        "assistido": false
    },
    {
        "id": 4,
        "titulo": "Maze Runner",
        "tipo": "filme",
        "ano": 2015,
        "generos": ["Ação", "Aventura", "Suspense"],
        "nota": 10,
        "assistido": true
    },
    {
        "id": 5,
        "titulo": "Ronaldinho Documentário",
        "tipo": "serie",
        "ano": 2025,
        "generos": ["Documentário"],
        "nota": 10,
        "assistido": true
    },
    {
        "id": 6,
        "titulo": "Homem de ferro",
        "tipo": "filme",
        "ano": 2007,
        "generos": ["Ação", "Aventura", "Comédia"],
        "nota": 7,
        "assistido": false
    }
]

//B.2. Acesso e leitura dos dados
console.log(catalogo.length)

for (i = 0; i < catalogo.length; i++) {
    if (i == 0) {
        console.log("Titulo do primeiro: " + catalogo[i].titulo)
    }
    if (i == 5) {
        console.log("Ano do ultimo: " + catalogo[i].ano)
    }
    if (i == 2) {
        if (catalogo[i].generos[1]) {
            console.log("Segundi genero 3 item: " + catalogo[i].generos[1])
        } else {
            console.log("Não tem segundo genero do terceiro item")
        }
    }
}
//B.3. Iterações com iterators (tarefas)

//A)
catalogo.forEach(filme => {
    console.log(`[${filme.tipo}] ${filme.titulo} (${filme.ano})`)
});

//B)
const titulosEmCaixaAlta = catalogo.map(filme => filme.titulo.toUpperCase())
console.log(`Titulos em Caixa alta: ` + titulosEmCaixaAlta)

//C)
const naoAssistidos = catalogo.filter(filme => filme.assistido == false)
console.log("Não assistidos: " + naoAssistidos.length)

//D)
const primeiroNotaAlta = catalogo.find(filme => filme.nota >= 9)
if (primeiroNotaAlta) {
    console.log(`${primeiroNotaAlta.titulo}, nota: ${primeiroNotaAlta.nota}`)
} else {
    console.log("Não existe filme com nota maior ou igual a 9")
}

//E)
const totalNotas = catalogo.reduce((acc, filme) => {
    return acc + filme.nota
}, 0)
const mediaNotas = totalNotas / catalogo.length
console.log(`Média: ${mediaNotas}`)

const assistidos = catalogo.filter(filme => filme.assistido == true)

const totalNotasAssistidos = assistidos.reduce((acc, filme) => {
    return acc + filme.nota
}, 0)
const mediaAssistidos = totalNotasAssistidos / assistidos.length
console.log(`Média assistidos: ${mediaAssistidos}`)

//F)
const existe = catalogo.some(filme => filme.ano < 2000)
const todos = catalogo.every(filme => filme.generos)
console.log(`Item com ano < 2000: ${existe}`)
console.log(`Todos tem pelo menos um genero: ${todos}`)

//B.4
const output = document.getElementById('output')

const qtdSerie = catalogo.filter(filme => filme.tipo == "serie").length
const qtdFilme = catalogo.length - qtdSerie
const qtdNaoAssistido = naoAssistidos.length
const notas = []
const cadaNota = catalogo.forEach(filme => {
    notas.push(filme.nota)
})
const notasOrdenadas = notas.sort()
const maioresNotas = notasOrdenadas.slice(0,3)

output.innerText = 'Total de itens: ' + catalogo.length + "\n" + 'Quantidade de filmes: ' + qtdFilme + "\nQuantidade de séries: " + qtdSerie + "\n Quantidade de não assistidos: " + qtdNaoAssistido + "\n Média geral notas: " + mediaNotas + "\n "+ maioresNotas



