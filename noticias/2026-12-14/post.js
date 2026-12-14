// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Aviso",
      "rotulo": "Anthropic · 11 dez 2026",
      "titulo": "Dispatch do Claude Cowork foi aposentado",
      "sub": "Quem usava precisa salvar memória, conversas e tarefas por conta própria."
    },
    {
      "tipo": "texto",
      "rotulo": "O que mudou",
      "titulo": "O Dispatch deixou de funcionar",
      "paragrafos": [
        "Em 11 de dezembro, a Anthropic avisou que o <b>Dispatch</b>, no Claude Cowork, foi aposentado para todos. Não dá mais para enviar mensagens do Dispatch.",
        "As tarefas agendadas criadas nele também <b>deixam de rodar</b> no seu computador."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Por quê",
      "titulo": "O Cowork agora roda na nuvem",
      "paragrafos": [
        "Segundo a Anthropic, o Claude Cowork agora pode rodar na nuvem, e você começa e acompanha tarefas pela web, pelo computador ou pelo celular, sem precisar do Dispatch.",
        "Outra opção citada: <b>Projetos</b> (beta) nos planos elegíveis."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que fazer",
      "titulo": "Como salvar seus dados",
      "itens": [
        [
          "⚠️",
          "Nada migra sozinho",
          "Memória e conversas do Dispatch não se movem automaticamente"
        ],
        [
          "⚙️",
          "Onde",
          "No computador usado com o Dispatch: Settings > Desktop app"
        ],
        [
          "⬇️",
          "Baixar",
          "Memória, conversas e lista de tarefas, em qualquer plano, se a organização permitir"
        ],
        [
          "📁",
          "Ou copiar",
          "Para um projeto privado nos planos Pro, Max e Ultra"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Prazo",
      "selo": "Aviso",
      "cor": "var(--green)",
      "titulo": "Por quanto tempo dá para salvar",
      "paragrafos": [
        "As opções ficam disponíveis por <b>pelo menos 30 dias</b> depois que o aviso de aposentadoria apareceu para você. A página não dá uma data exata.",
        "A mudança vale para planos individuais, Team e Enterprise, no app de computador. Países: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você usava o Dispatch?",
      "sub": "Conta nos comentários como você vai trabalhar agora.",
      "fonte": "Fonte: Anthropic (claude.com/changelog)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
