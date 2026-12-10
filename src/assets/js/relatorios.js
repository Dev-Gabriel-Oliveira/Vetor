const canvasResumo = document.getElementById("graficoResumo");
const canvasComparativo = document.getElementById("graficoComparativo");
const canvasCategoria = document.getElementById("graficoCategoria");
const coresCategorias = ["#166534", "#22a35a", "#7ccf95", "#a8dfb8", "#d3efdb"];
let graficoCategoria = null
let graficoComparativo = null
let graficoResumo = null

function formatarReais(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarEixoY(valor) {
    if (valor === 0) return "R$ 0";
    if (Math.abs(valor) < 1000) return "R$ " + valor.toLocaleString("pt-BR");
    return "R$ " + (valor / 1000).toLocaleString("pt-BR") + " mil";
}

function criarOpcoes() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    maxTicksLimit: 6,
                    font: { size: 11 }
                }
            },
            y: {
                beginAtZero: true,
                grid: { color: "#edf0ee" },
                ticks: {
                    stepSize: 1000,
                    font: { size: 11 },
                    callback: formatarEixoY
                }
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return context.dataset.label + ": " + formatarReais(context.parsed.y);
                    }
                }
            }
        }
    };
}

if (typeof Chart !== "undefined") {
    // Gráfico Resumo Financeiro
    if (canvasResumo) {
        const dadosResumoFinanceiro = {
            labels: [],
            datasets: [
                {
                    label: "Entradas",
                    data: [],
                    borderColor: "#166534",
                    backgroundColor: "rgba(22, 101, 52, 0.25)",
                    tension: 0.4,
                    pointRadius: 3,
                    fill: true
                },
                {
                    label: "Saídas",
                    data: [],
                    borderColor: "#86d19a",
                    backgroundColor: "rgba(134, 209, 154, 0.5)",
                    tension: 0.4,
                    pointRadius: 3,
                    fill: true
                }
            ]
        };

    graficoResumo =  new Chart(canvasResumo, {
            type: "line",
            data: dadosResumoFinanceiro,
            options: criarOpcoes()
        });
    }

    // Gráfico Comparativo Mensal  
       if (canvasComparativo) {
        const dadosComparativo = {
            labels: [],
            datasets: [
                {
                    label: "Entradas",
                    data: [],
                    borderColor: "#166534",
                    backgroundColor: "#166534",
                    borderRadius: 5,
                    barPercentage: 0.8,
                    categoryPercentage: 0.8
                },
                {
                    label: "Saídas",
                    data: [],
                    borderColor: "#86d19a",
                    backgroundColor: "#86d19a",
                    borderRadius: 5,
                    barPercentage: 0.8,
                    categoryPercentage: 0.8
                }
            ]
        };

   graficoComparativo = new Chart(canvasComparativo, {
            type: "bar",
            data: dadosComparativo,
            options: criarOpcoes()
        });
    }


    // Gráfico Por Categoria
    if (canvasCategoria) {
        const dadosCategoria = {
            labels: [],
            datasets: [
                {
                    data: [],
                    backgroundColor: coresCategorias,
                    borderWidth: 0
                }
            ]
        };

       graficoCategoria = new Chart(canvasCategoria, {
            type: "doughnut",
            data: dadosCategoria,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "68%",
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return context.label + ": " + formatarReais(context.parsed);
                            }
                        }
                    }
                }
            }
        });
    }
}


const relEntradas = document.querySelector('#rel-entradas')
const varEntradas = document.querySelector('#var-entradas')
const relSaidas = document.querySelector('#rel-saidas')
const varSaidas = document.querySelector('#var-saidas')
const relSaldo = document.querySelector('#rel-saldo')
const varSaldo = document.querySelector('#var-saldo')
const filtroPeriodo = document.querySelector('#data')
const totalRosca = document.querySelector('#total-rosca')
const listaCategoria = document.querySelector('#lista-categoria')
const rankingDespesas = document.querySelector('#ranking-despesas')

