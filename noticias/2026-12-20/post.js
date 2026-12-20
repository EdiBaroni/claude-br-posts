// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 18 dez 2026",
      "titulo": "Claude navegando por você ganha logins salvos e códigos",
      "sub": "Três novidades para tarefas em que o Claude usa o navegador."
    },
    {
      "tipo": "texto",
      "rotulo": "O contexto",
      "titulo": "Quando o site pede login",
      "paragrafos": [
        "Em tarefas em que o Claude navega por você, os sites pedem senha, PIN ou código de verificação. Em 18 de dezembro, a Anthropic anunciou três novidades para esses momentos.",
        "Algumas estão em <b>beta</b>, isto é, ainda em fase de testes."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Logins salvos",
      "titulo": "Entre uma vez, reuse depois",
      "itens": [
        [
          "💾",
          "Salve uma vez",
          "Escolha Save for next time ao entrar em um site"
        ],
        [
          "🙈",
          "Senha escondida",
          "Os campos de senha ficam ocultos para o Claude"
        ],
        [
          "☁️",
          "Navegador na nuvem",
          "No Claude e no Claude Duet, em beta"
        ],
        [
          "📱",
          "Onde",
          "Web, Mac e iOS"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Cuidado",
      "titulo": "Entenda o \"Always allow\"",
      "paragrafos": [
        "Por padrão, a senha salva fica protegida pela sua passkey e você aprova cada login. Em \"Always allow\", o Claude entra sem perguntar na maioria dos casos, e a Anthropic guarda a chave e pode abrir a senha.",
        "Alguns logins não podem ser salvos, como muitos de bancos e de provedores de login único."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "As outras duas",
      "titulo": "PINs, chaves e códigos",
      "itens": [
        [
          "🔢",
          "Formulário seguro",
          "PINs e chaves de API vão num formulário, não no chat"
        ],
        [
          "📧",
          "Códigos de verificação",
          "O Claude acha o código num app conectado e preenche com seu OK"
        ],
        [
          "👀",
          "Você decide",
          "Ele mostra os códigos achados, e você pode digitar o seu"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Pro, Max e Ultra",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "<b>Logins salvos:</b> liberação gradual em Pro, Max e Ultra, nos EUA. <b>Formulário seguro:</b> Pro, Max e Ultra e planos Team e Enterprise elegíveis. <b>Códigos:</b> Team, Pro, Max e Ultra; o Enterprise liga em 19 de janeiro de 2027.",
        "Logins salvos fora dos EUA: a Anthropic não informou. O navegador na nuvem não está nos planos Team e Enterprise."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você deixaria o Claude entrar nos seus sites?",
      "sub": "Conta nos comentários o que você acha da ideia.",
      "fonte": "Fonte: Anthropic (claude.com/changelog)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
