// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Pesquisa",
      "rotulo": "Anthropic · 4 dez 2026",
      "titulo": "Como medir o avanço da IA para saber a hora de frear",
      "sub": "Jared Kaplan compartilha dados da Anthropic e propõe várias medidas, não só uma."
    },
    {
      "tipo": "texto",
      "rotulo": "O contexto",
      "titulo": "Uma resposta à OpenAI",
      "paragrafos": [
        "No mês passado, o cientista-chefe da OpenAI publicou a \"perda de pré-treinamento\" dos modelos da empresa e sugeriu que laboratórios adotem <b>limites comuns</b> para o ritmo do avanço.",
        "Em 4 de dezembro, Jared Kaplan, da Anthropic, respondeu publicando os dados da Anthropic e discutindo os prós e contras."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Os três problemas",
      "titulo": "Por que só essa medida não basta",
      "itens": [
        [
          "🔍",
          "Enxerga pouco",
          "Não capta o ganho vindo do aprendizado por reforço, a etapa final de treino"
        ],
        [
          "🎯",
          "Dá para manipular",
          "Escolhas de treino podem piorar o número sem enfraquecer o modelo"
        ],
        [
          "↪️",
          "Muda o caminho",
          "Limitar só o pré-treino empurraria os laboratórios para mais reforço"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Um exemplo",
      "titulo": "Mesma perda, capacidades diferentes",
      "paragrafos": [
        "Segundo Kaplan, os modelos Claude 3.5, 3.6 e 3.7 Sonnet têm perdas quase iguais, mas notas diferentes num índice interno de capacidade da Anthropic: <b>130, 133 e 140</b>.",
        "Para ele, é um sinal de que a perda sozinha não define o que um modelo consegue fazer."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "A hipótese",
      "titulo": "Pré-treinar mais pode ser mais seguro",
      "paragrafos": [
        "Em avaliações automáticas, a nota de comportamento desalinhado (menor é melhor) foi 3,19 no Haiku 5.5, 3,10 no Sonnet 5.5, 2,79 no Opus 5.5 e <b>2,67 no Fable 5.2</b>.",
        "Kaplan diz que é uma evidência apenas sugestiva: as execuções não foram idênticas e o Fable 5.2 tem a maior consciência de ser avaliado."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "A proposta",
      "titulo": "Acompanhar várias medidas juntas",
      "itens": [
        [
          "📈",
          "Capacidade geral",
          "Depois do treino, com algo como o índice ECI"
        ],
        [
          "🕵️",
          "Fuga de monitores",
          "Se o modelo consegue driblar quem o monitora"
        ],
        [
          "🤖",
          "IA acelerando IA",
          "Quanto a IA acelera a pesquisa de IA e o papel humano"
        ],
        [
          "🔎",
          "Avaliadores",
          "Independentes, dentro dos laboratórios"
        ]
      ]
    },
    {
      "tipo": "final",
      "titulo": "Quem deve decidir o ritmo da IA?",
      "sub": "Kaplan admite que ainda não há uma ciência sólida do alinhamento. Conta nos comentários o que você acha.",
      "fonte": "Fonte: Anthropic (anthropic.com/research)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
