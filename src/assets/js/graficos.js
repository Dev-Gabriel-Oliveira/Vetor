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

if (typeof Chart !== "undefined") {
    // Gráfico Fluxo de Caixa
    if (canvasFluxo) {
        const dadosFluxo = {
            labels: ["Jan", "Fev", "Mar", "Abr"],
            datasets: [
                {
                    label: "Saldo acumulado",
                    data: [2000, 4000, 7000, 10500],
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
            labels: ["Jan", "Fev", "Mar", "Abr"],
            datasets: [
                {
                    label: "Receitas",
                    data: [5000, 6000, 8000, 7000],
                    borderColor: "#185543",
                    backgroundColor: "#185543",
                    borderRadius: 5
                },
                {
                    label: "Despesas",
                    data: [3000, 4000, 5000, 3500],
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
