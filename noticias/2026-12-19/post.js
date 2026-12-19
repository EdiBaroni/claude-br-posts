// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Segurança",
      "rotulo": "Anthropic · 18 dez 2026",
      "titulo": "Claude vai bloquear pesquisa sobre treino de IA",
      "sub": "A partir do próximo modelo Opus, pedidos sobre pré-treino de modelos de linguagem serão barrados."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Novas salvaguardas em pesquisa de IA",
      "paragrafos": [
        "Em 18 de dezembro, Sam McCandlish, cofundador e responsável pela Política de Escalonamento Responsável da Anthropic, anunciou que o Claude vai bloquear pesquisa sobre <b>pré-treinamento</b>, a primeira etapa de construção de modelos de linguagem.",
        "O bloqueio começa com o próximo modelo Opus. A página não dá data."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que será barrado",
      "titulo": "Temas bloqueados",
      "itens": [
        [
          "📚",
          "Dados de pré-treino",
          "Os textos usados para treinar o modelo"
        ],
        [
          "✂️",
          "Tokenizadores",
          "O jeito de dividir o texto em pedaços"
        ],
        [
          "🏗️",
          "Arquiteturas",
          "O desenho interno dos modelos"
        ],
        [
          "📈",
          "Otimizadores e escala",
          "Em modelos de todos os tamanhos"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Na prática",
      "titulo": "O que acontece com o pedido",
      "paragrafos": [
        "Nos apps, o pedido bloqueado cai automaticamente num modelo anterior do Claude, e o bloqueio fica visível. Quem usa a API precisa optar por essa alternativa.",
        "Não são alvo: trabalho com modelos que não são de linguagem, como modelos financeiros, sistemas de recomendação e antifraude."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Treino",
      "titulo": "Mudanças já feitas nos modelos",
      "paragrafos": [
        "Desde o Fable 5.2, a Anthropic fez mudanças de treino em modelos públicos para limitar o quanto eles melhoram em pesquisa de modelos de linguagem, sem avançar muito além do Opus 5.5 nessa área.",
        "Segundo o texto, elas limitam o que o Claude sabe, não como ele age. A maior parte do trabalho de aprendizado por reforço e de kernels não deve ser bloqueada, por ora."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Por quê",
      "titulo": "Motivos e limites",
      "paragrafos": [
        "Segundo o texto, a Anthropic teme que ganhos de eficiência espalhem modelos perigosos além das salvaguardas, que o progresso passe do controle humano e que a China alcance os EUA.",
        "Os bloqueios valem para todos por padrão; os modelos internos da empresa não têm esses limites. Pode haver bloqueios por engano, e a página não diz como reportar."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Limitar a IA em pesquisa de IA faz sentido?",
      "sub": "Conta nos comentários o que você acha.",
      "fonte": "Fonte: Anthropic (anthropic.com/news)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
