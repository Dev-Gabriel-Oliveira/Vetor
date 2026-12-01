// Botao do Menu Mobile

const botaoMenu = document.querySelector(".botao-menu-mobile");
const sidebar = document.querySelector(".sidebar")

if(botaoMenu && sidebar) {
    botaoMenu.addEventListener("click", () => {
       sidebar.classList.toggle("aberta")
    });

    document.addEventListener("click", (evento) => {
        const clicouFora = !sidebar.contains(evento.target) && !botaoMenu.contains(evento.target);

        if(sidebar.classList.contains("aberta") && clicouFora){
            sidebar.classList.remove("aberta")
        }
        })
}


