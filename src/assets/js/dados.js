const movimentacoesIniciais = [
    {
        data: "25/11/2026",
        descricao: "Supermercado Atacadão",
        categoria: "Alimentação",
        tipo: "Despesa",
        valor: 278.90,
        id: 1
    },
    {
        data: "24/11/2026",
        descricao: "Salário",
        categoria: "Renda",
        tipo: "Receita",
        valor: 2000.00,
        id: 2
    },
    {
        data: "23/11/2026",
        descricao: "Posto de Combustível",
        categoria: "Transporte",
        tipo: "Despesa",
        valor: 150.00,
        id: 3
    }
]

const dadosSalvos =  localStorage.getItem("vetor_movimentacoes")

let movimentacoes
if(dadosSalvos){
    movimentacoes = JSON.parse(dadosSalvos)
} else {
    movimentacoes = [...movimentacoesIniciais]
}

function salvarMovimentacoes() {
    localStorage.setItem("vetor_movimentacoes", JSON.stringify(movimentacoes))
}