const iconesRanking = {
    "alimentação": "utensils",
    "transporte": "car",
    "saúde": "heart-pulse",
    "moradia": "home",
    "renda": "briefcase",
    "educação": "book",
    "lazer": "gamepad-2",
    "conta": "receipt"
}

function converterData(dataTexto) {
    const [dia, mes, ano] = dataTexto.split('/')
    return new Date(ano, mes - 1, dia)
}

function obterIntervalos(periodo) {
    const hoje = new Date()
    const ano = hoje.getFullYear()
    const mes = hoje.getMonth()
    const dia = hoje.getDate()

    switch (periodo) {
        case "mes-atual":
            return {
                atual: {
                    inicio: new Date(ano, mes, 1), // 01/12/2026
                    fim: new Date(ano, mes +1, 1) //01/01/2027
                },
                anterior: {
                    inicio: new Date(ano, mes -1, 1),
                    fim: new Date(ano, mes, 1)
                }
            }
        
        case "mes-anterior": {
            return{
                atual: {
                    inicio: new Date(ano, mes -1, 1),
                    fim: new Date(ano, mes, 1)
                },
                anterior:{
                    inicio: new Date(ano, mes -2, 1),
                    fim: new Date(ano, mes -1, 1)
                }
            }
        }

        case "hoje": {
            return{
                atual: {
                    inicio: new Date(ano,mes, dia),
                    fim: new Date(ano,mes,dia +1)
                },
                anterior: {
                    inicio: new Date(ano,mes, dia -1),
                    fim: new Date(ano, mes, dia)
                }
            }
        }

        case "semana": {
            const diaSemana = hoje.getDay()
            const domingoAtual = dia - diaSemana
            return{
                atual: {
                    inicio: new Date (ano, mes, domingoAtual ),
                    fim: new Date (ano,mes, domingoAtual +7)
                },
                anterior:{
                    inicio : new Date(ano, mes, domingoAtual -7),
                    fim: new Date(ano, mes, domingoAtual)
                }
            }
        }

        case "ano-atual":{
            return{
                atual:{
                    inicio: new Date(ano,0, 1),
                    fim: new Date(ano +1, 0, 1)
                },
                anterior:{
                    inicio: new Date(ano -1, 0, 1),
                    fim: new Date(ano, 0, 1)
                }
            }
        }

        case "ano-anterior": {
            return{
                atual:{
                    inicio: new Date(ano -1, 0, 1),
                    fim: new Date(ano, 0, 1)
                },
                anterior:{
                    inicio: new Date(ano -2, 0, 1),
                    fim: new Date(ano -1, 0, 1)
                }
            }
        }

      default: {
        return{
            atual: {
                inicio: { inicio: null ,  fim: null},
                anterior: null
            }
        }
      }
    }  
    
}

function filtrarPorIntervalos(lista, intervalo) {
    if(!intervalo )return []
        

    return lista.filter((item) => {
           const dataItem = converterData(item.data)
            if(intervalo.inicio && dataItem < intervalo.inicio) return false
            if(intervalo.fim && dataItem >=  intervalo.fim) return false
            return true
    })

}

function atualizarRelatorios() {
    const intervalos = obterIntervalos(filtroPeriodo.value)
    const movAtual = filtrarPorIntervalos(movimentacoes, intervalos.atual)
    const movAnterior = filtrarPorIntervalos(movimentacoes, intervalos.anterior)

    atualizarCards(movAtual, movAnterior)
    atualizarCategoria(movAtual)
    atualizarRankingDespesas(movAtual)
    atualizarComparativo(movimentacoes)
    atualizarResumo(movAtual)
}

function calcularTotal(lista, tipo){
    let relTotal = 0
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === tipo.toLowerCase()){
           relTotal += item.valor
        }
    })

    return relTotal
}

