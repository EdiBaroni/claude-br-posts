// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novo modelo",
      "rotulo": "Anthropic · 21 dez 2026",
      "titulo": "Chegam o Claude Opus 5.6 e o Sonnet 5.6",
      "sub": "Dois novos modelos, no mesmo preço dos anteriores."
    },
    {
      "tipo": "texto",
      "rotulo": "O que foi anunciado",
      "titulo": "Os dois já estão disponíveis",
      "paragrafos": [
        "Em 21 de dezembro, a Anthropic lançou o Claude Opus 5.6 e o Claude Sonnet 5.6, com disponibilidade geral.",
        "Segundo a Anthropic, o Opus 5.6 é uma melhora substancial sobre o Opus 5.5, e ambos têm os mesmos preços dos modelos 5.5."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "No dia a dia",
      "titulo": "O que muda na prática",
      "itens": [
        [
          "🧠",
          "Opus 5.6",
          "Pode trabalhar por horas com pouca orientação em tarefas complexas"
        ],
        [
          "🆓",
          "Sonnet 5.6",
          "Vira o modelo padrão do plano gratuito"
        ],
        [
          "💻",
          "Planos pagos",
          "Os dois estão nos apps e no Claude Code"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Para desenvolvedores",
      "titulo": "Atenção aos ajustes na API",
      "paragrafos": [
        "Os nomes na API são <b>claude-opus-5-6</b> e <b>claude-sonnet-5-6</b>. No Sonnet 5.6, o pensamento fica sempre ligado.",
        "Saídas estruturadas não garantem mais seguir o esquema, e os resumos de pensamento chegam de uma vez, sem streaming."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Planos pagos",
      "cor": "var(--green)",
      "titulo": "Onde usar",
      "paragrafos": [
        "Os dois modelos estão em todos os planos pagos, na API e nas nuvens Amazon Web Services, Google Cloud e Microsoft Foundry. No Enterprise, vêm desligados por padrão: um dono da organização precisa ativá-los.",
        "Disponibilidade específica no Brasil: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você vai testar o novo Claude?",
      "sub": "Conta nos comentários para que você usa o Claude.",
      "fonte": "Fonte: Anthropic (anthropic.com/claude-opus-5-6-and-sonnet-5-6)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
