const xpSlider = document.getElementById("xpSlider");
const xpValue = document.getElementById("xpValue");
const bagiTitulo = document.getElementById("bagiTitulo");
const bagiTexto = document.getElementById("bagiTexto");
const bagiImagem = document.getElementById("bagiImagem");
const bagiImagemCr = document.getElementById("bagiImagemCr");

const categorias = [
  {
    limite: 1000,
    titulo: "Bagi Folha em Braco",
    texto: "Minha cabeça tá lisinha igual peito de frango.",
    imagem: "bagi-frango.png"
  },
  {
    limite: 5000,
    titulo: "Bagi Detetive",
    texto: "Eu não tenho nada a perder, só a minha vida.",
    imagem: "bagi-detetive.png"
  },
  {
    limite: 10000,
    titulo: "Bagi Caótica",
    texto: "O caos é inevitável...",
    imagem: "bagi-caos.png",
    credito: "@xyzzricky"
  },
  {
    limite: 15000, // para XP acima de 10.000
    titulo: "Bagi Mácula das Entidades",
    texto: "Você vai descobri porque eu tenho o título da Mácula das Entidades sua desgraçada!",
    imagem: "bagi-macula.png",
    credito: "@owo_marshh"
  },
  // {
  //   limite: 20000, // para XP acima de 20.000
  //   titulo: "Bagi Horror do Essys",
  //   texto: "Tem Essys aqui? Me leva, me mata (x3)",
  //   imagem: "bagi-essys.png"
  // },
  {
    limite: 30000, // para XP acima de 30.000
    titulo: "Bagi Epílogo da Arkanya",
    texto: "Mãe, eu sabia que estava fadada a ser teu epílogo, e tu sabia que eu iria te assistir renascer.",
    imagem: "bagi-epilogo.png"
  },
  {
    limite: 50000, // para XP acima de 50.000
    titulo: "Bagi Obstinerd",
    texto: "Não sou decodificadora, não sou codificadora, nem obstinada, sou OBSTINERD!",
    imagem: "bagi-obstinerd.png",
    credito: "@lulydelulu"
  }
];

xpSlider.addEventListener("input", () => {
  const xp = parseInt(xpSlider.value);
  xpValue.textContent = xp;

  const resultado = classificarBagi(xp);

  bagiTitulo.textContent = resultado.titulo;
  bagiTexto.textContent = resultado.texto;
  bagiImagem.src = `assets/${resultado.imagem}`;
  bagiImagemCr.textContent = resultado.credito ? `Créditos: ${resultado.credito}` : '';
});

// Função para classificar a Bagi
function classificarBagi(xp) {
  for (let categoria of categorias) {
    if (xp < categoria.limite) {
      return categoria;
    }
  }
}