function calcularVariacao(atual, anterior) {
    if(anterior === 0 || atual === 0) return null
    return ((atual - anterior) / Math.abs(anterior)) * 100
}
function rendenrizarvariacao(elemento, variacao, inverterCor = false, classeTexto = "" ) {
    if( variacao === null) {
        elemento.innerHTML = `<p class="${classeTexto}">--</p>` 
        return
    }

    const icone = variacao >= 0 ? "arrow-up" : "arrow-down"
    const sinal = variacao > 0 ? "+": ""
    const positivo = inverterCor ? variacao <= 0 : variacao >= 0
    const classe = positivo ? "positivo" : "negativo"
    const texto = `${sinal}${variacao.toFixed(1).replace(".", ",")}%`

    elemento.innerHTML = `
    <i data-lucide="${icone}" class="${classe}"></i>
    <p class="${classeTexto}">${texto}</p>
    `
}

function atualizarCards(movAtual, movAnterior) {
    const entradasAtual = calcularTotal(movAtual, "receita")
    const saidasAtual = calcularTotal(movAtual, "despesa")
    const saldoAtual = entradasAtual - saidasAtual

   const  entradasAnterior = calcularTotal(movAnterior, "receita")
   const  saidasAnterior= calcularTotal(movAnterior, "despesa")
   const saldoAnterior = entradasAnterior - saidasAnterior

   relEntradas.textContent = formatarReais(entradasAtual)
   relSaidas.textContent = formatarReais(saidasAtual)
   relSaldo.textContent = formatarReais(saldoAtual)

   rendenrizarvariacao(varEntradas, calcularVariacao(entradasAtual, entradasAnterior))
   rendenrizarvariacao(varSaidas, calcularVariacao(saidasAtual, saidasAnterior), true)
   rendenrizarvariacao(varSaldo, calcularVariacao(saldoAtual, saldoAnterior), false, "porcentagem")

   lucide.createIcons()
}

//Categoria -----------------------

function agruparDespesasPorCategoria(lista) {
    let acumulador = {}
    let totalDespesas = 0 

    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === "despesa"){
            const categoria = item.categoria
            if(!acumulador[categoria]){
                acumulador[categoria] = 0
            }
            acumulador[categoria] += item.valor

            totalDespesas += item.valor
        }
    })
    
    const entradas =  Object.entries(acumulador)
    const categorias = entradas.map(([categoria, valor])=> {
        return {
            categoria:categoria,
            valor:valor,
            porcentagem: totalDespesas > 0 ? (valor / totalDespesas) * 100 : 0
        }
    })

    categorias.sort((a,b) => b.valor - a.valor)
    
    
    return categorias
}

function atualizarCategoria(movAtual) {
 const categorias =  agruparDespesasPorCategoria(movAtual)
 const totalSaidas = calcularTotal(movAtual, "despesa")
    totalRosca.textContent = formatarReais(totalSaidas)

    if(categorias.length ===  0){
        listaCategoria.innerHTML = `
        <li>Nenhuma despesa no período</li>
        ` 
        if(graficoCategoria) {
        graficoCategoria.data.labels = ["Sem despesas"]
        graficoCategoria.data.datasets[0].data = [1]
        graficoCategoria.data.datasets[0].backgroundColor = ["#e8eeeb"]
        graficoCategoria.update()
       }
       return
    }

    listaCategoria.innerHTML = ""
    categorias.forEach((item, index) => {
        const cor = coresCategorias[index % coresCategorias.length]

        listaCategoria.innerHTML += `
        <li>
        <i class="bolinha" style="background:${cor}"></i>
        <span>${item.categoria}</span>
        <b>${formatarReais(item.valor)}</b>
        <em>${item.porcentagem.toFixed(0)}%</em>
        </li>
        `
    })

    if(graficoCategoria){
       graficoCategoria.data.labels = categorias.map((item) => item.categoria)
       graficoCategoria.data.datasets[0].data = categorias.map((item) =>item.valor)
       graficoCategoria.data.datasets[0].backgroundColor = categorias.map((item, index) => coresCategorias[index % coresCategorias.length])
       graficoCategoria.update()
    }

   
}

