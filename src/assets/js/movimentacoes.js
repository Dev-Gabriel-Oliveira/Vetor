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
const contadorMovimentacao = document.querySelector('.contador-movimentacao')
const totalReceita = document.querySelector('#total-receita')
const totalDespesa = document.querySelector('#total-despesa')
const saldoPeriodo = document.querySelector('#saldo-periodo')
const modal = document.querySelector('#modal-nova-movimentacao')
const formModal = document.querySelector('#form-movimentacao')
const modalTitulo = document.querySelector('#modal-titulo')
const modalExcluir = document.querySelector('#modal-excluir')
const excluirDescricao = document.querySelector('#excluir-descricao')
const botaoFecharExcluir = document.querySelector('#fechar-excluir')
const botaoCancelarExcluir = document.querySelector('#cancelar-excluir')
const botaoConfirmarExcluir = document.querySelector('#confirmar-excluir')
const botaoFecharMovimentacao = document.querySelector('#fechar')
const botaoNovaMovimentacao = document.querySelector('#nova-movimentacao')
const botaoSalvarMovimentacao = document.querySelector('#salvar-movimentacao')
const botaoCancelarMovimentacao = document.querySelector('#cancelar-movimentacao')
const adicionarDescricao = document.querySelector('#adicionar-descricao')
const adicionarValor = document.querySelector('#adicionar-valor')
const adicionarTipo = document.querySelector('#adicionar-tipo')
const adicionarData = document.querySelector('#adicionar-data')
const adicionarCateogira = document.querySelector('#adicionar-categoria')
const paginacao = document.querySelector('#paginacao')
let paginaAtual = 1
const itensPorPagina = 5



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
    "contas": "receipt-text"
}

const cores = {
    "alimentação": "var(--categoria-azul)",
    "transporte": "var(--categoria-amarelo)",
    "saúde": "var(--categoria-verde)",
    "moradia": "var(--categoria-vermelho)",
    "renda": "var(--categoria-verde)",
    "educação": "var(--categoria-laranja)",
    "lazer": "var(--categoria-rosa)",
    "contas": "var(--categoria-roxo)"
}

