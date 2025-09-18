const frases = [
  "Acredite no processo.",
  "Você é mais forte do que imagina.",
  "Transforme obstáculos em combustível.",
  "Persistência é o caminho do êxito.",
  "A ação é a chave para o sucesso."
];

const versiculos = [
  "Filipenses 4:13 — “Tudo posso naquele que me fortalece.”",
  "Isaías 41:10 — “Não temas, porque eu sou contigo.”",
  "Salmos 23:1 — “O Senhor é o meu pastor; nada me faltará.”",
  "Romanos 8:31 — “Se Deus é por nós, quem será contra nós?”",
  "Josué 1:9 — “Sê forte e corajoso... o Senhor, teu Deus, é contigo por onde quer que andares.”"
];

const filmesBiblicos = [
  "📘 Coração de Servo, Mente de Líder – Jack Hyles\nFocado em liderança cristã com base na humildade e serviço.",
  "📘 Imitação de Cristo – Thomas à Kempis\nUm dos livros mais lidos depois da Bíblia. Fala sobre humildade, oração e vida cristã prática.",
  "📘 O Peregrino – John Bunyan\nUma alegoria poderosa sobre a jornada espiritual rumo à salvação. Rico em ensinamentos sobre fé e perseverança."
];

function gerarAleatorio(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

document.getElementById("btnFrase").addEventListener("click", () => {
  document.getElementById("resultado").textContent = gerarAleatorio(frases);
});

document.getElementById("btnVersiculo").addEventListener("click", () => {
  document.getElementById("resultado").textContent = gerarAleatorio(versiculos);
});

document.getElementById("btnFilme").addEventListener("click", () => {
  document.getElementById("resultado").textContent = gerarAleatorio(filmesBiblicos);
});
