// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 30 nov 2026",
      "titulo": "Projetos do Claude ganham novo formato",
      "sub": "Em beta nos planos Team e Enterprise: uma conversa que coordena todo o trabalho."
    },
    {
      "tipo": "texto",
      "rotulo": "O que muda",
      "titulo": "De pasta de conversas a coordenador",
      "paragrafos": [
        "Os projetos antigos eram pastas que reuniam suas conversas com arquivos e instruções, e você abria cada conversa sozinho.",
        "No novo formato, você descreve o trabalho numa conversa principal, o <b>coordenador</b>. O Claude cria <b>threads</b> (conversas menores), cuida delas em paralelo e mostra num só lugar o que terminou e o que precisa de você."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Como funciona",
      "titulo": "As peças do projeto",
      "itens": [
        [
          "🧭",
          "Coordenador",
          "A conversa principal, onde você descreve o trabalho"
        ],
        [
          "🧵",
          "Threads",
          "Cada tarefa vira uma thread, rodando em paralelo"
        ],
        [
          "📋",
          "Instruções do projeto",
          "Cada thread nova começa com essa vantagem"
        ],
        [
          "🧠",
          "Memória do projeto",
          "Só nas threads em nuvem"
        ]
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Exemplos",
      "titulo": "Do que a Anthropic cita",
      "itens": [
        [
          "🚀",
          "Lançamento",
          "Página, FAQ e e-mail, cada um em sua thread"
        ],
        [
          "🎫",
          "Chamados",
          "Enviar uma planilha e pedir os 10 erros mais comuns"
        ],
        [
          "🔧",
          "Várias bases de código",
          "Uma thread e um pull request por repositório"
        ],
        [
          "📦",
          "Migração",
          "Trocar uma biblioteca antiga, com bugs na mesma conversa"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Como começar",
      "titulo": "Passo a passo",
      "paragrafos": [
        "O <b>Owner</b> da organização liga os projetos em Organization settings > Projects. Depois, abra Projects na barra lateral (web, computador ou celular), escolha <b>New project</b> e descreva o trabalho.",
        "Os projetos antigos viram <b>projetos clássicos</b> e continuam funcionando. Atualizar é opcional e só quem criou o projeto pode fazer isso."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Team e Enterprise",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "Em beta nos planos <b>Team e Enterprise</b>. No Team elegível, começa a ligar sozinho em <b>9 de dezembro</b>, a menos que um Owner escolha <i>Keep disabled</i>. No Enterprise, fica desligado até um Owner ligar.",
        "Um projeto gasta o limite do plano mais rápido que uma conversa só, e os preços não mudam. Países e planos individuais: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você usaria um coordenador de trabalho?",
      "sub": "Conta nos comentários que projeto você colocaria nele.",
      "fonte": "Fonte: Anthropic (claude.com/resources/articles)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
