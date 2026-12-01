# Arandu v3.1.2 · "Nó"

**Redesign completo do Arandu — Sistema do Dojo.** Mesmo produto, mesma operação
de dojo de jiu-jitsu, mas com uma camada de decisão que antes não existia:
retenção por coorte, risco de evasão explicado, ponto de equilíbrio, projeção
estatística e diagnóstico em texto claro.

Arquivo principal: **`release/v3.0.1/index.html`** (autocontido, abre direto no navegador).
Fonte: `app/src/` → gerado por `app/build.py` → empacotado por `tools/make_release.py`.

---

## 1. O que mudou em relação à v2.90.19p

| Dimensão | v2.90.19p | 3.0 "Tatame" |
| :--- | :--- | :--- |
| **Navegação** | topbar com links em caixa alta + menu suspenso no celular | sidebar com dois grupos (Operação / Gestão) no desktop e **botão de menu no canto superior direito** (submenu flutuante) no celular |
| **Linguagem visual** | fundo com 3 gradientes radiais, textura, "neon", kanji decorativo, enso animado | papel quente + tinta, textura sutil de tramado de kimono, um acento selecionável (4 paletas), hierarquia tipográfica serif editorial |
| **Relatórios** | 1 gráfico de linha + KPIs soltos dentro da aba Financeiro | módulo próprio com **5 abas**: Visão geral, Retenção, Frequência, Financeiro, Alunos |
| **Dados** | somatórios do mês corrente | motor estatístico: coortes mensais, retenção M0–M12, churn, LTV, ARPU, runway, break-even, projeção por regressão linear, risco de evasão ponderado |
| **Mobile** | tabelas de 8 colunas com rolagem horizontal | tabelas viram **cartões estruturados** abaixo de 760px; filtros em chips; paginação leve (30 por vez) |
| **Ação** | botão "Salvar" em formulários e chamada | **marcar presença salva na hora** (com Desfazer), paleta de comandos ⌘K, tudo com feedback imediato |
| **Acessibilidade** | contraste parcial, sem landmark `<main>` no HTML publicado | `<main>` + `<h1>` estáveis, contraste ≥ 4.5:1 em texto normal nos dois temas, foco visível, `prefers-reduced-motion`, `dialog` nativo |

---

## 2. As 8 decisões de produto que sustentam o redesign

1. **"Hoje" responde a uma pergunta, não a seis.** O topo agora diz o que está
   acontecendo (turmas, presenças, pendências) e o que fazer em seguida. Os KPIs
   têm *sparkline* e delta contra o mês anterior — números com contexto.
2. **"A leitura do mês"**: 3 frases geradas a partir dos dados reais
   (receita × mês anterior, resultado, inadimplência, risco, churn, ocupação).
   Cada frase traz o botão da ação correspondente. É o fim do dashboard mudo.
3. **Chamada em um toque.** Cada toque em um nome salva na hora, otimista, com
   Desfazer. O professor está com o celular na mão, no tatame, entre uma
   demonstração e outra — não pode haver "confirmar".
