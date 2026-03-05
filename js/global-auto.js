// 1. Logica automatica para o menu (index)
// buscamos todos os inputs do tipo botao dentro da classe .prjetct__button-group

const botoesProjeto = document.querySelectorAll('.project__button-group input[type="button"]');
console.log(botoesProjeto);

if (botoesProjeto.length > 0) {
    botoesProjeto.forEach((botao, index) => {
        botao.addEventListener('click', () => {
            // O index comeca em 0, entao somamos 1 para bater com porjeto 01, projeto 02 etc
            const numeroProjeto = (index + 1).toString().padStart(2, '0');
            window.location.href = `./pages/projeto${numeroProjeto}.html`;

        });
    });
} 