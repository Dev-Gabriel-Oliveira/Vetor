const movimentacoesIniciais = [
    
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