<div align="center">

# ⛩ Arandu · Sistema do Dojo

**Gestão completa de um dojo de jiu-jitsu em um único arquivo HTML.**
Chamada, mensalidades, treinos, calendário e relatórios — com a base compartilhada
entre os três professores, ao vivo.

`v3.3.56` · zero dependências · base no Supabase · abre offline

</div>

---

## O que é

O Arandu é o sistema de operação do **Dojo Arandu**: um app que o professor abre no
celular, no tatame, entre uma demonstração e outra. Não tem instalação, não tem
servidor de aplicação, não tem build na máquina de quem usa — é **um `index.html`**
que abre no navegador e, se quiser, instala como app na tela inicial.

Os dados ficam no **Supabase** (Postgres + Auth). Os três professores entram com a
própria conta e veem a mesma base: quando um marca presença, o outro vê o nome mudar
de estado **sem recarregar a página**.

| | |
| :--- | :--- |
| **Versão** | 3.3.56 |
| **App** | `index.html` — 652 KB, tudo embutido (CSS, JS, SVG, ícones) · **sem base de dados dentro** |
| **Dependências externas** | **zero** — sem CDN, sem fonte externa, sem biblioteca de gráfico |
| **Usuários** | exatamente três: Nicholas, Anderson e Steven |
| **Base** | Supabase · projeto `dojoarandu` · Postgres + RLS fechado |
| **Offline** | o app abre e a tela que já estava carregada continua funcionando; as mudanças entram numa fila e sobem quando o sinal volta |
| **Privacidade** | o arquivo publicado não leva nome, telefone nem responsável de aluno — a base só existe no servidor |

---

## Como usar

O app roda no navegador, sem instalação e sem build: abre na tela de entrada,
pede a senha de um dos três professores e já está na base compartilhada do dojo.
No celular pode ser adicionado à tela inicial como app (PWA), com ícone e
funcionamento offline.

O `index.html` publicado **não carrega dado de aluno nenhum**: sem a senha, o que
existe é a tela de entrada. É por isso que o arquivo é pequeno — e é o que evita
que a lista do dojo vá junto com o app para quem baixar o ZIP.

---

## As sete páginas

| Página | Para quê |
| :--- | :--- |
| **Hoje** | o dia em uma tela: turmas do dia, quem confirmou, pendências, o que fazer agora |
| **Alunos** | a base inteira — aluno, professor e parceiro, com faixa, idade, turma, mensalidade, frequência e risco de evasão explicado; o cartão de turmas (Total, Adulto, Kids) filtra a lista ao toque |
| **Frequência** | a chamada em um toque (salva na hora, com Desfazer) e o calendário do mês com as barras de cada turma |
| **Treinos** | planejamento da aula por posições do banco técnico (7 famílias, 68 posições) — em testes, visível só para o Steven |
| **Financeiro** | mensalidades, despesas, inadimplência e a divisão do resultado entre os professores-sócios |
| **Relatórios** | coortes de retenção, churn, LTV, ponto de equilíbrio, projeção e diagnóstico em texto |
| **Ajustes** | tema, acento, textura, ordem dos cartões e **Fonte de dados** (sincronia, backup) |

No celular a navegação é um menu flutuante no canto superior direito, em uma coluna,
com a página aberta destacada, o login e o estado da base no fim da lista.

---

## Acesso

O app abre na **porta de entrada**: três cartões — Nicholas, Anderson, Steven — e um
teclado de **PIN de 6 dígitos** na estética da página, que envia sozinho no sexto toque.
Não existe cadastro público, não existe "entrar como visitante" e **`admin` não existe**.
As contas vivem no Supabase Auth (e-mail interno `nome@dojoarandu.local`), nunca no
código nem neste repositório.

O nome de quem entrou aparece na saudação, no cartão *Fonte de dados* e no rodapé
do menu; o botão **Sair da conta** encerra a sessão e volta para a porta.

---

## Como os dados viajam

```
        celular do Anderson                    notebook do Nicholas
                │                                     │
        ┌───────┴────────┐                    ┌───────┴────────┐
        │  base local    │◄── realtime ──────►│  base local    │
        │  (localStorage)│      WebSocket     │  (localStorage)│
        └───────┬────────┘                    └───────┬────────┘
                └──────────►  Supabase  ◄─────────────┘
                        (Postgres + RLS + Auth)
```

- **Toda alteração sobe na hora.** Presença, mensalidade, aluno, visita, treino.
- **Sem sinal, nada se perde:** a mudança entra numa fila no aparelho e é enviada
  quando a conexão volta (inclusive ao voltar para a aba). O selo
  `● tudo salvo` / `● 1 alteração esperando sinal` mostra o estado.
- **Ao vivo:** o app assina o realtime do Supabase. O que chega do servidor é
  aplicado na tela e **não** volta para a fila — sem eco entre os aparelhos.
  Queda de rede não é problema: reconecta sozinho (1s → 30s de espera).
- **Segurança:** RLS ligado nas seis tabelas, `anon` revogado, só `authenticated`
  lê e escreve. `updated_at` é carimbado por trigger no servidor; `updated_by`
  registra o autor de cada linha.

