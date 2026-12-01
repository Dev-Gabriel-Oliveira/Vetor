const tabelaMovimentacoes = document.querySelector('#corpo-movimentacoes');
const tipoFiltro = document.querySelector('#tipo');
const categoriaFiltro = document.querySelector('#categoria');
const periodoFiltro = document.querySelector('#data');
const pesquisaFiltro = document.querySelector('#pesquisa');
const limparPesquisa = document.querySelector('.limpar-pesquisa');
const ordemFiltro = document.querySelector('#ordem');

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

// Filtro Período -- Hoje | Esta semana | Este mês | Este ano--------------------------------------------------------
periodoFiltro.addEventListener('change', () => {
    aplicarFiltros()
})

// Function datas -- ----------------------------------------------------------------------------------------
function formatarData(dataTexto) {
    const [dia, mes, ano] = dataTexto.split('/')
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
       listaFiltrada = listaFiltrada.filter((item) => {
        const dataItem = formatarData(item.data)
       })
    }

    rendenrizarMovimentacoes(listaFiltrada)
}

