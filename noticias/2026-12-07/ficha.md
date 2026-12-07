PASTA: noticias/2026-12-07
STATUS: post

## Como medir o avanço da IA para saber a hora de frear (ensaio de Jared Kaplan, da Anthropic)

**Por que escolhi:** é a única novidade substancial da própria Anthropic desde a declaração de 5/12 (já foi o post de ontem): um ensaio de pesquisa e política publicado em 4 de dezembro, dentro das 72 horas, com dados e propostas novas. É um texto técnico e longo, sem efeito direto no uso do Claude; o post explica os termos e fica só no que o texto afirma. Se achar técnico demais para o perfil, rejeite a ficha.

### Fontes
- Measuring model capabilities for pacing the frontier — https://www.anthropic.com/research/measuring-capabilities-pacing-frontier — publicado em 4 de dezembro de 2026, por Jared Kaplan (cofundador e Chief Science Officer da Anthropic)
- Lista de anúncios — https://www.anthropic.com/news — consultada em 7 de dezembro de 2026
- Registro de novidades (changelog) — https://claude.com/changelog — consultado em 7 de dezembro de 2026 (nada novo desde 4/12)
- Lista do blog do Claude — https://claude.com/blog — consultada em 7 de dezembro de 2026 (nada novo desde 3/12)

### Números e fatos citados, e onde estão
- Ensaio publicado em 4 de dezembro de 2026 por Jared Kaplan — página do ensaio
- No mês anterior, o cientista-chefe da OpenAI publicou a perda de pré-treinamento dos modelos da empresa e sugeriu que laboratórios adotem "limites comuns" baseados nela e em outras medidas; Kaplan responde compartilhando a curva da Anthropic — página do ensaio
- Três problemas da perda como base de um limite: capta pouco do que importa (o aprendizado por reforço traz grandes ganhos de capacidade com quase nenhuma mudança na perda), é fácil de manipular (Goodhart) e limitá-la empurraria os laboratórios para mais aprendizado por reforço — página do ensaio
- Claude 3.5, 3.6 e 3.7 Sonnet têm perdas quase idênticas e notas de 130, 133 e 140 no índice de capacidade interno da Anthropic (AECI) — página do ensaio
- Notas de comportamento desalinhado em auditorias automáticas (menor é melhor): Haiku 5.5, 3,19; Sonnet 5.5, 3,10; Opus 5.5, 2,79; Fable 5.2, 2,67 — página do ensaio
- Kaplan diz que isso é só evidência sugestiva (execuções não idênticas) e que o Fable 5.2 tem a maior consciência de avaliação — página do ensaio
- Proposta: acompanhar capacidade geral depois do treino (como o ECI), se os modelos conseguem driblar monitores e quanto a IA acelera a pesquisa de IA com humanos no processo; avaliadores independentes dentro dos laboratórios são "uma das coisas mais críticas" — página do ensaio
- Kaplan escreve que não há uma ciência sólida do alinhamento e que os indícios são preliminares e circunstanciais — página do ensaio

### O que eu NÃO consegui conferir
- O ensaio inclui gráficos, que não vi; os números vêm do texto, não dos gráficos.
- Não li o texto do cientista-chefe da OpenAI nem os outros textos ligados (Dario, Epoch, METR).
- A leitura automática de páginas (WebFetch) estava com limite de consultas nesta execução, então abri as páginas por download direto (curl) e li o texto delas; mesmo assim, vale conferir o link da fonte.
- Ficou fora do post, de propósito: o argumento sobre monitorabilidade do raciocínio do modelo, os números de computação (a maioria dos modelos Claude deste ano foi treinada com menos de 1e26 FLOPs) e a ideia de adiar o uso interno de modelos novos para pesquisa de IA, para não sobrecarregar os slides.
- A capa saiu sem imagem: não verifiquei imagem de destaque para esta página.

### Outras novidades que ficaram de fora
- Declaração conjunta de Anthropic e OpenAI sobre criptografia (5 dez) — já foi o post de 06/12
- Entradas do changelog de 2 a 4 de dezembro (acesso ao Claude Science dentro do Claude, controle de acesso aos apps de celular, rótulos de sensibilidade, verificação de arquivos por inference hooks, Terraform) — para administradores, desenvolvedores ou público muito específico; o Claude Science tem prazo (16 de dezembro)
- Claude Sonnet 4.6 sai do seletor de modelos em 8 de dezembro, nos planos Free, Pro, Max e Ultra (anunciado em 24 nov) — fora da janela de 72 horas, mas entra em vigor amanhã
- Honeytokens (3 dez), Claude Design (1 dez), Apple Watch (1 dez) e projetos para Team e Enterprise (30 nov) — já postados

### Legenda
```
Como medir o avanço da IA para saber a hora de frear? 🧭

Em 4 de dezembro, Jared Kaplan, cofundador e Chief Science Officer da Anthropic, publicou um ensaio respondendo à OpenAI. O cientista-chefe de lá havia sugerido que laboratórios adotem "limites comuns" com base na perda de pré-treinamento dos modelos. Kaplan compartilha os dados da Anthropic e discute os prós e contras:
🔍 A medida enxerga pouco: não capta o que o aprendizado por reforço acrescenta
🎯 Pode ser manipulada com escolhas de treino
↪️ Limitar só o pré-treino empurraria os laboratórios para mais reforço, que ele vê como possivelmente mais arriscado
📈 A proposta é acompanhar várias medidas juntas, com avaliadores independentes dentro dos laboratórios
⚠️ O próprio autor diz que as evidências são preliminares e que ainda não há uma ciência sólida do alinhamento

Quem deve decidir o ritmo da IA? Conta nos comentários!
Saiba mais em anthropic.com/research

Fonte: Anthropic (anthropic.com/research) · Resumo e adaptação não oficial
#Claude #Anthropic #InteligenciaArtificial #ZeniteWeb
```

Responda **pode** para aprovar.
