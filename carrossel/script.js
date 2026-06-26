const imagens = document.querySelectorAll('.imagens-slide img');
const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');
const containerIndicadores = document.getElementById('indicadores');
const containerCarrossel = document.querySelector('.carrossel-container');

let indiceAtual = 0;
let tempoTransicao = 3000; // Tempo em milissegundos (3 segundos)
let autoPlayInterval;

// 1. Cria as bolinhas indicadoras dinamicamente conforme a quantidade de imagens
function criarIndicadores() {
    imagens.forEach((_, index) => {
        const bolinha = document.createElement('div');
        bolinha.classList.add('bolinha');
        if (index === 0) bolinha.classList.add('ativa');
        
        // Permite clicar na bolinha para ir direto para a imagem
        bolinha.addEventListener('click', () => {
            mudarParaImagem(index);
            reiniciarAutoPlay();
        });
        
        containerIndicadores.appendChild(bolinha);
    });
}

// 2. Atualiza a exibição visual das imagens e das bolinhas
function atualizarCarrossel() {
    // Atualiza Imagens
    imagens.forEach(img => img.classList.remove('ativa'));
    imagens[indiceAtual].classList.add('ativa');

    // Atualiza Bolinhas
    const bolinhas = document.querySelectorAll('.bolinha');
    bolinhas.forEach(bolinha => bolinha.classList.remove('ativa'));
    if (bolinhas[indiceAtual]) {
        bolinhas[indiceAtual].classList.add('ativa');
    }
}

function mudarParaImagem(index) {
    indiceAtual = index;
    atualizarCarrossel();
}

function proximaImagem() {
    indiceAtual++;
    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }
    atualizarCarrossel();
}

function imagemAnterior() {
    indiceAtual--;
    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    }
    atualizarCarrossel();
}

// 3. Controle do Automático (Autoplay)
function iniciarAutoPlay() {
    autoPlayInterval = setInterval(proximaImagem, tempoTransicao);
}

function pararAutoPlay() {
    clearInterval(autoPlayInterval);
}

function reiniciarAutoPlay() {
    pararAutoPlay();
    iniciarAutoPlay();
}

// 4. Ouvintes de Eventos (Cliques nos botões)
btnNext.addEventListener('click', () => {
    proximaImagem();
    reiniciarAutoPlay();
});

btnPrev.addEventListener('click', () => {
    imagemAnterior();
    reiniciarAutoPlay();
});

// Pausa o carrossel automático quando o usuário passa o mouse por cima
containerCarrossel.addEventListener('mouseenter', pararAutoPlay);
containerCarrossel.addEventListener('mouseleave', iniciarAutoPlay);

// Inicializa o sistema ao carregar a página
criarIndicadores();
iniciarAutoPlay();
