// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Beta",
      "rotulo": "Anthropic · 21 dez 2026",
      "titulo": "Claude 3D Builds: da ideia ao objeto",
      "sub": "O Claude desenha um modelo 3D que você refina, testa e constrói."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Descreva e o Claude desenha",
      "paragrafos": [
        "Em 21 de dezembro, a Anthropic apresentou o Claude 3D Builds, em <b>beta</b>, isto é, ainda em fase de testes.",
        "Você descreve o objeto que quer fazer, e o Claude cria um modelo 3D que dá para refinar, testar e construir."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Como funciona",
      "titulo": "Projetar, testar, construir",
      "itens": [
        [
          "✏️",
          "Projetar",
          "Parta de uma descrição, foto, desenho ou arquivo CAD"
        ],
        [
          "🧪",
          "Testar",
          "Simulação e teste de esforço dão uma estimativa de onde a peça pode dobrar ou quebrar"
        ],
        [
          "🖨️",
          "Construir",
          "Peças e instruções passo a passo; exporte STL ou 3MF para imprimir, ou STEP para CAD"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Cuidado",
      "titulo": "O teste é só uma estimativa",
      "paragrafos": [
        "A própria Anthropic avisa: é uma estimativa, então teste na vida real qualquer peça que sustente peso ou envolva segurança.",
        "Para começar, peça ao Claude no chat para usar o 3D Builds, ou abra \"Your library\" ou \"Artifacts\" na barra lateral, toque em + e escolha 3D Builds."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Pro, Max e Ultra",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "Em beta nos planos Pro, Max e Ultra, na web, no app de computador e no iOS e Android.",
        "Planos Team e Enterprise, e disponibilidade no Brasil: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "O que você criaria com o Claude 3D Builds?",
      "sub": "Conta nos comentários a sua ideia.",
      "fonte": "Fonte: Anthropic (claude.com/changelog)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