---

## Estrutura deste repositório

```
/
├── index.html                  ← O APP (gerado; não editar à mão)
├── manifest.webmanifest        ← instalação como app
├── sw.js                       ← cache/offline (o nome do cache carrega a versão)
├── assets/                     ← ícones do PWA
├── app/
│   ├── src/                    ← CÓDIGO-FONTE: 16 arquivos (CSS, JS, textura)
│   ├── build.py                ← gera o index.html único a partir de src/
│   └── release-meta.json       ← versão e canal
├── docs/
│   ├── CHANGELOG.md            ← histórico versão por versão
│   ├── README.md               ← guia técnico (design system, motor de dados, faixa)
│   ├── sincronia-supabase.md   ← como a base compartilhada funciona
│   └── supabase-*.sql          ← scripts de provisionamento (tabelas, RLS, autoria)
├── release/                    ← o pacote da versão atual (index.html, manifest, sw, assets, READMEs)
├── scripts/                    ← sweep de UI (168 combinações) e auditoria de acessibilidade
└── tools/                      ← empacotador de release, capturas, teste de realtime
```

---

## Como é feito

Um único arquivo, gerado a partir de `app/src/` (CSS, JS e a textura em data-URI)
por `app/build.py`. O pacote de release carrega só o que a página lê: o
`index.html`, o manifesto, o service worker e quatro ícones.

O código é verificado por dois scripts antes de fechar versão: um percorre 168
combinações de tela × tema × paleta conferindo o console, o outro audita
semântica, viewport e acessibilidade do HTML.

---

## Decisões de design

- **A marca é um torii**, fundo preto, detalhe no acento. A abertura é preta e
  caprichada — a primeira impressão é do dojo, não de um formulário.
- **Seis acentos** (Brasa, Maré, Mata, Noite, Ouro, Sereia), todos com o mesmo
  matiz preservado em tema claro e escuro.
- **Cores financeiras e de turma são fixas:** receita verde, despesa azul,
  Adulto vermelho, Kids azul. Cor aqui é informação, não enfeite.
- **Textura de kimono** na diagonal, com slider de 0 a 100 (padrão no máximo,
  "Suave" no meio, 0 = liso). A onda da lateral é a arte enviada, recortada e
  emendada por espelhamento.
- **No escuro, neon discreto:** acende em 3s, só no brilho de fundo, nunca muda a
  cor da borda. No claro, sombra preta a 45° que escurece no hover.
- **A faixa é desenhada**, não é emoji: ponteira à esquerda, graus como fitas
  brancas de largura fixa, e a ponteira é que se alarga com o número de graus.
- **Cartões arrastáveis** (só na web), com a ordem salva por página.
- **Zero número inventado na interface:** todo valor sai de um registro do banco.
  Recém-matriculado nunca aparece como risco alto — ele ainda não teve chance.

---

## Limites conhecidos

- **Realtime depende de WebSocket.** Em rede ruim ele cai e volta; durante a queda
  o app segue funcionando na base local e enfileirando as mudanças.
- **Sem sinal desde a primeira abertura**, o app não tem o que mostrar: ele precisa
  de uma sessão ao menos uma vez para baixar a base.
- **O ponto da nuvem diz o estado real**, não um rótulo fixo: verde é base
  compartilhada ao vivo, âmbar é fila/reconexão, vermelho é sem sinal.
- **Três usuários fixos.** Criar ou remover professor é feito no painel do Supabase
  (o cadastro público está desligado de propósito).
- **Repositório público, dados privados.** O código é aberto; a base com nome,
  telefone e mensalidade de aluno vive só no Supabase.
- **Três categorias de cadastro, duas naturezas de gente.** *Aluno* (mensal ou bolsista)
  conta nas estatísticas e pode gerar cobrança; *professor* e *parceiro* fazem parte da
  equipe — treinam, entram na chamada, mas não geram mensalidade nem entram em número
  de aluno. O parceiro é a equipe que treina de vez em quando: aparece em visita ocasional.
- **Bolsista fica fora do caixa, não da frequência.** Sem mensalidade e fora dos
  balanços, mas presente na chamada e nos relatórios de assiduidade.

---

## Histórico

