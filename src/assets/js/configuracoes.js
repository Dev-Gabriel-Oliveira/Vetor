const formEmpresa = document.querySelector('#form-empresa')
const nomeEmpresa = document.querySelector('#nome-empresa')
const cnpjEmpresa = document.querySelector('#cnpj')
const emailEmpresa = document.querySelector('#email-empresa')
const telfoneEmpresa = document.querySelector('#telefone-empresa')
const bntSalvarAlteracoes = document.querySelector('#salvar-alteracoes')

formEmpresa.addEventListener("submit", (evento) =>{
    evento.preventDefault()

    const dadoEmpresa = {
        nome: nomeEmpresa.value.trim(),
        cpnj: cnpjEmpresa.value.trim(),
        email: emailEmpresa.value.trim(),
        telefome: telfoneEmpresa.value.trim()
    }
    localStorage.setItem('vetor_empresa', JSON.stringify(dadoEmpresa))

    bntSalvarAlteracoes.textContent = "Alterações salvas!"
    bntSalvarAlteracoes.classList.add("salvo")

    setTimeout(() => {
        bntSalvarAlteracoes.textContent = "Salvar Alterações"
        bntSalvarAlteracoes.classList.remove("salvo")
       }, 2000)
})

function carregarDadosEmpresa() {
    const dadosSalvos = localStorage.getItem('vetor_empresa')

    if(!dadosSalvos) return

    const dados = JSON.parse(dadosSalvos)
    nomeEmpresa.value = dados.nome || ''
    cnpjEmpresa.value = dados.cpnj || ''
    emailEmpresa.value = dados.email || ''
    telfoneEmpresa.value = dados.telefome || ''
}

carregarDadosEmpresa()

function formatarCNPJ(valor){
    let numeros = valor.replace(/\D/g, '').slice(0,14)

    numeros = numeros.replace(/^(\d{2})(\d)/, '$1.$2')
    numeros = numeros.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    numeros = numeros.replace(/\.(\d{3})(\d)/, '.$1/$2')
    numeros = numeros.replace(/(\d{4})(\d)/, '$1-$2')
    
    return numeros
}

function formatarTelefone(valor){
    let numeros = valor.replace(/\D/g, '').slice(0,11)

    if(numeros.length <= 10){
         numeros = numeros.replace(/^(\d{2})(\d)/, '($1) $2')
        numeros = numeros.replace(/(\d{4})(\d)/, '$1-$2')
    } else {
         numeros = numeros.replace(/^(\d{2})(\d)/, '($1) $2')
        numeros = numeros.replace(/(\d{5})(\d)/, '$1-$2')
    }

    return numeros
}

cnpjEmpresa.addEventListener("input", () => {
    cnpjEmpresa.value = formatarCNPJ(cnpjEmpresa.value)
})

telfoneEmpresa;addEventListener("input", () => {
    telfoneEmpresa.value = formatarTelefone(telfoneEmpresa.value)
})