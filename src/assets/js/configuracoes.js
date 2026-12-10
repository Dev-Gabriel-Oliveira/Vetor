const formEmpresa = document.querySelector('#form-empresa')
const nomeEmpresa = document.querySelector('#nome-empresa')
const cnpjEmpresa = document.querySelector('#cnpj')
const emailEmpresa = document.querySelector('#email-empresa')
const telfoneEmpresa = document.querySelector('#telefone-empresa')
const bntSalvarAlteracoes = document.querySelector('#salvar-alteracoes')
const avatarUsuario = document.querySelector('#avatar-usuario')
const blocoNomeUsuario = document.querySelector('#bloco-nome-usuario')
const nomeUsuarioTexto = document.querySelector('#nome-usuario-texto')
const btnEditarNome = document.querySelector('#btn-editar-nome')
const blocoEditarNome = document.querySelector('#bloco-editar-nome')
const inputNomeUsuario = document.querySelector('#input-nome-usuario')
const btnSalvarNome = document.querySelector('#btn-salvar-nome')
const btnCancelarNome = document.querySelector('#btn-cancelar-nome')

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

telfoneEmpresa.addEventListener("input", () => {
    telfoneEmpresa.value = formatarTelefone(telfoneEmpresa.value)
})

//Minha Conta ----------------------------

function gerarIniciais(nome){
    const partes = nome.trim().split(/\s+/).filter(Boolean)

    if(partes.length === 0) return "US"
    if(partes.length === 1) return partes[0].slice(0, 2).toUpperCase()

    const primeira = partes[0][0]
    const ultima = partes[partes.length -1][0]
    return (primeira + ultima).toUpperCase()
}

function carregarNomeUsuario() {
    const nomeSalvo = localStorage.getItem('vetor_usuario_nome')
    if(!nomeSalvo) return

    nomeUsuarioTexto.textContent = nomeSalvo
    avatarUsuario.textContent = gerarIniciais(nomeSalvo)
}

carregarNomeUsuario()

function abrirEdicaoNome() {
    const nomeSalvo = localStorage.getItem('vetor_usuario_nome')
    inputNomeUsuario.value = nomeSalvo || ''

    blocoNomeUsuario.classList.add('escondido')
    blocoEditarNome.classList.remove('escondido')
    inputNomeUsuario.focus()
}

function fecharEdicaonome(){
    blocoEditarNome.classList.add('escondido')
    blocoNomeUsuario.classList.remove('escondido')
}

btnEditarNome.addEventListener("click", abrirEdicaoNome)
btnCancelarNome.addEventListener("click", fecharEdicaonome)

function salvarNomeUsuario() {
    const novoNome = inputNomeUsuario.value.trim()

    if(!novoNome){
        fecharEdicaonome()
        return
    }

    localStorage.setItem('vetor_usuario_nome', novoNome)
    nomeUsuarioTexto.textContent = novoNome
    avatarUsuario.textContent = gerarIniciais(novoNome)
    fecharEdicaonome()
}

btnSalvarNome.addEventListener("click", salvarNomeUsuario)

inputNomeUsuario.addEventListener("keydown", (evento) => {
    if(evento.key === "Enter"){
        salvarNomeUsuario()
    }
    if(evento.key === "Escape"){
        fecharEdicaonome()
    }
})