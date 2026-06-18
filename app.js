// =============================================================================
// app.js — Lógica de INTERAÇÃO do portal de imóveis
// =============================================================================
// Este JavaScript é o motivo pelo qual precisamos do Selenium (e não só do
// requests/BeautifulSoup). Os imóveis NÃO existem no HTML inicial: eles são
// criados aqui pelo JS, e só DEPOIS de duas interações do usuário:
//   1) fazer login (qualquer usuário/senha funciona — login "fake")
//   2) clicar em "Carregar mais" para trazer imóveis adicionais
//
// Como o requests só enxerga o HTML inicial (sem JS executado), ele NÃO veria
// esses imóveis. O Selenium controla um navegador real, executa este JS,
// realiza as interações e só então o conteúdo fica disponível para raspar.
// =============================================================================

// Banco de dados fake de imóveis (em um site real, viria de um servidor).
const IMOVEIS = [
  { titulo: "Apartamento 2 quartos",   bairro: "Centro",        preco: "R$ 320.000", detalhes: "65 m² · 1 vaga" },
  { titulo: "Casa com quintal",        bairro: "Jardim América", preco: "R$ 540.000", detalhes: "120 m² · 2 vagas" },
  { titulo: "Studio mobiliado",        bairro: "Vila Nova",      preco: "R$ 210.000", detalhes: "32 m² · 0 vaga" },
  { titulo: "Cobertura duplex",        bairro: "Beira-Mar",      preco: "R$ 1.250.000", detalhes: "180 m² · 3 vagas" },
  { titulo: "Apartamento 3 quartos",   bairro: "Bela Vista",     preco: "R$ 480.000", detalhes: "95 m² · 2 vagas" },
  { titulo: "Casa de condomínio",      bairro: "Alphaville",     preco: "R$ 890.000", detalhes: "210 m² · 4 vagas" },
];

// Quantos imóveis aparecem por vez (a cada clique em "Carregar mais").
const POR_PAGINA = 3;
let exibidos = 0; // quantos já estão na tela

// ---------------------------------------------------------------------------
// PASSO 1: o login. Qualquer usuário/senha funciona (login fake).
// Ao enviar o formulário, escondemos o login e mostramos a tela de imóveis.
// ---------------------------------------------------------------------------
document.getElementById("form-login").addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede o recarregamento padrão da página

  // Esconde a tela de login e revela a tela de imóveis
  document.getElementById("tela-login").classList.add("oculto");
  document.getElementById("tela-imoveis").classList.remove("oculto");

  // Carrega o primeiro lote de imóveis
  carregarMais();
});

// ---------------------------------------------------------------------------
// PASSO 2: o botão "Carregar mais" acrescenta mais imóveis à lista.
// ---------------------------------------------------------------------------
document.getElementById("btn-carregar-mais").addEventListener("click", carregarMais);

function carregarMais() {
  const lista = document.getElementById("lista-imoveis");
  const proximos = IMOVEIS.slice(exibidos, exibidos + POR_PAGINA);

  proximos.forEach(function (imovel) {
    const card = document.createElement("article");
    card.className = "imovel"; // mesma classe que o Selenium/BeautifulSoup vão procurar
    card.innerHTML = `
      <div class="imovel-imagem">Foto do imóvel</div>
      <div class="imovel-corpo">
        <h2 class="imovel-titulo">${imovel.titulo}</h2>
        <p class="imovel-bairro">${imovel.bairro}</p>
        <p class="imovel-preco">${imovel.preco}</p>
        <p class="imovel-detalhes">${imovel.detalhes}</p>
      </div>
    `;
    lista.appendChild(card);
  });

  exibidos += proximos.length;

  // Quando não houver mais imóveis, esconde o botão e mostra o aviso de fim.
  if (exibidos >= IMOVEIS.length) {
    document.getElementById("btn-carregar-mais").classList.add("oculto");
    document.getElementById("fim-lista").classList.remove("oculto");
  }
}
