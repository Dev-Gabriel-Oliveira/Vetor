const tabelaMovimentacoes = document.querySelector('#corpo-movimentacoes');
const tipoFiltro = document.querySelector('#tipo');
const categoriaFiltro = document.querySelector('#categoria');
const periodoFiltro = document.querySelector('#data');
const pesquisaFiltro = document.querySelector('#pesquisa');
const limparPesquisa = document.querySelector('.limpar-pesquisa');
const ordemFiltro = document.querySelector('#ordem');
const periodoPersonalizado = document.querySelector('.periodo-personalizado')
const dataInicioFiltro = document.querySelector('#data-inicio')
const dataFimFiltro = document.querySelector('#data-fim')

// Função para renderizar as movimentações na tabela
const sinal = {
    receita: "+",
    despesa: "-"
}

const icone = {
    "alimentação": "utensils",
    "transporte": "truck",
    "saúde": "heart-pulse",
    "moradia": "home",
    "renda": "briefcase",
    "educação": "book",
    "lazer": "gamepad-2",
}

const cores = {
    "alimentação": "var(--categoria-azul)",
    "transporte": "var(--categoria-amarelo)",
    "saúde": "var(--categoria-verde)",
    "moradia": "var(--categoria-vermelho)",
    "renda": "var(--categoria-verde)",
    "educação": "var(--categoria-laranja)",
    "lazer": "var(--categoria-rosa)"
}

function rendenrizarMovimentacoes(lista = movimentacoes) {
    tabelaMovimentacoes.innerHTML = "";

    lista.forEach((item) => {
     const linha = document.createElement("div")
    linha.classList.add("linha-movimentacao")

       linha.innerHTML = `
       <p class='data'>${item.data}</p>
       <div class='descricao-movimentacao'>
           <i data-lucide='${icone[item.categoria.toLocaleLowerCase()] || 'tag'}'></i>
           <p>${item.descricao}</p>
       </div>
       <div class='categoria-movimentacao'>
           <span class='categoria-cor' style='background-color: ${cores[item.categoria.toLocaleLowerCase()] || 'var(--categoria-cinza)'} '></span>
              <p>${item.categoria}</p>
       </div>
        <span class='tipo ${item.tipo.toLocaleLowerCase()}'> ${item.tipo}</span>

        <p class='valor ${item.tipo.toLowerCase()}'>${sinal[item.tipo.toLowerCase()]} ${item.valor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</p>

         <div class='acoes-movimentacao'>
            <button type='button' aria-label='Editar'><i data-lucide='pencil'></i></button>
            <button type='button' aria-label='Excluir'><i data-lucide='trash-2'></i></button>
        </div>
       `
       tabelaMovimentacoes.appendChild(linha)
    })
     lucide.createIcons()
}

rendenrizarMovimentacoes()

// Filtros----------------------------------------------

// Filtro Tipo -- Receita | Despesa | Todos----------------------------------------------------
tipoFiltro.addEventListener('change', () => {
  aplicarFiltros()  
})

// Filtro Categoria -- Alimentação | Transporte | Saúde | Moradia | Renda | Educação | Lazer
categoriaFiltro.addEventListener('change', () => {
   aplicarFiltros()
})

//Filtro Pesquisa -- Descrição-----------------------------------------------------------------------
pesquisaFiltro.addEventListener('input', () => {
   aplicarFiltros()
})

limparPesquisa.addEventListener('click', () => {
    pesquisaFiltro.value = ""
    aplicarFiltros()
})

// Filtro Ordem -- Crescente | Decrescente--------------------------------------------------------
ordemFiltro.addEventListener('change', () => {
    aplicarFiltros()
   
})

// Filtro Período -- Hoje | Esta semana | Este mês | Este ano | Personalizado--------------------------------------------------------
periodoFiltro.addEventListener('change', () => {
    periodoPersonalizado.classList.toggle('visivel', periodoFiltro.value === 'personalizado')
    aplicarFiltros()
})

dataInicioFiltro.addEventListener('change', () => {
    aplicarFiltros()
})

