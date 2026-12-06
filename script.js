const telefone = "559188804644";

const pecas = [
  { categoria: "Roupas", nome: "Top Maresia", foto: "kami-maresia.jpeg", preco: 75 },
  { categoria: "Roupas", nome: "Top Encanto", foto: "kami-encanto.jpeg", preco: 90 },
  { categoria: "Roupas", nome: "Saia Ondina", foto: "kami-ondina.jpeg", preco: 100 },
  { categoria: "Roupas", nome: "Saia Brasilidade", foto: "kami-brasilidade.jpeg", preco: 80 },
  { categoria: "Amigurumi", nome: "Chaveiro de Abelha", foto: "kami-abelha.jpeg", preco: 18 },
  { categoria: "Amigurumi", nome: "Chaveiro Nossa Senhora", foto: "kami-nossa-senhora.jpeg", preco: 25 },
  { categoria: "Amigurumi", nome: "Chaveiro Harry Potter", foto: "kami-harry-potter.jpeg", preco: 38 },
  { categoria: "Amigurumi", nome: "Chaveiro Homem-Aranha", foto: "kami-homem-aranha.jpeg", preco: 25 }
];

const grade = document.querySelector("#produtos");
const resultado = document.querySelector("#resultado");
const botaoTema = document.querySelector("#tema");
const filtros = document.querySelectorAll(".filtros button");
const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function mostrarFallback(imagem) {
  imagem.replaceWith(
    criarElemento("p", "sem-foto", "Imagem indisponível")
  );
}

function criarCartao(peca) {
  const cartao = criarElemento("article", "produto");
  const imagem = criarElemento("img");
  imagem.alt = peca.nome;
  imagem.addEventListener("error", () => mostrarFallback(imagem), { once: true });
  imagem.src = peca.foto;

  const detalhes = criarElemento("div", "detalhes");
  const consulta = criarElemento("a", "botao", "Consultar pelo WhatsApp");
  const mensagem = `Olá, Kami Crochê! Gostaria de saber mais sobre ${peca.nome}.`;

  consulta.href = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
  consulta.target = "_blank";
  consulta.rel = "noopener noreferrer";

  detalhes.append(
    criarElemento("p", "categoria", peca.categoria),
    criarElemento("h3", "", peca.nome),
    criarElemento("p", "preco", reais.format(peca.preco)),
    consulta
  );

  cartao.append(imagem, detalhes);
  return cartao;
}

function exibirPecas(categoria) {
  const visiveis = categoria === "Todas"
    ? pecas
    : pecas.filter(peca => peca.categoria === categoria);

  grade.replaceChildren(...visiveis.map(criarCartao));
  resultado.textContent = `${visiveis.length} peças exibidas.`;

  filtros.forEach(botao => {
    botao.setAttribute("aria-pressed", String(botao.dataset.categoria === categoria));
  });
}

document.querySelectorAll("[data-categoria]").forEach(controle => {
  controle.addEventListener("click", () => exibirPecas(controle.dataset.categoria));
});

function aplicarTema(escuro) {
  document.documentElement.dataset.tema = escuro ? "escuro" : "claro";
  botaoTema.setAttribute("aria-pressed", String(escuro));
}

botaoTema.addEventListener("click", () => {
  const escuroAtivo = document.documentElement.dataset.tema === "escuro";
  aplicarTema(!escuroAtivo);
});

const fotoAbertura = document.querySelector(".abertura img");
if (fotoAbertura.complete && fotoAbertura.naturalWidth === 0) {
  mostrarFallback(fotoAbertura);
} else {
  fotoAbertura.addEventListener("error", () => mostrarFallback(fotoAbertura), { once: true });
}

aplicarTema(window.matchMedia("(prefers-color-scheme: dark)").matches);
exibirPecas("Todas");