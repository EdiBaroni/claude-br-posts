// Gerado por robo/scripts/gerar-carrossel.mjs a partir do post.json. Não edite à mão.
const D = {
  "bg": "#faf9f5",
  "slides": [
    {
      "tipo": "capa",
      "selo": "Atualização",
      "rotulo": "Anthropic · 8 dez 2026",
      "titulo": "Nova regra de uso e proteção contra quebra de criptografia",
      "sub": "A Anthropic atualizou a Política de Uso e as proteções cibernéticas do Claude."
    },
    {
      "tipo": "texto",
      "rotulo": "O que mudou",
      "titulo": "O que passa a ser proibido",
      "paragrafos": [
        "Em 8 de dezembro, a Anthropic anunciou que a Política de Uso passa a proibir usar o Claude para criar métodos novos ou melhores de <b>quebrar criptografia</b> muito usada, ou resolver a matemática de que a segurança dela depende.",
        "Criptografia é a matemática que protege senhas, pagamentos e mensagens."
      ]
    },
    {
      "tipo": "lista",
      "rotulo": "Na prática",
      "titulo": "As novas proteções",
      "itens": [
        [
          "🛡️",
          "Em quais modelos",
          "Claude Opus 5.5, Fable 5.2 e Mythos 5.2"
        ],
        [
          "🌐",
          "Para quem",
          "Todos os clientes, inclusive os do Programa de Verificação Cibernética"
        ],
        [
          "📉",
          "Quantos casos",
          "A Anthropic espera afetar menos de 0,006% das sessões no Opus"
        ],
        [
          "🏷️",
          "Aviso",
          "Pedidos afetados vão aparecer em breve numa categoria chamada cryptanalysis"
        ]
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "O que continua permitido",
      "titulo": "Não é para barrar o uso comum",
      "paragrafos": [
        "A Anthropic diz que a regra não quer restringir adicionar criptografia a um app, desenvolver algoritmos quânticos que não sejam de criptografia nem achar bugs em código de criptografia.",
        "Corrigir falhas como cifras antigas ou sementes aleatórias fracas e atualizar o código às boas práticas também deve seguir possível."
      ]
    },
    {
      "tipo": "texto",
      "rotulo": "Atenção",
      "titulo": "Pode haver bloqueios por engano",
      "paragrafos": [
        "A Anthropic reconhece que as proteções podem bloquear trabalho permitido, como o desenho de criptografia nova e pesquisas de matemática que se sobrepõem, como teoria dos números.",
        "Para avisar um erro, use o comando <b>/feedback</b> no Claude Code."
      ]
    },
    {
      "tipo": "final",
      "titulo": "Você concorda com essa regra?",
      "sub": "Conta nos comentários o que você acha.",
      "fonte": "Fonte: Anthropic (claude.com/changelog)"
    }
  ]
};
const POST = { bg: D.bg, rodape: "@claude.anthropic.br", slides: D.slides.map(K.nx) };
