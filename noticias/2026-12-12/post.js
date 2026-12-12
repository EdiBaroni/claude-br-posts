// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Segurança",
      "rotulo": "Anthropic · 10 dez 2026",
      "titulo": "Anthropic atualiza avaliação de riscos e adia treino de modelo",
      "sub": "O pré-treino do próximo modelo de ponta fica para janeiro, segundo a empresa."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Duas avaliações do Relatório de Risco",
      "paragrafos": [
        "O Relatório de Risco é uma avaliação periódica do risco catastrófico dos sistemas de IA da Anthropic e do que a empresa faz para reduzi-lo. O de agosto de 2026 foi atualizado em duas partes.",
        "As partes são o <b>alinhamento</b> dos modelos e a <b>automação da pesquisa de IA</b>."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Alinhamento",
      "titulo": "Risco baixo, mas maior que em agosto",
      "paragrafos": [
        "Alinhamento é o modelo agir como seus criadores querem. A Anthropic diz que o risco continua <b>baixo</b>, mas aumentou desde agosto, não por algum incidente, e sim porque o \"Model 7\" é bem mais capaz.",
        "Com um modelo mais capaz, fica mais difícil ter certeza. A empresa reconhece que a avaliação depende em parte de julgamentos subjetivos."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Pesquisa de IA",
      "titulo": "De \"baixo\" para \"incerto\"",
      "paragrafos": [
        "Sobre a IA automatizar a própria pesquisa, o risco passou de baixo para <b>incerto</b>: a empresa não pode mais dizer com confiança que é baixo, mas chamar de médio ou alto seria exagero.",
        "O motivo principal é segurança: nenhum laboratório de ponta tem hoje proteção forte o bastante contra o roubo dos pesos dos modelos por atacantes muito sofisticados."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que muda",
      "titulo": "Medidas anunciadas",
      "itens": [
        [
          "⏸️",
          "Treino adiado",
          "O pré-treino do próximo modelo de ponta fica para janeiro, ou mais"
        ],
        [
          "🔬",
          "O que segue",
          "Pesquisas menores, testes e pós-treino de modelos atuais não pausam"
        ],
        [
          "⏳",
          "Espera de 14 dias",
          "Em teste, antes de usar novos modelos em pesquisa de capacidades"
        ],
        [
          "🔒",
          "Mais segurança",
          "Servidores restritos para treinar e rodar os modelos mais capazes"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Atenção",
      "selo": "Sem números",
      "cor": "var(--green)",
      "titulo": "O que a página não traz",
      "paragrafos": [
        "O texto não dá percentuais nem limites numéricos para \"baixo\", \"incerto\" ou \"alto\". Os detalhes ficam em dois relatórios ligados na página, que não li. A Anthropic diz que o próximo Relatório de Risco completo sai nos próximos meses.",
        "Este post só repete o que a página oficial afirma."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Adiar um modelo por segurança é a atitude certa?",
      "sub": "Conta nos comentários o que você acha.",
      "fonte": "Fonte: Anthropic (anthropic.com/news)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