| Versão | O que trouxe |
| :--- | :--- |
| **3.3.56** | espelho local só vale para o mesmo usuário que o gravou, sincronia sem gravar a base duas vezes na abertura e um único ouvinte de foco para a fila |
| **3.3.55** | login com aviso próprio de limite de tentativas e espera crescente depois de PIN errado, e sessão que não cai mais quando o celular fica sem sinal |
| **3.3.54** | revisão de segurança: o app não carrega mais a base de alunos (tudo vem do Supabase), modo de verificação fora da URL, planilha exportada não executa fórmula, sem senhas antigas no código e sem ficar preso no cache antigo |
| **3.3.53** | app instalado abre em tela cheia sem o aviso do sistema, abertura preta e animada (sem a tela branca do ícone), botão **Limpar** ao lado do zero no login e sem o botão "Ordem dos cartões" em Relatórios |
| **3.3.52** | vencimento é sempre o dia que o aluno escolheu (o pagamento adiantado não muda mais a data), histórico financeiro redesenhado em cartões com a linha do tempo "vence → pago" e a coluna Aluno das mensalidades só com o nome, mais estreita |
| **3.3.51** | tela cheia no celular desde a senha e de volta ao reabrir o app, campo de cadastro que aceita digitação sempre (busca, troca de página e foco do formulário), histórico financeiro em cartões no celular e fora o "pode adiantar" |
| **3.3.50** | pagamento adiantado com a conta do vencimento no histórico, valor por linha nas mensalidades (recebe o quanto o aluno pagou) e histórico que acompanha a virada do mês |
| **3.3.49** | histórico financeiro com o mês passado e o mês atual sempre, um lançamento por mês, "ativo" até o vencimento e "inadimplente" quando o mês passado ficou em aberto; tela cheia sem aviso do sistema |
| **3.3.48** | mesma base do app, publicada para acompanhar o Terminal Dojo (splash primeiro, sem terminal, card do GitHub sempre atualizado) |
| **3.3.47** | mensalidades na ordem do caixa com a coluna Aluno fixa, status "ativo" e "a vencer" só a 2 dias, cobrança do mês já emitida na abertura, mês por extenso no histórico, último treino seguindo o relógio e tela cheia sem avisos |
| **3.3.46** | variação de presença no último treino, garrafões no slider, tela de sessão só com o nome, app instalado como Dojo Arandu em tela cheia e splash preto animado |
| 3.3.45 | indicadores do Hoje dentro do Perfil da semana, último treino com Adulto e Kids, cartões de Alunos acima da barra no celular, subtítulo descritivo e menu com a tela de quem está usando (Voltar / Trocar login) |
| 3.3.44 | Nova matrícula e filtros juntos acima da tabela, Turmas filtrando ativos, etiqueta de equipe abaixo do nome, exclusão de aluno com dupla confirmação, semana sem "sem confirmação", Mensalidades por vencimento com colunas clicáveis, CSV/PDF no fim no celular, cartões de Ajustes só na web, Hoje com o último treino no lugar dos indicadores e Treinos restrita ao Steven |
| 3.3.43 | login por cartões de usuário e teclado só de números, Alunos com Nova matrícula sobre a tabela e Turmas em três subcartões, Mensalidades com todos os alunos e histórico por clique na linha, despesa de água em conta rápida, calendário sem mapa de calor e tela cheia no celular |
| 3.3.42 | login por PIN de 6 dígitos com envio automático, botão de despesa parcelada e ficha da despesa com edição |
| 3.3.41 | "Lançar despesa" no cabeçalho do Financeiro, histórico financeiro do aluno com recebimento na hora e ícone de instalação igual à logo do splash |
| 3.3.40 | calendário de frequência: pontos das turmas empilhados e translúcidos no futuro, hachura no fim de semana futuro, semana sem estouro e mapa de calor desligado sem quebrar os meses anteriores |
| 3.3.39 | categoria de cadastro (aluno, professor, parceiro) com etiqueta no lugar da turma, plano mensal × bolsista e parceiro na visita ocasional |
| 3.3.38 | busca de alunos sem acento, métricas e cartões de distribuição na página Alunos, alerta do Financeiro suave no menu |
| 3.3.37 | calendário com os pontos das turmas e chaveamento do mapa de calor, resumo da base em Alunos, filtros que abrem por cima e menu no canto direito no celular |
| 3.3.36 | README como descrição do projeto, sem instruções de operação |
| 3.3.35 | indicador de conexão sem halo e tema movido para o menu de páginas no celular |
| 3.3.34 | ordenação de Alunos e da chamada por graduação, calendário com "?" nos dias futuros, faixa sem contorno, menu 30% mais estreito e README em .md + .txt no pacote |
| 3.3.33 | service worker registrado de verdade (offline/PWA), pacote de publicação enxuto (224 KB) e README.txt em toda versão |
| 3.3.32 | celular: faixa do aluno na linha do nome, menu de páginas em uma coluna, tonalidade em três colunas, filtros compactos e sem Exportar CSV |
| 3.3.31 | navegação destravada depois do login (clique em página mudava a URL mas não abria) e indicador de conexão em nuvem no lugar da pill "base real" |
| 3.3.30 | realtime entre os aparelhos: mudança de um professor aparece no outro sem recarregar, com reconexão automática e sem eco |
| 3.3.29 | login obrigatório no Supabase Auth, base compartilhada, fila offline e selo de sincronia |
| 3.3.28 | documento de atualização de cadastro e matrícula pelo app |
| 3.3.20–27 | calendário, cartões arrastáveis, sombras, menu central, alinhamentos mobile |

O histórico completo, versão por versão, está em **[`README.txt`](README.txt)**.

---

## Licença

Uso do Dojo Arandu. Detalhes em [`LICENSE`](LICENSE).

<div align="center">

⛩ **Arandu** · o caminho se faz treinando

</div>
