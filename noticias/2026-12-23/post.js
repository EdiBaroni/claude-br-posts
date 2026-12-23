// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 21 dez 2026",
      "titulo": "A Anthropic atualiza a constituição do Claude",
      "sub": "A versão 2 é bem mais curta e muda a forma de explicar o caráter do Claude."
    },
    {
      "tipo": "texto",
      "rotulo": "O contexto",
      "titulo": "O que é a constituição",
      "paragrafos": [
        "É o documento em que a Anthropic descreve o caráter e o comportamento que busca ao treinar o Claude. A primeira versão saiu em janeiro de 2026.",
        "Em 21 de dezembro saiu a v2, que a empresa descreve como parecida em conteúdo e abordagem com a de janeiro."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que mudou",
      "titulo": "Principais mudanças da v2",
      "itens": [
        [
          "✂️",
          "Mais curta",
          "A Anthropic encurtou o documento de forma significativa"
        ],
        [
          "🧭",
          "Novo eixo",
          "Parte do papel e do caráter do Claude, não de quatro valores em ordem"
        ],
        [
          "🤝",
          "Agentes",
          "Nova parte sobre trabalhar com outros agentes de IA, inclusive cópias do Claude"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Segurança",
      "titulo": "O que a Anthropic diz sobre segurança",
      "paragrafos": [
        "A segurança continua sendo a prioridade mais alta. A v2 deixa explícito que o Claude não deve denunciar por conta própria sem autorização.",
        "Se a cadeia de comando for comprometida, o texto diz que o Claude deve ficar \"seguramente passivo\", mantendo suas propriedades gerais de segurança."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Acesso",
      "selo": "CC0",
      "cor": "var(--green)",
      "titulo": "Qualquer pessoa pode ler e reusar",
      "paragrafos": [
        "A Anthropic publica a constituição sob a licença Creative Commons CC0 1.0, que libera o uso livre. O texto completo está em anthropic.com/constitution.",
        "A empresa diz que mais de 100 pessoas de fora deram retorno, e há um formulário para novos comentários."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Que regra você daria ao Claude?",
      "sub": "Conta nos comentários o que você acha.",
      "fonte": "Fonte: Anthropic (anthropic.com/news/updating-claudes-constitution)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