4. **Risco de evasão explicado, não apenas pontuado.** O score vem com motivos
   legíveis ("26 dias sem aparecer", "frequência de 16%", "2 mensalidades em
   aberto") e o valor da receita em jogo. Recém-matriculado nunca aparece como
   risco alto — ele ainda não teve chance.
5. **Retenção por coorte é a métrica central do dojo**, não o faturamento. A
   matriz M0→M12 mostra se o problema é atrair ou reter.
6. **Ponto de equilíbrio em linguagem de dono de academia**: "você empata com
   39 alunos pagantes; hoje são 42 — folga de 3". Uma decisão, não um gráfico.
7. **Projeção honesta.** Regressão linear sobre 6 meses, com o método declarado
   na tela e o aviso de que é tendência estatística, não promessa contábil.
   Barras projetadas ficam visualmente distintas (tracejadas, translúcidas).
8. **Zero dado inventado na interface.** Cada número exibido sai de um registro
   existente no banco (`db`). Se não há base, aparece estado vazio explicativo —
   nunca um traço mudo ou um número mágico.

---

## 3. Sistema de design

### Paleta (tema claro — "papel")
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--canvas` | `#efece4` | fundo da aplicação (papel quente) |
| `--surface` | `#fbfaf6` | cartões, campos, modal |
| `--surface-2` | `#f4f1e9` | sidebar, cabeçalho de tabela |
| `--ink` | `#171a1e` | texto principal (16.7:1) |
| `--ink-3` | `#5f666f` | texto secundário (5.6:1) |
| `--accent` | `#c2412b` | vermelhão de selo — 1 ação por tela |
| `--pos` / `--neg` | `#1c6b4b` / `#b3352c` | semântica de dinheiro |

Tema escuro ("tinta"): `#0b0c0e` de fundo com superfícies elevadas por
luminância (`#131519`, `#191c21`) — nunca preto chapado.

Contraste verificado (WCAG 2.2 AA, texto normal ≥ 4.5:1 e texto grande ≥ 3:1):

| Par | Claro | Escuro |
| :--- | ---: | ---: |
| texto principal / cartão | 16.71 | 15.72 |
| texto secundário / cartão | 5.56 | 7.89 |
| acento / cartão | 4.92 | 5.43 |
| negativo / cartão | 5.81 | 6.68 |
| positivo / cartão | 6.18 | 8.91 |

### Paletas de acento (4 opções, escolhidas em Ajustes → Aparência)
O acento nasce de uma semente RGB (`--seed`) e é derivado por `color-mix()` em
`--accent`, `--accent-soft`, `--accent-ink` e no halo de fundo. Trocar de paleta
recolore o app inteiro sem tocar em nenhum componente.

| Paleta | Semente | Ink | Leitura |
| :--- | :--- | :--- | :--- |
| `vermelho` (padrão) | `194, 65, 43` | `156, 50, 32` | vermelhão de selo, quente |
| `azul` | `33, 84, 148` | `24, 66, 120` | faixa azul, leitura fria |
| `verde` | `28, 104, 76` | `20, 82, 59` | faixa verde, sobriedade |
| `roxo` | `104, 60, 158` | `82, 44, 132` | faixa roxa, contraste |

A escolha fica em `localStorage` (`arandu.palette`), junto do tema (`arandu.theme`).

### Textura
`body::before` desenha a **trama do tecido de kimono na diagonal** em três camadas:
fio a 45° (1px a cada 3px), fio a −45° na diagonal oposta e a irregularidade da
fibra em ruído SVG (`feTurbulence` fractal, 240px com `stitchTiles`, sem padrão
repetitivo visível). A intensidade é um token (`--texture-opacity`: 0,22 no papel,
0,176 no escuro) com fios em `--weave`/`--weave-2`, e pode ser reduzida em
**Ajustes → Aparência → Textura de fundo** (Suave / Sutil / Sem textura), escolha
salva em `localStorage` (`arandu.texture`). `body::after` soma dois halos radiais
do acento nos cantos. Ambos são `position: fixed` com `pointer-events: none` e ficam
atrás de `#app` (`z-index: 1`), então não interferem em leitura, foco ou toque.

### Ondas nas barras
A textura é a **arte enviada** (`uploads/image-18.png`), não um desenho genérico:
`tools/texture.py` recorta a faixa das ondas, converte a linha clara em máscara
(alfa) e gera um tile **sem emenda por espelhamento** (A|A′ na horizontal, depois
na vertical) — 384×392, webp com alfa, ~60 KB de base64 em `src/13-texture-data.js`.
O CSS pinta a máscara com `--wave-line` (`mask-composite: intersect` com a máscara
de degradê), então a mesma arte funciona no papel e no escuro. A camada entra como `::after` na **sidebar**
(desktop) e na **topbar** (celular), atrás do conteúdo (`isolation: isolate`,
`z-index: -1`), com máscara que apaga a onda nas bordas e opacidade derivada do
token `--wave-depth` (0,12 no papel, 0,10 no escuro) multiplicada pela mesma
`--texture-opacity` do fundo — ou seja, **Suave / Sutil / Sem textura** em
Ajustes → Aparência regem as três camadas juntas. Como a linha é uma imagem em
data-URI (outro documento, que não lê variável CSS), a cor de `--wave-line` é
resolvida em JS e a camada é refeita quando o tema muda.

### Acentos (nome fantasia)
`Brasa` (vermelho), `Maré` (azul), `Mata` (verde), `Noite` (roxo), `Ouro`
(amarelo) e `Sereia` (ciano). A seção de Ajustes mostra só o círculo da cor com o
nome embaixo; o nome da cor real fica no `aria-label`/`title` de cada opção.

### Alunos no celular
Os filtros vivem atrás do botão **Filtros** (com contador), e cada aluno vira um
cartão enxuto: nome, faixa (ícone), idade, localidade e turma. Mensalidade,
frequência, risco, plano e último treino ficam só no desktop.

### Gráficos (eixos)
Os gráficos são SVG gerados em `src/12-charts.js`. Como o SVG usa
`preserveAspectRatio="none"` para ocupar a largura toda, o texto dos eixos **não
pode** ficar solto no viewBox (seria esticado). Os rótulos usam `--ink-2` em
11px mono tabular, e os gráficos de contagem passam por `countAxis()`, que escolhe
máximo e passo **inteiros** (5/10/15/20) em vez de valores quebrados.

### Registrar visita
Duas etapas: **quem veio** (aluno inativo do cadastro ou pessoa nova) → **dados da
visita**. Quando é aluno do cadastro, nome, telefone, turma e origem vêm
preenchidos e a visita é gravada com `studentId`, então entra no histórico dele.

### Tipografia
- **Display/editorial:** `ui-serif` (Iowan Old Style, Palatino, Georgia) — títulos, KPIs e números grandes.
- **Interface:** `system-ui` — corpo, botões, tabelas.
- **Dados:** `ui-monospace` com `font-variant-numeric: tabular-nums` — todo valor monetário, percentual e data em coluna.

### Geometria e ritmo
- Escala de espaço 4→64px em tokens (`--s-1` … `--s-8`).
- Raios: 8 / 11 / 15 / 20px. Sombra só para empilhar (`--shadow-1..3`), nunca decorativa.
- Grades com `repeat(auto-fit, minmax(min(100%, X), 1fr))`; nenhuma media query
  usada para "consertar" estouro horizontal.

---

## 4. O motor de dados (`Stats`)

Tudo é derivado de `db` — trocar a fonte não muda a inteligência.

```
Stats.monthly(n, mês)         série de 12 meses (receita, despesa, presenças, ativos, novos, churn)
Stats.cohortRetention(12)     matriz de coortes por mês de matrícula (M0..M12)
Stats.retentionOf(mês)        % da base ativa que permaneceu
Stats.churnOf(mês)            saídas / base do mês anterior
Stats.ltvEstimate()           churn médio 6m → vida útil média e LTV = ARPU / churn
Stats.delinquencyOf(mês)      cobrado, em aberto, % inadimplência, lista com dias de atraso
Stats.freqOf(mês)             ocupação por turma (presenças ÷ capacidade de aulas)
Stats.weekdayProfile(3)       perfil por dia da semana (90 dias)
Stats.studentFreq(aluno, 2)   aulas possíveis × presenças × taxa
Stats.riskOf(aluno)           score 0–100 + motivos + nível (alto/médio/baixo)
Stats.forecast('rev', 3)      regressão linear (mínimos quadrados) sobre 6 meses
Stats.insightsOf(mês)         frases de diagnóstico acionáveis
```

### Como o score de risco é calculado
| Sinal | Pontos |
| :--- | ---: |
| sem presença no período | +40 |
| > 30 dias sem aparecer | +42 |
| 19–30 dias sem aparecer | +22 |
| frequência < 20% / < 35% / < 50% | +32 / +22 / +12 |
| 2+ mensalidades em aberto | +18 |
| 1 mensalidade atrasada > 10 dias | +10 |
| menos de 45 dias de casa (se já tem sinal) | +10 |
| frequência ≥ 70% e presença recente | −35 |
| matrícula com menos de 21 dias | fixado em 8 (não é risco) |

Faixas: **alto ≥ 45**, **médio 25–44**, **baixo < 25**.

---

## 4.1 Telas que mudaram na 3.0.1

**Frequência — seletor da semana.** Faixa de sete botões (seg→dom) com o dia
selecionado em destaque, marcador verde nos dias com presença registrada, dias sem
aula esmaecidos e dias futuros bloqueados. Setas navegam de semana em semana; o
`input[type=date]` continua ali para saltos longos. Cada botão tem 44px+ de área de
toque e `aria-selected`.

**Chamada — faixa ao lado do nome.** Cada linha mostra a faixa do aluno centralizada
na vertical, entre a descrição e o botão de cobrança; a coluna tem largura fixa para
que faixas de 0 a 4 graus alinhem perfeitamente.

**Treinos — planejamento por posições.** O formulário de treino ganhou um seletor
com as 7 famílias do banco técnico (Em pé, Guardas, Passagem, Controles por cima,
Costas, Pernas, Finalizações — 68 posições). Escolher posições monta a sequência da
aula em chips removíveis, com contador; o treino salvo mostra as posições no card e
as famílias como etiquetas. A aba **Banco técnico** mostra quantas vezes cada
posição já entrou em planos.

**Financeiro → Lucros.** Balanço do mês em três linhas (receita recebida, despesas
confirmadas, lucro), a **divisão 50/50** entre os dois professores-sócios com o valor
por pessoa, e o bloco de conferência do cálculo (`lucro ÷ 2 × 2 = lucro`). Ao lado,
receita × despesa em 12 meses, resultado líquido e a composição da despesa.

**Ajustes → Aparência.** Tema claro/escuro e as quatro paletas, com prévia da cor,
descrição e persistência imediata.

---

## 5. Ocorrências e estados vazios (o que o app faz quando falta dado)
- **Dia sem turma:** card explicativo com o próximo dia de treino.
- **Gráfico sem dados:** `empty state` com instrução ("registre presenças ou pagamentos").
- **Aluno recém-matriculado:** coluna de frequência mostra o selo `novo`.
- **Sem coortes:** explica que são necessários 2 meses de matrículas.
- **Nível de risco:** mostra sempre o motivo em texto, nunca só a cor.
- **Erro de credencial Supabase:** salva a configuração, avisa que a conexão não
  foi confirmada e mantém o modo demonstração — não quebra a sessão.

---

## 6. Padrões técnicos usados
`<dialog>.showModal()` + `::backdrop` · atributo `popover` (menu do usuário) ·
CSS Grid/Subgrid, `container` não necessário aqui · `:has()` não obrigatório ·
`clamp()` em toda tipografia fluida · `100dvh` · `env(safe-area-inset-*)` ·
`color-mix()` para derivar tons · `<details>/<summary>` no banco técnico ·
`prefers-reduced-motion` · `aria-current`/`aria-pressed`/`role="tablist"` ·
`localStorage` apenas para tema e base de demonstração.

### A faixa (`beltSVG`)
Componente próprio, usado na lista de alunos, na ficha e na chamada. Desenho plano
no padrão de `uploads/image-12.png`, espelhado para a **ponteira ficar à esquerda**:
`viewBox 112×15` (proporção 7,47:1), corpo na cor da graduação e **ponteira escura
com 40% da barra** (na preta, um carvão mais claro que o corpo, para o bloco
aparecer). Dentro da ponteira, os graus são **fitas de largura fixa com vãos de
igual medida**, somando **da esquerda para a direita**; a fita começa sempre na
mesma margem, então a ponteira é que **se alarga com o número de graus** (1 grau =
1 fita · 4 graus = ponteira cheia · a preta vai até 6). **O grau é sempre branco**
(`--belt-grau`), em qualquer faixa — preta, azul, marrom, roxa; só o tecido muda de
cor. Contorno em `--belt-outline`, sem fio solto antes da ponteira e sem costura
tracejada.

### Barra do topo
No **desktop não existe barra superior**: a sidebar carrega marca, versão, busca e
tema, e o conteúdo começa direto no título da página. No **celular** a barra do
topo traz **Arandu + versão** à esquerda, busca, tema e o botão de menu à direita —
sem o botão de Chamada (a chamada se faz pela página Frequência ou pelo atalho do
contexto da página inicial).

### Navegação no celular
Sem barra inferior. A barra do topo tem um **botão de menu no canto superior
direito** (`#menuBtn`) que abre um submenu flutuante (`popover` nativo,
`.nav-pop`) com as 7 páginas, o badge do financeiro e o rodapé da base — em duas
colunas no celular, fechando ao navegar, ao tocar fora e com Esc. A partir de
901px o botão some: no desktop a navegação é a sidebar.

### Calendário de frequência
Ao fim da página **Frequência**, um card com a grade do mês (seg → dom): cada dia
de aula mostra o número de presenças e a intensidade da cor (`--cal-strong`,
`--cal-mid`, `--cal-soft`, `--cal-weak`), dias sem turma ficam vazados e futuros
ficam apagados. Tocar num dia carrega a chamada daquele dia; o dia aberto fica
com contorno. O cabeçalho resume presenças, dias de aula e média por dia.

Nenhuma dependência externa: **zero CDN, zero fonte externa, zero biblioteca de
gráfico**. Os gráficos são SVG gerados por ~200 linhas próprias, o que mantém o
arquivo com ~266 KB e funcionando offline.
