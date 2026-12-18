// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Novidade",
      "rotulo": "Anthropic · 17 dez 2026",
      "titulo": "Falar em vez de digitar: ditado do Claude em qualquer app",
      "sub": "Atalho no computador, mais idiomas e tradução ao vivo no celular."
    },
    {
      "tipo": "texto",
      "rotulo": "O que é",
      "titulo": "Três novidades de voz",
      "paragrafos": [
        "Em 17 de dezembro, a Anthropic anunciou uma atualização das funções de voz do Claude: o <b>Quick write</b> (ditado em outros apps, em beta), mais idiomas para ditado e modo de voz e a <b>tradução ao vivo</b> (beta).",
        "Beta quer dizer que ainda está em fase de testes."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Quick write",
      "titulo": "Como ligar e usar",
      "itens": [
        [
          "⚙️",
          "Ligue",
          "Settings > Desktop app > Quick write > Dictate anywhere"
        ],
        [
          "🔐",
          "Permita",
          "No Mac, libere Acessibilidade e Microfone"
        ],
        [
          "🎙️",
          "Fale",
          "Segure Right Command (Mac) ou Right Ctrl (Windows e Linux)"
        ],
        [
          "✍️",
          "Pronto",
          "O texto aparece onde está o cursor"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Privacidade",
      "titulo": "O que a Anthropic diz sobre o áudio",
      "paragrafos": [
        "O Quick write só escuta enquanto você segura o atalho e não tira capturas de tela. O áudio <b>não é guardado</b>, mas pedidos e ditados ficam salvos como texto, sem uso no treino, salvo se forem sinalizados para revisão de segurança.",
        "Não funciona em terminais nem em campos de senha."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Idiomas",
      "titulo": "Português está na lista",
      "paragrafos": [
        "O ditado passou a aceitar <b>60 idiomas</b> (antes eram 23) e o modo de voz, <b>50</b> (antes, 15). O português aparece nas duas listas, escrito só como \"Portuguese\", sem variante brasileira.",
        "Os idiomas além do inglês ainda estão em beta."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Tradução ao vivo",
      "titulo": "Um celular, duas línguas",
      "paragrafos": [
        "No iPhone e no Android, duas pessoas dividem um celular e o Claude traduz em voz alta para as duas. Peça algo como: \"Me ajude a conversar com alguém que fala francês\".",
        "A Anthropic recomenda avisar a outra pessoa que o Claude está traduzindo e conferir o que for importante."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Disponibilidade",
      "selo": "Beta",
      "cor": "var(--green)",
      "titulo": "Quem pode usar",
      "paragrafos": [
        "Quick write, em beta, nos planos <b>Free, Pro, Max e Ultra</b>; ainda não no Team nem no Enterprise. A tradução ao vivo, em beta, está nos planos <b>Pro, Max e Ultra</b>. Ditado e modo de voz com mais idiomas valem para todos os planos.",
        "Países: a Anthropic não informou."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você ditaria seus textos?",
      "sub": "Conta nos comentários onde você mais usaria a voz.",
      "fonte": "Fonte: Anthropic (claude.com/resources/articles)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