dataFimFiltro.addEventListener('change', () => {
    aplicarFiltros()
})

// Function datas -- ----------------------------------------------------------------------------------------
function formatarData(dataTexto) {
    const [dia, mes, ano] = dataTexto.split('/')
    return new Date(ano, mes - 1, dia)
}

// função string para data
function converterDataInput(date) {
    const [ano, mes, dia] = date.split("-")
    return new Date(ano, mes - 1, dia)
}

// Filtros Tipo + Categoria + Pesquisa + Ordem  combinados--------------------------------------------------------
function aplicarFiltros() {
    let listaFiltrada = [...movimentacoes] ;

    if(tipoFiltro.value !== "") {
        listaFiltrada = listaFiltrada.filter((item) => item.tipo.toLowerCase() === tipoFiltro.value.toLowerCase())
    }

    if(categoriaFiltro.value !== "") {
        listaFiltrada = listaFiltrada.filter((item) => item.categoria.toLowerCase() === categoriaFiltro.value.toLowerCase())
    }

    if(pesquisaFiltro.value !== "") {
        listaFiltrada = listaFiltrada.filter((item) => item.descricao.toLowerCase().includes(pesquisaFiltro.value.toLowerCase()))
    } 
    
    if(ordemFiltro.value === "maior-valor") {
        listaFiltrada.sort((a, b) => b.valor - a.valor)
    }

    if(ordemFiltro.value === "menor-valor") {
        listaFiltrada.sort((a, b) => a.valor - b.valor)
    }

    if(ordemFiltro.value === "recente-primeiro") {
        listaFiltrada.sort((a, b) => formatarData(b.data) - formatarData(a.data))
    }

    if(ordemFiltro.value === "antiga-primeiro") {
        listaFiltrada.sort((a, b) => formatarData(a.data) - formatarData(b.data))
    }

    if(periodoFiltro.value !== "") {
       const hoje = new Date()
       const ano = hoje.getFullYear()
       const mes = hoje.getMonth()
       const dia = hoje.getDate()

       let inicio
       let fim

       switch(periodoFiltro.value) {
         case "ano-atual": 
         inicio = new Date (ano, 0, 1) // 1º de janeiro deste ano
         fim = new Date (ano + 1, 0, 1) // 1º de janeiro do próximo ano (não incluído)
         break

         case "ano-anterior":
            inicio = new Date (ano - 1, 0, 1) // 1º de janeiro do ano passado
            fim = new Date (ano, 0, 1) // 1º de janeiro deste ano (não incluído)
            break

         case "mes-atual":
            inicio = new Date (ano, mes, 1) // dia 1 deste mês
            fim = new Date (ano,mes + 1, 1) // dia 1 do próximo mês (não incluído)
            break

         case "mes-anterior":
            inicio = new Date (ano, mes -1, 1) // dia 1 do mês passado
            fim = new Date (ano, mes, 1) // dia 1 deste mês (não incluído)
            break
         case "hoje":
            inicio = new Date (ano, mes, dia) // hoje às 00:00
            fim = new Date (ano, mes, dia +1) // amanhã às 00:00 (não incluído)
            break
         case "semana": {
            const diaSemana = hoje.getDay() // 0 = domingo ... 6 = sábado
            inicio = new Date (ano, mes, dia - diaSemana) // domingo desta semana
            fim = new Date (ano, mes, dia + (7- diaSemana)) // domingo da próxima semana (não incluído)
            break
         }
         case "personalizado": {
            const dataInicio = dataInicioFiltro.value
            const dataFim = dataFimFiltro.value

            inicio = converterDataInput(dataInicio) 
            const dataFimObj = converterDataInput(dataFim)
            fim = new Date(dataFimObj.getFullYear(), dataFimObj.getMonth(), dataFimObj.getDate() + 1) // Adiciona 1 dia para incluir a data final
            break
         }
            
        
        }

        listaFiltrada = listaFiltrada.filter((item) => {
            const dataItem = formatarData(item.data)
            return dataItem >= inicio && dataItem < fim
        })
    }

    rendenrizarMovimentacoes(listaFiltrada)
}

