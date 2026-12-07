const canvasFluxo = document.getElementById("graficoFluxo");
const canvasAnalise = document.getElementById("graficoAnalise");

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

function criarOpcoes(extras = {}) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: {
                top: 5,
                bottom: 0
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: "#edf0ee"
                },
                ticks: {
                    stepSize: 1000,
                    callback: formatarEixoY
                }
            }
        },
        plugins: {
            legend: {
                position: "top",
                align: "end",
                labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                    boxWidth: 8,
                    boxHeight: 8,
                    padding: 15
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return context.dataset.label + ": " + formatarReais(context.parsed.y);
                    }
                }
            }
        },
        ...extras
    };
}

//Graficos Formatados -------------------------------

if (typeof Chart !== "undefined") {
    // Gráfico Fluxo de Caixa
    const dadosGrafico = agruparUltimos12Meses(movimentacoes)
    if (canvasFluxo) {
        const dadosFluxo = {
            labels: dadosGrafico.labels,
            datasets:[
                {
                    label: "Saldo Acumulado",
                    data: dadosGrafico.saldoAcumulado,
                    borderColor: "#185543",
                    backgroundColor: "rgba(24, 85, 67, 0.15)",
                    tension: 0.4,
                    pointRadius: 3,
                    fill: "origin"
                }
            ]
        };

        new Chart(canvasFluxo, {
            type: "line",
            data: dadosFluxo,
            options: criarOpcoes()
        });
    }

    // Gráfico Lateral Receitas x Despesas
    if (canvasAnalise) {
        const dadosAnalise = {
            labels: dadosGrafico.labels,
            datasets: [
                {
                    label: "Receita",
                    data: dadosGrafico.receitas,
                    borderColor: "#185543",
                    backgroundColor: "#185543",
                    borderRadius: 5
                },
                {
                    label: "Despesas",
                    data: dadosGrafico.despesas,
                    borderColor: "#dc5555",
                    backgroundColor: "#dc5555",
                    borderRadius: 5
                }
            ]
        };

        new Chart(canvasAnalise, {
            type: "bar",
            data: dadosAnalise,
            options: criarOpcoes({
                datasets: {
                    bar: {
                        barPercentage: 0.8,
                        categoryPercentage: 0.8
                    }
                }
            })
        });
    }
}

function agruparUltimos12Meses(lista){
    const hoje = new Date()
    const inicioDaJanela = new Date(hoje.getFullYear(), hoje.getMonth() -11, 1)
    const fimDaJanela = new Date(hoje.getFullYear(), hoje.getMonth() +1, 0, 23, 59, 59)
    
    let saldoAnterior = 0
    const meses = {}

    lista.forEach((item) => {
      const  dataItem = converterData(item.data)

     if(dataItem < inicioDaJanela){
        if(item.tipo.toLowerCase() === "receita"){
            saldoAnterior += item.valor
        } else {
            saldoAnterior -= item.valor
        }
        return
      } 

     if(dataItem > fimDaJanela){
        return
     }

     const ano = dataItem.getFullYear()
     const mes = dataItem.getMonth()

     const chave = `${ano}-${String(mes + 1).padStart(2, "0")}`

     if(!meses[chave]) {
        meses[chave] = {ano, mes, receitas: 0, despesas:0}
     }
     
     if(item.tipo.toLowerCase() === "receita"){
        meses[chave].receitas += item.valor
     } else{
        meses[chave].despesas += item.valor
     }

    })

    const chavesOrdenadas = Object.keys(meses).sort()
    const mapaMeses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez" ]
    
    let acumulado = saldoAnterior
    
    const labels = []
    const receitas= []
    const despesas = []
    const saldoAcumulado = []

    chavesOrdenadas.forEach((chave) => {
      const dadosMeses = meses[chave]

     labels.push(mapaMeses[dadosMeses.mes])
     receitas.push(dadosMeses.receitas)
     despesas.push(dadosMeses.despesas)
     acumulado += dadosMeses.receitas - dadosMeses.despesas
     saldoAcumulado.push(acumulado)

    })
    return {labels, receitas, despesas, saldoAcumulado}
}