function atualizarRankingDespesas(movAtual) {
    const categorias = agruparDespesasPorCategoria(movAtual)
    if(categorias.length === 0){
        rankingDespesas.innerHTML = `
        <li>Nenhuma despesa no período</li>
        ` 
        return
    }

  const topDespesas =  categorias.slice(0, 3)

  rankingDespesas.innerHTML = ""

  topDespesas.forEach((item) => {
   const icone =  iconesRanking[item.categoria.toLowerCase()] || "tag"

   rankingDespesas.innerHTML += `
    <li>
        <span class="ranking-icone"><i data-lucide="${icone}"></i></span>
        <span class="ranking-nome">${item.categoria}</span>
        <div class="barra"><div class="barra-preenchida" style="width:${item.porcentagem.toFixed(0)}%"></div> </div>
        <b>${formatarReais(item.valor)}</b>
         <em>${item.porcentagem.toFixed(0)}%</em>
    </li>
   `
  })

  lucide.createIcons()
}

//Comparativo Mensal ------------------------------

function agruparComparativoMensal(lista) {
    const hoje = new Date ()
    const arrayMeses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
    const dados = {
        labels: [],
        entradas: [],
        saidas: []
    }
    let encontrouMovimentacoes = false

    for(let i= 5; i >= 0; i--){
        const dataMes = new Date(hoje.getFullYear(), hoje.getMonth() -i, 1)
        const mes = dataMes.getMonth()
        const ano = dataMes.getFullYear()
        let totalEntradas = 0
        let totalSaidas = 0
    
    
     lista.forEach((item) => {
        const dataItem = converterData(item.data)

        if(dataItem.getMonth() === mes && dataItem.getFullYear() === ano){
            if(item.tipo.toLowerCase() === "receita"){
                totalEntradas += item.valor
            } else{
                totalSaidas += item.valor
            }
        }
      })

      if(totalEntradas > 0 || totalSaidas > 0 ){
        encontrouMovimentacoes = true 
      }
      if(!encontrouMovimentacoes) continue

       dados.labels.push(arrayMeses[mes])
        dados.entradas.push(totalEntradas)
        dados.saidas.push(totalSaidas)
      
    }
    return dados

}

function atualizarComparativo(lista){
    if(!graficoComparativo){
        return
    }

    const dados = agruparComparativoMensal(lista)
    graficoComparativo.data.labels = dados.labels
    graficoComparativo.data.datasets[0].data = dados.entradas
    graficoComparativo.data.datasets[1].data = dados.saidas

    graficoComparativo.update()
}

//Grafico Resumo ----------------

function agruparResumoPorData(lista){
    const porData = {}

 lista.forEach((item) => {
    const [dia, mes, ano] = item.data.split("/")
    const chave = `${ano}-${mes}-${dia}` 

    if(!porData[chave]) {
        porData[chave] = {
        label: `${dia}/${mes}`,
        entradas:0,
        saidas:0
    }
    }
    

    if(item.tipo.toLowerCase() === "receita"){
        porData[chave].entradas += item.valor
    }else{
        porData[chave].saidas += item.valor
    }
 })

    const chavesOrdenadas = Object.keys(porData).sort() 

    const dados = {
        labels: [],
        entradas: [],
        saidas: [],
    }

    chavesOrdenadas.forEach((chave) => {
        dados.labels.push(porData[chave].label)
        dados.entradas.push(porData[chave].entradas)
        dados.saidas.push(porData[chave].saidas)
    })
    return dados
}

function atualizarResumo(lista){
    if(!graficoResumo){
        return
    }

    const dados = agruparResumoPorData(lista)

    graficoResumo.data.labels = dados.labels
    graficoResumo.data.datasets[0].data = dados.entradas
    graficoResumo.data.datasets[1].data = dados.saidas
    
    graficoResumo.update()
 }



filtroPeriodo.addEventListener("change", atualizarRelatorios)
atualizarRelatorios()