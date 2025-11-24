const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector("#search-input");

let data = [];
let dadosParaBusca = []; // Lista de dados que será usada para busca e exibição

// Função para buscar os dados do arquivo JSON
async function fetchDados() {
    try {
        const resposta = await fetch("data.json");
        data = await resposta.json();

        // Agora, usamos todos os dados para a exibição inicial e para a busca
        dadosParaBusca = [...data]; // Copia todos os dados para a lista de busca
        renderizarCards(dadosParaBusca); // Renderiza a lista completa
    } catch (error) {
        console.error("Falha ao buscar os dados:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Tente novamente mais tarde.</p>";
    }
}

// Função para renderizar os cards na tela
function renderizarCards(dados) {
    if (!cardContainer) return; // Proteção caso o container não seja encontrado

    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    if (dados.length === 0) {
        cardContainer.innerHTML = "<p class='no-results'>Nenhum resultado encontrado.</p>";
        return;
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");

        // Cria a lista de usos a partir do array no JSON
        const usosList = dado.usos.map(uso => `<li>${uso}</li>`).join('');

        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Ano:</strong> ${dado.ano}</p>
            <p><strong>Criador(a):</strong> ${dado.criador}</p>
            <p>${dado.descricao}</p>
            <div class="usos-container">
                <strong>Principais usos:</strong>
                <ul>${usosList}</ul>
            </div>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Função que executa a lógica de busca
function executarBusca() {
    const termoBusca = searchInput.value.toLowerCase();

    // Se a busca estiver vazia, mostra a lista inicial novamente
    if (termoBusca === '') {
        renderizarCards(dadosParaBusca);
        return;
    }
    
    // Filtra TODAS as linguagens que COMEÇAM COM o termo buscado
    const dadosFiltrados = data.filter(dado => dado.nome.toLowerCase().startsWith(termoBusca));
    renderizarCards(dadosFiltrados);
}

// Adiciona eventos para acionar a busca
searchInput.addEventListener("input", executarBusca);

// Busca os dados iniciais quando a página carrega
fetchDados();

// --- LÓGICA PARA ANIMAÇÃO DE FUNDO BINÁRIA ---

const backgroundAnimation = document.getElementById('background-animation');

/**
 * Cria um único dígito binário (0 ou 1) e o anima.
 */
function createBinaryDigit() {
    if (!backgroundAnimation) return;

    const digit = document.createElement('span');
    digit.className = 'binary-digit';
    digit.textContent = Math.random() > 0.5 ? '1' : '0';

    // Define propriedades aleatórias para cada dígito
    const size = Math.random() * 24 + 12; // Tamanho entre 12px e 36px
    const duration = Math.random() * 4 + 3; // Duração entre 3s e 7s
    const horizontalPosition = Math.random() * 100;

    digit.style.left = `${horizontalPosition}vw`;
    digit.style.fontSize = `${size}px`;
    digit.style.animationDuration = `${duration}s`;
    // Delay aleatório para que os dígitos não comecem todos ao mesmo tempo
    digit.style.animationDelay = `${Math.random() * 7}s`;

    backgroundAnimation.appendChild(digit);

    // Remove o dígito do DOM após a animação para evitar sobrecarga
    digit.addEventListener('animationend', () => {
        digit.remove();
    }, { once: true }); // O listener será removido após ser executado uma vez
}

/**
 * Inicia a criação contínua de dígitos binários de forma otimizada.
 */
function startBackgroundAnimation() {
    // Cria um novo dígito em um intervalo regular para manter a animação contínua.
    // Um intervalo menor (ex: 100ms) cria uma "chuva" mais densa.
    setInterval(createBinaryDigit, 100);
}

// Inicia a animação de fundo quando a página carrega
startBackgroundAnimation();
