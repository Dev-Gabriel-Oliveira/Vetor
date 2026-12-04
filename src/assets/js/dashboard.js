const saldoTotal = document.querySelector('#saldo-total')
const totalReceita = document.querySelector('#total-receita')
const totalDespesa = document.querySelector('#total-despesa')
const lucroLiquido = document.querySelector('#lucro-liquido')
const margemLiquida = document.querySelector('#margem-lucro')

//Cards --------------------------------

//Receitas -------------
function calcularReceita(lista){
    let receitaTotal = 0
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === "receita"){
           receitaTotal += item.valor
        }
    })

    return receitaTotal
}

//Despesas
function calcularDespesa(lista){
    let despesaTotal = 0
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === "despesa"){
            despesaTotal += item.valor
        }
    })
    return despesaTotal
}

//Saldo Total 
function calcularSaldoTotal(lista){
    return calcularReceita(lista) - calcularDespesa(lista)
}

//Formatar Valores para reais
function formatarValores(valor){
    return  valor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
}

//Atualizar cards --------------

function atualizarCards(lista){
    const movMesAtual = filtrarMesAtual(lista)
    const lucro = calcularSaldoTotal(movMesAtual)
    totalReceita.textContent = formatarValores(calcularReceita(movMesAtual))
    totalDespesa.textContent = formatarValores(calcularDespesa(movMesAtual))

    const saldo = calcularSaldoTotal(lista)

    saldoTotal.textContent = formatarValores(saldo)

    const cardSaldoTotal = saldoTotal.closest(".card-indicador")
    cardSaldoTotal.classList.toggle("positivo", saldo > 0)
    cardSaldoTotal.classList.toggle("negativo", saldo < 0)

    const receitas = calcularReceita(movMesAtual)

    //Calcular Lucro liquido
    lucroLiquido.textContent = formatarValores(lucro)
    const cardLucroLiquido = lucroLiquido.closest(".card-indicador")
    cardLucroLiquido.classList.toggle("positivo", lucro > 0)
    cardLucroLiquido.classList.toggle("negativo", lucro < 0)
    
    if(receitas > 0){
        const margem = (lucro / receitas) * 100
      const margemFormatada = margem.toFixed(1).replace(".", ",")
        margemLiquida.textContent = `Margem de ${margemFormatada}%`
    } else{
        margemLiquida.textContent = "Margem de 0,0%"
    }
}


function converterData(dataTexto) {
    const [dia, mes, ano] = dataTexto.split('/')
    return new Date(ano, mes - 1, dia)
}

function filtrarMesAtual(lista){
    const hoje = new Date()

   return lista.filter((item) => {
    const dataItem = converterData(item.data)
    return dataItem.getMonth() === hoje.getMonth() && dataItem.getFullYear() === hoje.getFullYear()
    })
}

atualizarCards(movimentacoes)