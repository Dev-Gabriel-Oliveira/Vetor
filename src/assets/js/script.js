const botaoMenu = document.querySelector(".botao-menu-mobile");
const sidebar = document.querySelector(".sidebar")

botaoMenu.addEventListener('click', () => {
    sidebar.classList.toggle('aberta')
})