function rendenrizarMovimentacoes(lista = movimentacoes) {
    tabelaMovimentacoes.innerHTML = "";
    atualizarIndicadores(lista)
 
    if(lista.length === 0) {
        
        tabelaMovimentacoes.innerHTML = `
            <div class="estudo-vazio">
            <i data-lucide="search-x"></i>
            <p>Nenhuma movimentação encontrada.</p>
            </div>
        `;
        
        lucide.createIcons();
        paginacao.innerHTML = ""
        atualizarContador(0, 0)
        return 
    }
        const totalPaginas = Math.ceil(lista.length / itensPorPagina)

        if(paginaAtual > totalPaginas){
            paginaAtual = totalPaginas
        }

        const inicio = (paginaAtual - 1) * itensPorPagina
        const fim = inicio + itensPorPagina
        const itensPagina = lista.slice(inicio, fim)

        atualizarContador(itensPagina.length, lista.length)
       
    itensPagina.forEach((item) => {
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
            <button type='button' class="btn-editar"  data-id='${item.id}' aria-label='Editar'><i data-lucide='pencil'></i></button>
            <button type='button' class="btn-excluir" data-id='${item.id}' aria-label='Excluir'><i data-lucide='trash-2'></i></button>
        </div>


       `
       tabelaMovimentacoes.appendChild(linha)
    })
    renderizarPaginacao(totalPaginas)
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
function aplicarFiltros(manterPagina = false) {
    if(!manterPagina){
        paginaAtual = 1
    }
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

            if(dataInicio){
                inicio = converterDataInput(dataInicio)
            }

            if(dataFim){
            const dataFimObj = converterDataInput(dataFim)
            fim = new Date(dataFimObj.getFullYear(), dataFimObj.getMonth(), dataFimObj.getDate() + 1) // Adiciona 1 dia para incluir a data final
            }
            break
         }
            
        
        }

        listaFiltrada = listaFiltrada.filter((item) => {
            const dataItem = formatarData(item.data)
            if(inicio && dataItem < inicio) return false
            if(fim && dataItem >= fim) return false
            return true
        })

    
    }

    rendenrizarMovimentacoes(listaFiltrada)
}

// Função Atualizar Contador ---------------------------------
function atualizarContador(exibidas, total) {
    const palavra = total === 1 ? "movimentação" : "movimentações";

    contadorMovimentacao.innerHTML = `Mostrando <strong>${exibidas}</strong> de <strong>${total}</strong> ${palavra}` 
}

//Paginação ------------------------------------------------

function renderizarPaginacao(totalPaginas){
    paginacao.innerHTML = ""

    if(totalPaginas <= 1){
        return
    }

    paginacao.innerHTML += `
    <button type="button" class="pagina-anterior" aria-label="Pagina anterior" ${paginaAtual === 1 ? "disabled" : ""}><i data-lucide="chevron-left"></i></button>  
    `
    for(let i = 1; i <= totalPaginas; i++){
    paginacao.innerHTML += `
    <button type="button" class="pagina ${i === paginaAtual ? "ativo" : ""}" data-pagina="${i}">${i}</button>
    `
    }

    paginacao.innerHTML += `
        <button type="button" class="proxima-pagina" aria-label="Próxima página"  ${paginaAtual ===  totalPaginas ? "disabled" : ""}><i data-lucide="chevron-right"></i></button>
    `
}

paginacao.addEventListener("click", (evento) => {
    const bntPagina = evento.target.closest(".pagina")
    const bntAnterior = evento.target.closest(".pagina-anterior")
    const bntProxima = evento.target.closest(".proxima-pagina")

    if(bntPagina){
        paginaAtual = Number(bntPagina.dataset.pagina)
        aplicarFiltros(true)
    }

    if(bntAnterior && !bntAnterior.disabled){
        paginaAtual -- 
        aplicarFiltros(true)
    }

    if(bntProxima && !bntProxima.disabled){
        paginaAtual ++
        aplicarFiltros(true)
    }
})

// Indicadores Financeiros ------------------------------------


//Calcular Receita
function calcularReceita(lista){
    let totalReceita = 0 
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === "receita"){
            totalReceita += item.valor
        }
    })

    return totalReceita
}

//Calcular Despesa 
function calcularDespesa(lista){
    let totalDespesa = 0
    lista.forEach((item) => {
        if(item.tipo.toLowerCase() === "despesa"){
            totalDespesa += item.valor
        }
    })
    return totalDespesa
}

//Calcular Saldo Período 
function calcularSaldoPeriodo(lista){
    return calcularReceita(lista) - calcularDespesa(lista)
}

//Formartar valores
function formatarReais(valor){
    return  valor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
}

//Atualizar Indicadores

function atualizarIndicadores(lista){
  totalReceita.textContent =  formatarReais(calcularReceita(lista))
  totalDespesa.textContent =  formatarReais(calcularDespesa(lista))
   
  const saldo = calcularSaldoPeriodo(lista)

   saldoPeriodo.textContent = formatarReais(saldo)

   const card = saldoPeriodo.closest(".card-indicador")
   card.classList.toggle("positivo", saldo > 0)
   card.classList.toggle("negativo", saldo < 0)

}

// Adicionar nova movimentação ------------------------------

//Abrir Nova Movimentação
botaoNovaMovimentacao.addEventListener("click", () => {
    idEditando = null
    formModal.reset()
    modalTitulo.textContent = "Nova movimentação"
    modal.showModal()
})

//Fechar Nova Movimentação

botaoCancelarMovimentacao.addEventListener("click", () => {
    modal.close()
})

botaoFecharMovimentacao.addEventListener("click", () =>{
    modal.close()
})

//Ouvir o salvar (submit)

formModal.addEventListener("submit", (evento) => {
    evento.preventDefault()

    const valor = Number(adicionarValor.value)
    const descricao = adicionarDescricao.value
    const categoria = adicionarCateogira.value
    const tipo = adicionarTipo.value
    const [ano, mes, dia] = adicionarData.value.split("-")
    const data = `${dia}/${mes}/${ano}`

    if(idEditando !== null) {
    const item = movimentacoes.find((m) => m.id === idEditando)
     item.descricao = descricao
     item.categoria = categoria
     item.tipo = tipo
     item.valor = valor
     item.data = data   
     idEditando = null
    }else{
    const novaMovimentacao =  {
     id: Date.now(),
     data,
     descricao,
     categoria,
     tipo,
     valor,
    }
      movimentacoes.unshift(novaMovimentacao)
    }

    salvarMovimentacoes()
    aplicarFiltros()
    formModal.reset()
    modal.close() 
})

//Botao Acoes -----------------------
let idEditando = null
let idExcluindo = null

function excluirMovimentacao(id){
    movimentacoes = movimentacoes.filter((item) => {
     return item.id !== id
    })
    salvarMovimentacoes()
    aplicarFiltros()
}

function abrirModalExcluir(id){
    const item = movimentacoes.find((item) => item.id === id)

    idExcluindo = id
    excluirDescricao.textContent = item.descricao
    modalExcluir.showModal()
}

function editarMovimentacao(id){
    const item = movimentacoes.find((item) => item.id === id)
    idEditando = id

    adicionarDescricao.value = item.descricao
    adicionarCateogira.value = item.categoria
    adicionarTipo.value = item.tipo
    adicionarValor.value = item.valor
    const [dia, mes, ano] = item.data.split("/")
    adicionarData.value = `${ano}-${mes}-${dia}`
    modalTitulo.textContent = "Editar movimentação"

    modal.showModal()
}

tabelaMovimentacoes.addEventListener("click", (evento) =>{
    const bntExcluir = evento.target.closest(".btn-excluir")
    const bntEditar = evento.target.closest(".btn-editar")

    if(bntExcluir){
     const id =  Number(bntExcluir.dataset.id)
        abrirModalExcluir(id)
    }

    if(bntEditar){
        const id = Number(bntEditar.dataset.id)
        editarMovimentacao(id)

    }

})

botaoConfirmarExcluir.addEventListener("click", () => {
    if(idExcluindo !== null){
        excluirMovimentacao(idExcluindo)
        idExcluindo = null
    }
    modalExcluir.close()
})

botaoCancelarExcluir.addEventListener("click", () => {
   idExcluindo = null
   modalExcluir.close()
})

botaoFecharExcluir.addEventListener("click", () => {
    idExcluindo = null
    modalExcluir.close()
})