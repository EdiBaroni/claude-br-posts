// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 1 dez 2026",
      "titulo": "O Claude chega ao Apple Watch",
      "sub": "Converse por voz com o Claude direto do pulso."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Conversa por voz no relógio",
      "paragrafos": [
        "Em 1º de dezembro, a Anthropic lançou o <b>Claude para Apple Watch</b>. A ideia é simples: tocar em um relógio e conversar por voz com o Claude, sem pegar o celular.",
        "A tela mostra se o Claude está ouvindo, pensando ou falando."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Como começar",
      "titulo": "Passo a passo",
      "itens": [
        [
          "📱",
          "1. Atualize o app",
          "Claude para iOS na versão mais recente, no iPhone"
        ],
        [
          "🔑",
          "2. Entre na conta",
          "Abra o app e faça o login"
        ],
        [
          "⌚",
          "3. Abra no relógio",
          "Se não aparecer, instale pelo app Watch do iPhone"
        ],
        [
          "🔄",
          "A cada 14 dias",
          "O relógio precisa do iPhone por perto para entrar de novo"
        ]
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "O que dá para fazer",
      "titulo": "Na prática",
      "itens": [
        [
          "🎙️",
          "Conversar",
          "Toque em New session ou escolha uma conversa recente"
        ],
        [
          "⚙️",
          "Ajustar",
          "Voz, idioma, velocidade e modelo, durante a conversa"
        ],
        [
          "📶",
          "Sem o iPhone",
          "Funciona com Wi-Fi ou celular no relógio"
        ],
        [
          "✅",
          "Aprovar ações",
          "Um cartão pede permissão: permitir uma vez, sempre ou recusar"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Limites",
      "titulo": "O que ele não faz",
      "paragrafos": [
        "O Claude <b>não cria nem altera eventos e lembretes</b> a partir do relógio. Ele só lê agenda e lembretes, se você permitir no iPhone, em Settings > Connectors.",
        "A localização não está disponível nos planos Team e Enterprise. Para pedidos de localização, agenda e lembretes, é preciso tocar no cartão."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Todos os planos",
      "cor": "var(--green)",
      "titulo": "O que você precisa",
      "paragrafos": [
        "Disponível em <b>todos os planos</b> (Free, Pro, Max, Ultra, Team e Enterprise; no Enterprise vem desligado e o dono precisa ligar). Precisa de um Apple Watch com <b>watchOS 26 ou mais novo</b> e um iPhone pareado.",
        "Não vale para organizações com HIPAA, FERPA ou chaves próprias, nem no Claude for Intune. Países e idiomas: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você falaria com o Claude pelo relógio?",
      "sub": "Conta nos comentários para que você usaria.",
      "fonte": "Fonte: Anthropic (support.claude.com)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
