// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 14 dez 2026",
      "titulo": "Peça ao Claude um widget para a tela do celular",
      "sub": "Em beta no iPhone, iPad e Android: descreva o que quer ver e ele monta."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Widgets feitos sob medida",
      "paragrafos": [
        "Widget é aquele quadradinho na tela inicial que mostra uma informação rápida. Em 14 de dezembro, a Anthropic anunciou que você pode pedir ao Claude um <b>widget pessoal</b>, descrevendo o que mostrar e como deve parecer.",
        "Dá para pedir ajustes depois, no chat. Por estar em beta, ele pode não acertar de primeira."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Como criar",
      "titulo": "Passo a passo",
      "itens": [
        [
          "📲",
          "1. Atualize o app",
          "Instale a versão mais recente do Claude"
        ],
        [
          "💬",
          "2. Peça no chat",
          "Descreva o widget que você quer"
        ],
        [
          "✅",
          "3. Autorize",
          "Se precisar de dados, o Claude costuma pedir permissão antes"
        ],
        [
          "➕",
          "4. Adicione",
          "No iPhone: segure a tela inicial, toque em Edit > Add Widget > Claude"
        ]
      ]
    },
    {
      "tipo": "pedido",
      "titulo": "Um pedido de exemplo",
      "pedido": "Faça um widget para a minha tela inicial com a minha próxima reunião, o que preciso saber para ela e um botão para entrar.",
      "sub": "Exemplo da Anthropic, traduzido. O seu widget pode ficar diferente."
    },
    {
      "tipo": "lista",
      "rotulo": "Ideias",
      "titulo": "O que a Anthropic mostra",
      "itens": [
        [
          "📅",
          "Preparo de reunião",
          "Próxima reunião, o que saber e um botão para entrar"
        ],
        [
          "⏳",
          "Contagem regressiva",
          "Dias que faltam e tarefas pendentes de um lançamento"
        ],
        [
          "🏓",
          "Placar de pickleball",
          "Vitórias e derrotas, num visual retrô"
        ],
        [
          "🛒",
          "Pedidos da loja",
          "Só no Android: lista rolável vinda de uma planilha"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Como funciona",
      "titulo": "Atualização, dados e limites",
      "paragrafos": [
        "O widget segue atualizando com o app fechado, em geral a cada 15 a 60 minutos. Sem abrir o app por sete dias, as atualizações pausam.",
        "Cada widget usa um app conectado ou sites aprovados; a maioria dos conectores de saúde e finanças não é aceita. Criar e atualizar contam no limite do plano, e ainda não dá para compartilhar widgets."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Pro, Max e Ultra",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "Em beta nos planos <b>Pro, Max e Ultra</b>, no app do Claude para iPhone e iPad com <b>iOS 26.4 ou mais novo</b> e no Android com <b>Android 12 ou mais novo</b>.",
        "Planos Free e Team, países e idiomas: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Que widget você pediria?",
      "sub": "Conta nos comentários o que você gostaria de ver na tela inicial.",
      "fonte": "Fonte: Anthropic (claude.com/resources/articles)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
