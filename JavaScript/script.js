// Pesquisa de séries do SerieBox
const campoBusca = document.querySelector("header input");
const cards = document.querySelectorAll(".card");

// Ignora maiúsculas, acentos, espaços e pontuação
function normalizar(texto) {
    return texto
        .normalize("NFD")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function filtrarSeries() {
    const busca = normalizar(campoBusca.value);

    cards.forEach(function (card) {
        const nome = normalizar(card.querySelector(".info-serie h2").textContent);
        const nomeImagem = normalizar(card.querySelector(".container-front img").alt);
        const encontrou = nome.includes(busca) || nomeImagem.includes(busca);

        // "" mantém o estilo original do CSS; "none" esconde o card
        card.style.display = encontrou ? "" : "none";
    });
}

campoBusca.addEventListener("input", filtrarSeries);

// ===== Virar os cards e mostrar os streamings =====

// [nome exibido, classe do CSS, preço inicial, site do ícone, cor (opcional)]
const servicos = {
    N: ["Netflix", "netflix", "R$ 20,90", "www.netflix.com"],
    P: ["Prime Video", "prime", "R$ 19,90", "www.primevideo.com"],
    H: ["HBO Max", "hbomax", "R$ 36,90", "www.max.com"],
    D: ["Disney+", "prime", "R$ 29,90", "www.disneyplus.com", "#3ad1e0"],
    G: ["Globoplay", "prime", "R$ 22,90", "globoplay.globo.com", "#ff6a3d"],
    M: ["Paramount+", "paramount", "R$ 34,90", "www.paramountplus.com"],
    L: ["Mercado Play", "mercadolivre", "Sem custos", "www.mercadolivre.com.br"],
    U: ["Universal+", "hbomax", "À parte", "www.universalplus.com"]
};

// Para corrigir uma série, troque as letras (veja a lista acima)
const catalogo = {
    "Brooklyn Nine-Nine": "N", "Dexter": "MP", "Cobra Kai": "N", "You": "N",
    "Stranger Things": "N", "The Rookie": "NLU", "The Flash": "NH", "The Boys": "P",
    "Arrow": "PH", "Lupin": "N", "Game Of Thrones": "H", "The Walking Dead": "ND",
    "The Last Of Us": "H", "Agents Of S.H.I.E.L.D": "D", "Loki": "D", "Friends": "H",
    "How I Mat Your Mother": "D", "How I Met Your Mother": "D",
    "The Big Bang Theory": "H", "Euphoria": "H", "The Simpsons": "D", "Forever": "N",
    "South Park": "M", "Elite": "N", "La Casa de Papel": "N", "Vis a Vis": "N",
    "Berlin and the Lady With an Ermine": "N", "Sex Education": "N",
    "The Umbrella Academy": "N", "Grey's Anatomy": "D", "The Office": "P",
    "Round 6": "N", "13 Reasons Why": "N", "Riverdale": "N", "Wandinha": "N",
    "Orphan Black": "P", "Outer Banks": "N", "Black Mirror": "N", "Adolescence": "N",
    "De Volta aos 15": "N", "Sintonia": "N", "Gossip Girl": "H",
    "Verdades Secretas": "G", "The Good Doctor": "G", "Teen Wolf": "P",
    "Vampire Diaries": "H", "Olympo": "N", "Glee": "D", "Lucifer": "N",
    "Peaky Blinders": "N", "Blindspot": "H", "Breaking Bad": "N",
    "Better Call Saul": "N", "Invencible": "P", "Futurama": "D", "Rick and Morty": "H"
};

function criarStreaming(letra) {
    const [nome, classe, preco, site, cor] = servicos[letra];
    return `
        <div class="container-streamers">
            <img src="https://${site}/favicon.ico" alt="${nome}" width="32" height="32">
            <h2 class="${classe}"${cor ? ` style="color: ${cor}"` : ""}>${nome}:</h2>
            <h3>${preco}</h3>
        </div>`;
}

cards.forEach(function (card) {
    const titulo = card.querySelector(".info-serie h2").textContent.trim();
    const letras = catalogo[titulo];

    if (letras) {
        card.querySelector(".container-back").innerHTML =
            '<h2 class="titulo-str">Opções de Streamens:</h2>' +
            Array.from(letras).map(criarStreaming).join("");
    }

    // Clicou, vira; clicou de novo, volta
    card.addEventListener("click", function () {
        card.classList.toggle("flipped");
    });
});