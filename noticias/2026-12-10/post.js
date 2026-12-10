// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 8 dez 2026",
      "titulo": "Claude Tag agora está disponível para todos no Slack",
      "sub": "Marque o Claude numa conversa do Slack e entregue a ele uma tarefa."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Um colega a mais no canal",
      "paragrafos": [
        "Em 8 de dezembro, a Anthropic anunciou que o <b>Claude Tag</b> saiu do beta e está disponível para todos os usuários do Slack nos planos Team e Enterprise.",
        "Você marca @Claude numa conversa para entregar um trabalho. Convidado para um canal, ele acompanha as conversas e participa como mais um membro do time."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que mudou",
      "titulo": "Novidades desde o beta",
      "itens": [
        [
          "🔌",
          "Conectores pessoais",
          "Membros podem usar os próprios nos seus pedidos"
        ],
        [
          "👥",
          "Conversas em grupo",
          "Dá para adicionar o Claude a mensagens diretas em grupo"
        ],
        [
          "🤝",
          "Slack Connect",
          "Admins podem ligar o Claude em canais compartilhados com outras empresas"
        ],
        [
          "🛠️",
          "Só no Enterprise",
          "Administração delegada e a API do Claude Tag, em beta"
        ]
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Na prática",
      "titulo": "Exemplos e números da Anthropic",
      "itens": [
        [
          "🐛",
          "Bug no GitHub",
          "Com o GitHub conectado, volta um rascunho de pull request"
        ],
        [
          "📊",
          "Dados no Snowflake",
          "Pergunta em linguagem simples vira consulta e gráfico"
        ],
        [
          "🚨",
          "Triagem de alertas",
          "Em geral, responde em menos de um minuto"
        ],
        [
          "📉",
          "Carvana",
          "Alertas de um canal caíram 56%"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Controles",
      "titulo": "Quem manda no acesso",
      "paragrafos": [
        "Segundo a Anthropic, o Claude começa sem acesso próprio a sistemas externos, e admins escolhem em quais canais cada conector vale. Até um Owner limitar, qualquer pessoa do workspace pode marcá-lo.",
        "Para ele não entrar em mensagens sem marcação, ajuste o canal para <b>Only when @-mentioned</b>."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Team e Enterprise",
      "cor": "var(--green)",
      "titulo": "Quem pode usar e quanto custa",
      "paragrafos": [
        "Nos planos <b>Team e Enterprise</b>. Não há cobrança por pessoa para adicionar o Claude ao Slack: o trabalho em canais é cobrado por uso, com limites de gasto.",
        "Não vale para retenção zero, chaves próprias nem HIPAA, e não oferece residência de dados. Planos individuais e idiomas: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você marcaria o Claude no seu time?",
      "sub": "Conta nos comentários que tarefa você daria a ele primeiro.",
      "fonte": "Fonte: Anthropic (claude.com/resources/articles)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
