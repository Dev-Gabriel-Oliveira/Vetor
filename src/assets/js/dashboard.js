const saldoTotal = document.querySelector('#saldo-total')
const totalReceita = document.querySelector('#total-receita')
const totalDespesa = document.querySelector('#total-despesa')
const lucroLiquido = document.querySelector('#lucro-liquido')
const margemLiquida = document.querySelector('#margem-lucro')
const dataDashboard = document.querySelector('#data-dashboard')
const totalMovimentacoes = document.querySelector('#quantidade-movimentacoes')
const quantidadeRegistro = document.querySelector('#quantidade-registro')
const maiorDespesa = document.querySelector('#maior-despesa')
const despesaCategoria = document.querySelector('#despesa-categoria') 
const maiorReceita = document.querySelector('#maior-receita')
const receitaCategoria = document.querySelector('#receita-categoria')
const desempenhoMensal = document.querySelector('#desempenho-mensal')
const relacao = document.querySelector('#desempenho-legenda')
const ultimasMovimentacoes = document.querySelector('#ultimas-movimentacoes')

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

    //Cards Resumo Financeiro -------------------------
    const quantidade = movMesAtual.length
    totalMovimentacoes.textContent = quantidade
    quantidadeRegistro.textContent = quantidade === 1 ? "Registro neste mês" : "Registros neste mês";
   
    const itemMaiorDespesa = encontrarMaior(movMesAtual, "despesa")
    const itemMaiorReceita = encontrarMaior(movMesAtual, "receita")

    if(itemMaiorDespesa) {
     maiorDespesa.textContent = formatarValores(itemMaiorDespesa.valor)
      despesaCategoria.textContent = `Categoria: ${itemMaiorDespesa.categoria}`
    } else {
        maiorDespesa.textContent = formatarValores(0)
        despesaCategoria.textContent = "Nenhuma despesa"
    }

    if(itemMaiorReceita) {
        maiorReceita.textContent = formatarValores(itemMaiorReceita.valor)
        receitaCategoria.textContent = `Categoria: ${itemMaiorReceita.categoria}`
    }else {
        maiorReceita.textContent = formatarValores(0)
        receitaCategoria.textContent = "Nenhuma Receita"
    }

    const movMesAnterior = filtrarMesAnterior(lista)
    const lucroAnterior = calcularSaldoTotal(movMesAnterior)

    const cardDesempenho = desempenhoMensal.closest(".card-indicador")
    
    if(lucroAnterior !== 0){
        const variacao = ((lucro - lucroAnterior) / Math.abs(lucroAnterior)) * 100
        const sinal = variacao > 0 ? "+" : ""
        const desempenhoFormatado = variacao.toFixed(1).replace(".", ",")
        cardDesempenho.classList.toggle("positivo", variacao > 0)
        cardDesempenho.classList.toggle("negativo", variacao < 0)
        desempenhoMensal.textContent = `${sinal}${desempenhoFormatado}%`
        relacao.textContent = "Em relação ao mês anterior"
    } else {
        desempenhoMensal.textContent = "--"
        relacao.textContent = "Sem dados do mês anterior"
        cardDesempenho.classList.remove("positivo", "negativo")
    }


}

function encontrarMaior(lista, tipo){
    let maior = null
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === tipo.toLowerCase() && (maior === null || item.valor > maior.valor)){
            maior = item
        }
        
    })
    return maior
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

function filtrarMesAnterior(lista){
    const hoje = new Date()
    const mesAnterior = new Date (hoje.getFullYear(), hoje.getMonth() -1, 1)
    

    return lista.filter((item) => {
        const dataItem = converterData(item.data)
        return  dataItem.getMonth() === mesAnterior.getMonth() && dataItem.getFullYear() === mesAnterior.getFullYear()
    })
}

function renderizarUltimasMovimentacoes(lista){
   ultimasMovimentacoes.innerHTML = ""
   if(lista.length === 0){
    ultimasMovimentacoes.innerHTML = `
    <div class="estado-vazio">
        <i data-lucide="inbox"></i>
        <p>Nenhuma movimentação registrada.</p>
    </div>
    `
    lucide.createIcons()
    return
   } 
   
   const recentes = [...lista]
   .sort((a,b) => converterData(b.data) - converterData(a.data))
   .slice(0,4)
   
   recentes.forEach((item) => {
    const linha = document.createElement("div")

    linha.classList.add("item-movimentacao")
    const ehReceita = item.tipo.toLowerCase() === "receita"
    const classe = ehReceita ? "positivo" : "negativo"
    const sinal = ehReceita ? "+" : "-"

    linha.innerHTML = `
        <div class="informacoes-movimentacao">
             <p class="descricao-movimentacoes">${item.descricao}</p>
              <span class="detalhes-movimentacao">${item.categoria} ${item.data} </span>
        </div>

        <div class="valor-movimentacao">
         <p class="${classe}">${sinal} ${formatarValores(item.valor)} </p>
         </div>
    `
    ultimasMovimentacoes.appendChild(linha)
   })
   
}

dataDashboard.textContent = new Date().toLocaleDateString('pt-BR', {day:'numeric', month:'long', year:'numeric'})

atualizarCards(movimentacoes)
renderizarUltimasMovimentacoes(movimentacoes)