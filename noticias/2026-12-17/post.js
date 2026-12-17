// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 16 dez 2026",
      "titulo": "Claude no Outlook, Word e PowerPoint ganha novidades",
      "sub": "E-mails, revisão de contratos e slides mais rápidos dentro do Microsoft 365."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "O Claude dentro dos seus programas",
      "paragrafos": [
        "Em 16 de dezembro, a Anthropic anunciou novidades dos complementos do Claude para o <b>Microsoft 365</b>. Complemento é uma extensão que funciona dentro de um programa, como o Word.",
        "O Claude para Outlook chega agora ao lado dos complementos para Excel, PowerPoint e Word."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que há de novo",
      "titulo": "Por programa",
      "itens": [
        [
          "✉️",
          "Outlook",
          "Ajuda a pôr em dia e-mails não lidos e a redigir respostas"
        ],
        [
          "🧠",
          "Estilo",
          "Diga que o rascunho ficou formal ou longo demais; ele guarda para os próximos"
        ],
        [
          "📝",
          "Word",
          "Edições em markup da outra parte voltam como alterações rastreadas"
        ],
        [
          "📊",
          "PowerPoint",
          "Monta vários slides ao mesmo tempo"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Em detalhe",
      "titulo": "Revisão e slides",
      "paragrafos": [
        "No Word, as alterações aparecem listadas num só lugar, e você aceita ou rejeita cada uma. Uma barra lateral maior mostra as edições ao lado do chat.",
        "No PowerPoint, o Claude segue o visual do seu modelo, usa o primeiro slide como guia de estilo para o resto e escolhe um gráfico que combine com os dados."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Controles",
      "titulo": "Para equipes de segurança",
      "paragrafos": [
        "Segundo a Anthropic, administradores instalam os complementos pelo centro de administração do Microsoft 365. Nos planos Enterprise, dá para revisar sessões pela Compliance API e enviar a atividade a um coletor OpenTelemetry.",
        "Também é possível criptografar com chaves próprias e bloquear rótulos de sensibilidade do Microsoft Purview."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Planos pagos",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "O Claude para Outlook está disponível em <b>todos os planos pagos</b>. PowerPoint e Word valem para <b>Pro, Max, Team e Enterprise</b>, e usam sua conta e seus limites de uso. O PowerPoint funciona na web, no Windows e no Mac.",
        "Plano Free, licenças da Microsoft, países e idiomas: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Qual programa você mais quer ajuda?",
      "sub": "Outlook, Word ou PowerPoint? Conta nos comentários.",
      "fonte": "Fonte: Anthropic (claude.com/resources/articles)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
