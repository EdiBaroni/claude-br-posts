// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Beta",
      "rotulo": "Anthropic · 22 dez 2026",
      "titulo": "Agora os seus projetos podem conversar entre si",
      "sub": "Um projeto do Claude pode enviar mensagens para os seus outros projetos."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Projetos que trocam mensagens",
      "paragrafos": [
        "Em 22 de dezembro, a Anthropic anunciou que um projeto pode mandar mensagens para os seus outros projetos.",
        "A função está em <b>beta</b>, isto é, ainda em fase de testes, e a Anthropic avisa que ela pode mudar durante esse período."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Controle",
      "titulo": "Você fica no comando",
      "itens": [
        [
          "🔔",
          "Permissão",
          "Na primeira vez que um projeto manda mensagem para outro, o Claude pede sua permissão"
        ],
        [
          "☝️",
          "Duas opções",
          "\"Allow once\" (só desta vez) ou \"Always allow\" (sempre)"
        ],
        [
          "⚙️",
          "Desligar",
          "Dá para desligar as mensagens de um projeto nas configurações dele"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Pro, Max e Ultra",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "Em beta nos planos Pro, Max e Ultra, nos apps do Claude.",
        "Planos Team e Enterprise, países e detalhes de como a mensagem chega ao outro projeto: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você usa projetos no Claude?",
      "sub": "Conta nos comentários como você organiza os seus.",
      "fonte": "Fonte: Anthropic (claude.com/changelog)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
