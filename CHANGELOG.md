# Changelog · Arandu

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
versionamento semântico adaptado (ver `release/README.md`).

---

## [3.3.31] — 2026-12-01

### Corrigido · navegação travada depois do login (crítico)
Sintoma: no site publicado, clicar em qualquer página **mudava a URL (`#alunos`) mas a tela não
trocava**; só o F5 abria a página certa. No celular, igual.

Causa: com o login obrigatório (3.3.29), o boot passou a ter duas saídas antecipadas
(`return` no "sem sessão" e o painel montado depois, em `abrirPainelLogado`). O bloco que
registra a **delegação global de cliques** ficou **depois** dessas saídas, dentro de `bootApp()`,
ou seja: código morto. A casca renderizava, mas nenhum `[data-act]` era ligado — só funcionava
depois do F5, quando o app reabria com sessão válida e caía na outra saída.

Correção: o registro de eventos saiu de `bootApp()` e virou **`registrarEventos()`**, chamada na
**primeira linha** do boot, antes de qualquer `return`. Comentário no código explica o motivo para
não voltar a acontecer.

Verificado com clique real (mouse e toque), nos dois temas de tela:
- desktop: 7/7 páginas trocam (`Alunos`, `Frequência`, `Treinos`, `Financeiro`, `Relatórios`, `Ajustes`, `Hoje`);
- celular: menu abre, 7/7 páginas trocam pelo menu;
- abas de Relatórios, diálogo "Quem está usando", engrenagem e busca também voltaram a responder.

### Novo · indicador de conexão (nuvem com ponto)
Como era na 2.9: um **ícone de nuvem com um ponto** que diz o estado da base.
- **Web:** no rodapé da barra lateral, **acima do login, no lugar onde estava a pill "base real"** —
  nuvem + texto ("conectado · ao vivo · tudo salvo").
- **Celular:** só o ícone, **à esquerda do botão de menu**, na barra do topo.
- Cores do ponto: **verde** na base compartilhada e ao vivo · **âmbar** pulsando com alteração na fila
  ou reconectando · **vermelho** sem sinal / base só deste aparelho.
- Tocar no indicador explica o estado em uma frase e, se houver fila, tenta enviar.
- Um lugar só decide o estado (`estadoConexao()`) e as duas cópias leem dele — não há mais
  "base real" fixo prometendo algo que podia não ser verdade.

### Mudado · fim dos codinomes de versão
As versões não têm mais nome ("Entrar", "Ao Vivo"). O título agora é **só o número** — no README,
no cabeçalho do pacote, no changelog e no `release-meta.json` (o campo `codename` saiu; o
`build.py` e o `make_release.py` não dependem mais dele).

### Documentação
- O **README é atualizado a cada deploy**, com a versão corrente no cabeçalho e a entrada nova no
  histórico. A tabela de versões perdeu a coluna "Nome".

### Banco
- Registro de teste da validação (`2026-12-08`) apagado; a base segue com 29 alunos, 28
  mensalidades, 1 despesa, 85 presenças, 9 sessões e 1 visita.

## [3.3.30] — 2026-12-01

### Novo · atualização ao vivo entre os aparelhos
- O app assina o **realtime do Supabase** (WebSocket `phx_join` no canal `realtime:public` +
  `postgres_changes` nas seis tabelas). Quando o Anderson marca presença no celular, o Nicholas
  vê a linha mudar no computador **sem recarregar**.
- **Aplicação local sem eco:** o que chega do servidor entra direto na base, atualiza o espelho
  antes de gravar e **não** volta para a fila. Sem isso, dois aparelhos ficariam se reenviando a
  mesma mudança para sempre.
- **Reconexão automática** com espera crescente (1s → 30s) e heartbeat de 25s. Queda de rede,
  aba dormindo ou servidor reiniciando: volta sozinho.
- **Dois selos de estado:** `● ao vivo` no cartão Fonte de dados e um ponto no menu de páginas,
  que fica âmbar quando a conexão está em espera.

### Ajustes
- O menu de páginas trocou "base real · N alunos" por "N alunos · banco do dojo", já que agora a
  base é compartilhada.
- `tools/testa_realtime.py`: script que assina as tabelas por linha de comando e mostra o que
  chega — foi com ele que descobri que o canal tem de ser `realtime:public`.

### Documentação
- **`README.md` virou a página do projeto no GitHub** — o antigo descrevia o workspace e
  parou na 3.0.9. O novo conta o produto (o que é, as sete páginas, como os dados
  viajam, como publicar na Pages, decisões de design e limites conhecidos) e é o
  **mesmo arquivo** copiado para o pacote, com a versão aplicada pelo `make_release.py`.
- `docs/README-VERSAO.md` e `docs/ROADMAP.md` reescritos para a 3.3.30 (estavam na 3.0.1);
  `docs/README.md` marcado como guia técnico, apontando para o README do projeto;
  `release/README.md` com o índice até a 3.3.30.

### Testes executados com dois aparelhos logados ao mesmo tempo
- A (Nicholas, desktop) marcou presença de um aluno Kids em 04/12 → B (Anderson, celular)
  recebeu a presença **e** a confirmação do treino, com fila zerada nos dois.
- B registrou um pagamento → A viu o pagamento aparecer.
- Rede derrubada no meio: o app marcou "reconectando" e voltou ao vivo sozinho.
- Registros de teste apagados do banco depois; a base ficou com 29 alunos, 28 mensalidades,
  85 presenças, 9 sessões e 1 visita.

## [3.3.29] — 2026-12-01

### Novo · o painel só abre com login
- **Porta de entrada** antes de qualquer tela: usuário (Nicholas, Anderson ou Steven) e senha,
  no mesmo desenho do app, centralizada no celular e no desktop. Sem login, o painel não monta.
- A senha vai para o **Supabase Auth** (`/auth/v1/token?grant_type=password`). O app monta o
  e-mail como `usuario@dojoarandu.local` — o Supabase exige e-mail, o professor digita só o nome.
- **Erro aponta a causa real:** senha errada, sem rede ou servidor recusando — cada caso tem a
  sua frase. Nada de "não foi possível" genérico.
- **Sessão lembrada** com refresh automático: reabrir o app no dia seguinte entra direto.
- **Sair** encerra a sessão de verdade e volta para a porta.

### Novo · sincronia real com o Supabase
- Na abertura a base vem do banco (`students`, `payments`, `expenses`, `attendance`, `sessions`,
  `visitors`). O seed embutido virou apenas a **carga inicial**, usada uma única vez quando o
  banco está vazio.
- **Toda alteração sobe na hora:** o app compara o estado anterior com o novo a cada `saveDB` e
  enfileira só a diferença — aluno, mensalidade, despesa, visita, presença e treino confirmado.
- **Fila de retentativa:** sem sinal, a mudança fica guardada no aparelho e sobe sozinha quando
  o sinal volta (ao voltar a rede, ao voltar o foco na janela e a cada 45s).
- **Selo de sincronia** no cartão Fonte de dados: `tudo salvo` ou `N alterações esperando sinal`.
- `updated_at` carimbado pelo servidor em cada insert/update (trigger `arandu_touch`).

### Corrigido no caminho
- O cartão **Fonte de dados** descrevia o seed de 28/11; agora descreve o banco compartilhado e
  mostra quem está logado. O botão "Conectar Supabase" virou **Sair da conta**.
- Trocar de usuário agora é sair e entrar de novo (com sessão de servidor não existe "trocar no
  chip").

### Testes executados contra o banco real
- Senha errada → mensagem certa. Senha certa → painel monta com 29 alunos, 8 Kids, 28
  mensalidades, 85 presenças, 9 sessões e 1 visita.
- Presença marcada no app chegou ao banco (85 → 88, incluindo uma alteração feita offline e
  drenada da fila depois).
- Aluno criado no app apareceu na tabela `students` do Supabase (registro de teste removido em
  seguida).

### Para o banco (passos que rodaram no SQL Editor)
- `docs/supabase-passo2.sql` — fecha o `anon`, libera `authenticated`, liga o realtime.
- `docs/supabase-passo3.sql` — coluna `updated_by` e trigger `updated_at` (opcional: sem ela o
  app funciona, só não registra o autor).

## [3.3.28] — 2026-12-01

### Base de dados
- **Base atualizada** com o backup do dojo de 01/12/2026 (traz o treino de 30/11): 22 alunos,
  21 mensalidades, 1 despesa e presenças de 23 a 30/11.
- **Recorte em 23/11 confirmado:** nenhuma presença, sessão, mensalidade ou despesa anterior a
  23/11 no seed — conferido dia a dia. As 10 e 15 presenças fantasma das chamadas de 23/11 e
  25/11 (ids de aluno que não existem mais) foram descartadas: ficaram 17 e 18 presenças reais.
- Sessões confirmadas reconstruídas a partir das presenças (mesma regra do app): 9 sessões,
  Adulto nos seis dias e Kids em 23, 25, 26/11.
- `attendanceOpen` saiu do seed — ele guarda o estado de *hoje* no app vivo e abriria treinos já
  confirmados.

### Turma Kids · 7 matrículas novas
- **Felipe de Souza Silva** "Pequeno", 10 anos, Morro Pintado, venc. 10 — resp. Gilvan Ferreira da Silva
- **Lívia Martins Rebouças** "Lívia", 9 anos, Quitérias, venc. 10 — resp. Maria das Graças Martins Rebouças
- **Maria Isabel de Moura Lima** "Maria Isabel", 8 anos, Serra de Olho d'Água, venc. 10 — resp. Ivanete de Moura
- **João Miguel de Moura Lima** "João Miguel", 10 anos, Serra de Olho d'Água, venc. 10 — resp. Ivanete de Moura
- **Heitor Cabral da Costa Barreto** "Heitor", 8 anos, Mutamba, venc. 10 — resp. Beatriz da Costa Sousa
- **João Pedro Rebouças Bezerra da Silva** "João Pedro", 11 anos, Olho d'Água, venc. **6** — resp. Bruna Sheila Rebouças Bezerra
- **Clara Liz Soares Teixeira** "Clara", idade a confirmar, Vila Jardim Paraíso, venc. **25** — resp. Carolayne Silva Teixeira

Todas com faixa branca, 0 grau, plano mensal R$ 70, entrada em 01/12/2026 e a **mensalidade de
dezembro em aberto** no dia escolhido pela família. A turma Kids passou de 1 para 8 alunos.

### Correções de dados na origem
- Nomes e localidades com maiúscula de verdade ("Morro Pintado", "Olho d'Água").
- Telefones no formato do app: Lívia `(88) 98199-0886` (o 9º dígito veio colado), Heitor
  `(85) 98101-7162`, Clara `(84) 92154-8004`.
- O WhatsApp informado é o da família, então foi gravado **também no telefone do aluno** — é o
  número que o dojo usa para falar com a casa.

## [3.3.27] — 2026-11-28

### Corrigido
- **Cartão de aluno no celular, cada coisa no seu lugar.** O cartão virou uma linha de flex com
  quebra controlada: avatar + nome/idade/localidade, a **faixa logo ao lado do nome, centralizada
  na vertical**, e na linha de baixo as **duas cápsulas — turma e mensalidade — encostadas uma na
  outra**, começando na borda esquerda. Antes a faixa escorregava para a borda direita e a
  mensalidade ficava a 90–130px da turma.
- **Causa raiz:** as regras do cartão usavam `.table-cards.alunos-table-card` — as duas classes
  ficam em **elementos diferentes** (o card envolve o `.table-cards`), então o seletor nunca casava
  e o cartão herdava o grid genérico. Trocado por `.alunos-table-card .table-cards tr`.
- **Faixa com largura própria:** o desenho ganhou `--belt-w` (112px, o tamanho do desktop) e só
  encurta em telas estreitas (76px abaixo de 400px, 60px abaixo de 340px, onde ela desce para a
  linha das cápsulas). Conferido de 300 a 899px: nenhuma faixa sai da linha do nome a partir de
  360px, nenhum nome cortado, vão entre as cápsulas fixo em 10px.
- **Ponto solto na linha de apoio** ("38 anos ·") quando o aluno não tem localidade: o separador
  antes de um campo vazio também é escondido.

### Tema claro
- **Dia selecionado na Frequência com texto preto.** O branco vinha do tema escuro (`.is-on` fixava
  `#fff`) e sumia sobre o fundo de acento a 11%. No claro o dia escolhido usa `--ink` no número e na
  contagem, `--ink-3` no rótulo do dia, e perde o esmaecimento de 40% do `.is-future`.

## [3.3.26] — 2026-11-28

### Corrigido
- **Tabela de Alunos quebrada em telas médias.** Entre 761px e 900px o cabeçalho das colunas
  aparecia sozinho, sem as linhas: a tabela só virava cartão até 760px, enquanto o resto da página
  já estava no modo compacto. A virada agora acontece em 900px, a mesma faixa do menu e dos
  filtros. Conferido em 390, 700, 820, 860, 899, 901 e 1100px.
- **Cápsulas de turma e mensalidade coladas:** as duas ficam na mesma linha, uma seguida da outra,
  alinhadas à esquerda. Antes a mensalidade ia para a coluna da direita.
- **Cartões sem sombra no tema claro:** só os cartões arrastáveis tinham sombra. Agora todo `.card`
  tem sombra projetada e o hover escurece — verificado em Hoje, Frequência, Alunos, Ajustes e
  Financeiro.
- **Cabeçalho da chamada no celular:** o título da turma ficava espremido numa coluna de uma letra
  e abria um vazio de 200px no cartão. Em coluna, a base do flex do título virava altura.
- **Frequência com indicadores repetidos:** a página abria com quatro cartões (Presentes no dia,
  Alunos por aula, Presenças no mês, Visitas no mês) que repetiam a mesma linha de cima. Saíram; os
  dois números que só existiam ali passaram para o cartão do dia.

### Alterado
- **Ajustes: Aparência é o primeiro cartão** da lista.
- **Neon do tema escuro mais lento e mais forte:** acende de apagado a 100% em 3s, com halo maior no
  pico (26px de brilho e 46px de alcance) e respiro depois.

---

## [3.3.25] — 2026-11-28

### Adicionado
- **Cartões arrastáveis em Ajustes:** as duas colunas da página agora aceitam arraste, com a mesma
  memória de posição das outras telas (e o botão de reiniciar já vale para elas).
- **Saudação com o nome de quem entrou:** "Oss, Nicholas." / "Oss, Anderson." / "Oss, Steven."
  muda na hora em que a sessão troca.

### Corrigido
- **Indicadores deixaram de se comportar como um cartão só:** cada um tem sombra própria e, no
  tema claro, todos já vêm com sombra projetada. O hover escurece **só a sombra do indicador sob o
  cursor** — os vizinhos ficam parados.
- **Arrastar continua sendo do conjunto:** soltar o cursor sobre um indicador move o bloco inteiro
  (antes o alvo era o indicador, o que fazia o bloco cair dentro de si mesmo — daí o erro de
  `insertBefore`). Indicador dentro de bloco não é arrastável sozinho.

---

## [3.3.24] — 2026-11-28

### Corrigido
- **Layout de Alunos quebrado no celular.** A correção anterior valia só até 900px, mas a
  transformação de tabela em cartão acontece até 760px — abaixo disso o cabeçalho da tabela voltava
  a aparecer, com "Aluno / Turma / Faixa / Freq sem/mês…" empilhados no topo do cartão. Agora a
  regra cobre a mesma faixa da tabela: cabeçalho escondido, turma e mensalidade na mesma linha e a
  faixa no canto superior direito. Conferido em 390, 640, 760, 820 e 1024px.

---

## [3.3.23] — 2026-11-28

### Corrigido
- **Neon não mexe mais na borda.** A animação do brilho vencia a regra que mantinha a cor da
  moldura e o cartão ganhava um anel de acento no hover. Agora a borda fica exatamente como era
  e só o brilho entra em cena.
- **Brilho começa do zero:** o halo sobe de **0% a 100% em 2 s** (antes ia de 20% a 100% em 3 s) e
  o spread no início do ciclo é **50% menor**, então ele cresce de dentro para fora.
- **Tema claro sem cor de destaque:** no lugar do neon entrou uma **sombra preta a 45°**, como luz
  vinda do canto superior esquerdo. O cartão projeta para baixo e para a direita.
- **Turma duplicada no celular (Alunos):** a turma aparecia em texto na linha de apoio e de novo na
  cápsula. Ficou só a cápsula, e ela veio para a mesma linha da cápsula de mensalidade.
- **Filtros de Alunos começam recolhidos** (web e celular), deixando a tabela mais perto do topo.

### Alterado
- O item de usuário no menu de páginas mostra só avatar, nome e papel — saiu o "trocar de usuário".

---

## [3.3.22] — 2026-11-28

### Adicionado
- **Acesso ao login no celular:** o item de usuário entrou no menu de páginas (ocupando a linha
  inteira), já que a barra lateral não aparece no telefone. O chip do topo saiu de cena para não
  duplicar o caminho.

### Corrigido
- **Respirо do topo da página:** cabeçalho, seletor de semana e indicadores ficavam colados
  (0 px entre eles) porque o espaço vinha de margens soltas. Agora o conteúdo da página é uma
  coluna com 18 px de respiro — igual nas três larguras testadas (1440, 820, 390).
- **Brilho dos cartões pulsando de verdade:** a animação acende de **20% a 100% em 3 s** e depois
  **respira entre 100% e 62%** a cada 4,5 s, sem nunca parar no máximo.
- **Menu de folha sempre no centro**, inclusive no celular (antes escorregava para o rodapé).

### Alterado
- **Tela de entrar mais limpa:** só o nome de cada pessoa, centralizado, sem ícone, sem o papel
  "Professor" e sem a faixa. Os botões Cancelar/Entrar ficaram lado a lado no centro.
- No tema claro o brilho continua como sombreado, agora com o mesmo ritmo de respiro.

---

## [3.3.21] — 2026-11-28

### Adicionado
- **Menu de usuários na barra lateral.** O nome de quem usa o painel virou botão: os três pontos
  abrem um menu flutuante com **Nicholas (Professor)**, **Anderson (Professor)** e
  **Steven (Desenvolvedor)**; ao escolher a pessoa aparece o campo de **senha** e o botão Entrar.
  A sessão fica salva no aparelho e o nome aparece na barra lateral e na barra do topo — no
  celular o chip do topo é o caminho para trocar de usuário.
  As senhas são locais (o primeiro nome, em minúsculas) e servem para separar os usos do dia a
  dia; não são autenticação de servidor.
- **Chip de sessão na barra do topo**, com nome e papel de quem está usando.

### Alterado
- **Slider de textura em 0–100**: Suave fica em 50% e o **máximo (100) é o padrão** do app.
  A régua marca liso em 0, suave em 50 e máx na ponta.
- **Brilho dos cartões agora pulsa de verdade**: animação explícita de **20% a 100% em 3 s**
  (ida e volta), com o halo **15% mais justo** (spread reduzido).
- **Tema claro usa sombreado em vez de neon**: no lugar da luz colorida, uma sombra neutra que
  cresce devagar, no mesmo ritmo.
- **Ajustes → Sobre esta versão**: o campo *Codename* saiu do cartão.

---

## [3.3.20] — 2026-11-28

### Corrigido
- **Brilho neon vazava para dentro do cartão.** O cartão tem fundo translúcido sobre um halo
  pintado atrás dele, então a luz aparecia no meio do conteúdo. O brilho agora é **só nas
  bordas**: sombra externa colada na moldura (sem nada por dentro), pulsando em 4,4 s, apenas no
  cartão sob o cursor — contêineres que agrupam cartões continuam sem brilho e, no celular, nada
  pisca.

### Alterado
- **Textura máxima subiu 50%**: o topo do slider passou de 75 para **112** (2,24× a Suave, o dobro
  da posição antiga). As marcas da régua seguem as posições reais — liso em 0, suave em 50
  (≈44,6% do curso) e máx na ponta. Valores salvos continuam válidos.

---

## [3.3.19] — 2026-11-28

### Corrigido
- **O painel não abria para quem já usava o app** e caía na tela "Não deu para abrir o painel —
  o navegador bloqueou o armazenamento local". A causa não era o armazenamento: a leitura da
  intensidade da textura acontecia antes da declaração das constantes do slider, então a
  abertura quebrava (`Cannot access 'TEXTURA_LEGADO' before initialization`) — e a tela de erro
  culpava o armazenamento por qualquer falha. Corrigido o uso antes da declaração, e a ordem das
  declarações em `11-ui.js` ficou segura.
- **A tela de erro agora diz o que aconteceu:** separa "armazenamento bloqueado" (aba anônima,
  permissão) de "um dado salvo impediu a abertura" e mostra a mensagem técnica curta.
- **Botão "Limpar abertura e recarregar"** na tela de erro: descarta só as preferências de
  abertura (ordem de cartões, textura, colunas) e mantém alunos, presenças e caixa.

### Alterado
- **Toda leitura e gravação passa por `AranduStore`** (tolerante a falha): cota cheia, modo
  restrito do Safari/iOS ou armazenamento bloqueado não derrubam mais o app — a gravação tenta
  liberar espaço dos pontos de restauração automáticos e, se ainda falhar, avisa uma vez
  ("sem espaço para salvar") e segue em memória, sem perder a tela.
- Vigia da abertura: se o painel montar, nada aparece; se demorar, o aviso explica e oferece a
  limpeza da abertura em vez de uma frase pronta sobre armazenamento.

### Testado
- Oito cenários de abertura: limpo, textura salva como palavra (`suave`/`sutil`/`nenhuma`),
  textura corrompida, ordem de cartões corrompida, base corrompida, armazenamento bloqueado e
  cota estourada. Todos abrem o painel; nenhum erro de JavaScript.

---

## [3.3.18] — 2026-11-28

### Adicionado
- **Textura de fundo agora é um slider** (0 a 75, em Ajustes → Aparência): o meio é a Suave de
  sempre, a metade dela é a antiga Sutil, zero é fundo liso e o topo entrega **50% mais textura
  que a Suave**. O valor fica salvo e é aplicado ao vivo, sem redesenhar a tela; as barras
  laterais acompanham o mesmo ganho.
- **Kids treina de segunda a sexta**, então o treino da turma Kids pode ser confirmado também
  **na terça e na quinta** — a chamada, o calendário e os indicadores seguem a grade nova
  automaticamente.

### Alterado
- **Hover nos cartões:** a borda não muda mais de cor. No lugar dela, um **brilho neon suave na
  cor do destaque** aparece atrás do cartão e **pulsa devagar** (4,4 s), só no cartão sob o
  cursor — contêineres que agrupam cartões continuam sem brilho.
- Espaçamento entre cartões uniformizado: **20 px na pilha**, **16 px entre indicadores**.

### Corrigido
- **Distância entre cartões da Frequência** era irregular (14, 0 e 34 px no mesmo column) porque
  margens herdadas somavam ao espaço do column. Agora media-se margem, não respiro: todos os
  cartões ficam a exatamente 20 px uns dos outros, em qualquer dia da semana.

---

## [3.3.17] — 2026-11-28

### Adicionado
- **Cartões lado a lado:** arrastar um cartão até o **terço esquerdo ou direito** de outro coloca
  os dois na mesma linha; arrastar para a metade de cima/baixo continua empilhando. O sistema
  distingue as duas intenções e a diferença fica salva junto com a ordem dos cartões.
- **Faixas de turma em Alunos:** com a coluna **Turma** ordenada, a tabela passa a mostrar uma
  faixa "Adulto · 20 alunos" / "Kids · 1 aluno" antes de cada grupo. Sem isso, crescente e
  decrescente ficavam visualmente idênticos quando quase todos os alunos são do mesmo grupo
  (a base real tem 20 Adulto e 1 Kids).

### Alterado
- **Tema escuro é o padrão** do app, tanto no HTML entregue quanto no estado inicial salvo.
- **Frequência:** os cartões de chamada de cada turma (Adulto e Kids) viraram cartões
  independentes — podem ser movidos, empilhados ou colocados lado a lado como os demais.
- Cartões em linha reorganizam os próprios KPIs em duas colunas, sem texto cortado nem rolagem
  horizontal.

### Corrigido
- **Relatórios: cartão esticava a linha inteira** ao ser solto sobre outro. Agora o destino é
  calculado por região (lado × cima/baixo) e a linha é criada/desfeita conforme a intenção.
- Texto do dia selecionado do seletor de semana fica **branco**, sem herdar a cor do acento.
- Espaçamento entre cartões uniformizado em 14px (pilha da Home/Frequência e os oito indicadores).
- Erro `insertBefore` ao soltar um cartão dentro de uma linha já formada.

---

## [3.3.16] — 2026-11-28

### Corrigido
- **Cartões não voltavam para a coluna esquerda:** quando uma coluna ficava vazia, ela deixava de
  ser um alvo válido e não havia como devolver o cartão. Agora a coluna declara `data-drop`,
  mantém uma faixa mínima tocável e, se o cursor estiver sobre ela vazia, a escolha é feita pela
  geometria. Testado o caminho completo: esvaziar a esquerda, mover tudo, e trazer de volta.
- **Ponteiro não muda mais** ao passar sobre um cartão: `cursor: auto` no cartão, `pointer` só em
  botões, links e ações dentro dele.

### Alterado
- **Motor de arraste mais eficiente:** listeners delegados no `document` (um `pointerdown` para
  toda a página, em vez de um por cartão), movimentação do fantasma direto no evento e
  reorganização limitada a **um quadro por frame** via `requestAnimationFrame` — sem recalcular
  layout a cada pixel de movimento.
- **Coluna Turma em Alunos:** saiu o texto colorido e entrou a mesma cápsula dos valores de
  mensalidade (fundo suave + texto na cor da turma).

---

## [3.3.15] — 2026-11-28

### Corrigido
- **Néon no hover pegava o contêiner inteiro:** cartões que agrupam outros (as duas fileiras de
  estatística, o par de cartões da esquerda) acendiam como uma caixa só. Agora só o cartão sob o
  cursor recebe o néon; o que agrupa não acende, e os itens internos são individuais.
- **Calendário em coluna estreita:** o rótulo "sem treino" vazava da célula. Quando o calendário
  fica com menos de ~560px (coluna lateral), os dias sem treino passam a mostrar **"off!"**,
  como sábado e domingo.

### Alterado
- **Arraste reescrito por ponteiro:** ao clicar e segurar, o cartão **acompanha o mouse** (uma
  cópia dele presa ao cursor, com néon azul pulsante), em vez da "imagemzinha" do arraste nativo
  do navegador. O cartão original fica no lugar como espaço reservado, em azul esmaecido, e a
  página se reorganiza ao passar por cima dos outros cartões. Esc cancela; rolagem automática
  perto das bordas.

### Adicionado
- **Ajustes → Posição dos cartões:** mostra quais páginas estão personalizadas e traz o botão
  **"Reiniciar posição dos cartões"**, que devolve todas as páginas à ordem original.

---

## [3.3.14] — 2026-11-28

### Corrigido
- **Arrastar um cartão para outra coluna não funcionava:** o destino só aceitava cartões da
  mesma coluna, então os cartões nunca ocupavam o vazio do lado oposto. Agora qualquer coluna
  recebe o cartão — soltando sobre outro cartão (troca de posição) ou no vazio da coluna
  (vai para o fim). A troca de coluna fica salva junto com a ordem.

### Adicionado
- **Néon de seleção nos cartões:** ao passar o mouse, um néon bem sutil na cor do destaque
  (borda + halo leve). Ao clicar e arrastar, o néon vira **azul pulsante**, um pouco mais
  forte; ao soltar, volta ao normal. Respeita `prefers-reduced-motion`.

---

## [3.3.13] — 2026-11-28

### Adicionado
- **Cartões arrastáveis na web:** clique e arraste qualquer cartão para reordenar a página.
  A página se reorganiza durante o arraste (inclusive entre colunas), a ordem fica salva por
  página — e por aba, em Relatórios — e volta ao carregar o app.
  Páginas cobertas: **Hoje**, **Frequência** e **Relatórios** (visão geral, retenção,
  frequência, financeiro e alunos). Alunos (só tabela) e Treinos ficaram de fora, como pedido.
- **Botão "Ordem dos cartões"** em Relatórios devolve a página à ordem original.
- Alça discreta no canto do cartão aparece no hover; no celular o arraste fica desligado.

---

## [3.3.12] — 2026-11-28

### Corrigido
- **Seletor da semana:** a bolinha e o número de cada turma agora só aparecem para turmas
  **efetivamente confirmadas** naquele dia (a marcação de presença não confirma o treino).
  Antes, terça e quinta mostravam Kids só por causa de presença avulsa.
- **Sábado e domingo:** ao confirmar um treino no fim de semana, o indicador da turma passa a
  aparecer no dia.
- **Perfil da semana:** os rótulos do eixo X ficavam fora de ordem (o primeiro colado à
  esquerda, o último à direita). Agora cada rótulo é centrado no meio do seu slot de barras,
  com posição calculada a partir da largura real do gráfico.

---

## [3.3.11] — 2026-11-28

### Adicionado
- **Presenças por turma no seletor da semana:** bolinha **vermelha = Adulto**, **azul = Kids**,
  cada uma com o número do dia. Só aparecem quando o treino daquele dia está confirmado.
- **Setas de mês no calendário** (canto superior direito): avançam e retornam o mês,
  preservando o dia quando ele existe no mês de destino.
- **Oito cartões de estatística** abaixo do calendário: aulas no mês (confirmadas e por vir),
  presenças no mês, presenças na semana selecionada (com comparativo da semana anterior),
  ocupação do tatame, Adulto no mês, Kids no mês, melhor dia e média por aula.

### Alterado
- **Perfil da semana:** agora com **duas barras por dia** — vermelha (Adulto) e azul (Kids),
  com legenda; a média passou a considerar só dias com treino confirmado.

---

## [3.3.10] — 2026-11-28

### Alterado
- **Calendário · dias futuros:** dia com aula prevista no futuro deixou de dizer "sem treino" e
  passou a mostrar **"confirmar treino"** (ou "confirmado", se já houver sessão), em âmbar;
  sábado e domingo futuros seguem com **"off!"**.
- **Calendário e seletor de semana:** todos os dias ficaram **clicáveis** — inclusive hoje,
  dias futuros, sábados, domingos e o dia 30 riscado. O painel é operacional: dá para abrir
  um dia futuro ou um fim de semana e confirmar o treino ali.
- **Navegação de data** (setas de dia e de semana, campo de data): sem trava de futuro.

### Alterado (visual)
- **Borda da cor da turma só quando o treino não está confirmado.** Confirmado, o cartão volta
  à borda padrão do sistema.

---

## [3.3.9] — 2026-11-28

### Corrigido
- **Tela "Carregando o painel do dojo…" ficava presa** quando o navegador bloqueia o
  `localStorage` (arquivo local aberto sem permissão, aba anônima restrita, preview dentro de
  iframe sandbox). O boot estourava antes de montar o painel. Agora há um armazenamento
  tolerante: sem acesso, o app roda com memória volátil e avisa uma vez.
- `arandu.conn` corrompido no armazenamento não derruba mais o boot.

### Adicionado
- **Tela de abertura preta** com o torii na cor de destaque, nome, barra de progresso e
  "carregando o painel…"; sai com fade assim que o painel monta.
- **Estado de falha legível** na própria abertura: explica o motivo e oferece "Recarregar".
  Rede de segurança: se o painel não montar em 6s, esse aviso aparece sozinho.

---

## [3.3.8] — 2026-11-28

### Adicionado
- **Cartão da turma com a cor da turma:** borda vermelha em Adulto, azul em Kids — tracejada
  quando o treino está em aberto, cheia quando confirmado.

### Alterado
- **Perfil da semana:** ordem segunda → domingo; **sábado e domingo só aparecem quando houve
  treino confirmado** nesse dia da semana no período; a média passou a considerar apenas dias
  com treino confirmado.
- **Eixo Y de todos os gráficos:** os rótulos saíram de dentro do SVG e viraram uma coluna em
  HTML alinhada às linhas de grade — não esticam nem somem mais.
- **Frequência (web):** o calendário do mês subiu para a coluna das turmas, logo abaixo dos
  cartões, com 14px de respiro e largura total da coluna; acompanha a abertura e o fechamento
  dos cards automaticamente.

---

## [3.3.7] — 2026-11-28

### Alterado
- **Calendário:** dias de semana sem treino perderam as barras vazias — mostram apenas
  **"sem treino"**, centralizado no cartão, com o número do dia no alto.

---

## [3.3.6] — 2026-11-28

### Alterado
- **Calendário · dias de semana sem presença:** os dias com aula prevista e **nenhuma presença**
  (2 a 6, 9 a 13, 16 a 20 de novembro) agora mostram as barras apagadas **e o aviso "sem treino"**.
- **Calendário · sábado e domingo:** o aviso virou **"off!"**, centralizado no cartão, com o
  número do dia fixo no alto.

### Removido
- **Balão de contagem na engrenagem de colunas** em Alunos: o botão não exibe mais o número
  de colunas ocultas.

---

## [3.3.5] — 2026-11-28

### Alterado
- **Calendário:** as duas colunas de barras ficaram mais próximas (15px cada, 6px entre
  elas, centralizadas na célula) e os dias sem treino ficaram **mais cinza**, com a hachura
  discreta e o aviso **"sem treino"** sempre presente — inclusive em dias de aula futura.
- **Sábado e domingo na página inicial:** sem turma na grade, a tela passa a mostrar o
  **último treino** em vez de "hoje" — chamada do dia anterior, presenças, turmas e o atalho
  "Ver último treino". O indicador vira "No último treino" e o cabeçalho diz a data.

### Adicionado
- **Confirmar treino em qualquer dia**, inclusive sábado e domingo: em dia fora da grade
  aparecem os botões "Confirmar Adulto" e "Confirmar Kids"; confirmado, o cartão da turma
  abre com a chamada completa.

---

## [3.3.4] — 2026-11-28

### Alterado
- **Desconfirmar treino volta ao estado anterior à confirmação.** A turma recolhe para um
  cartão tracejado com o rótulo `em aberto`, **sem lista de alunos e sem os botões de
  marcação** — só a ação de retorno.
- **Confirmar treino:** o cartão recolhido traz o botão que confirma a sessão do dia e reabre
  a chamada (`sessionLog['data|turma']`), exatamente o estado de antes de desconfirmar.

---

## [3.3.3] — 2026-11-28

### Corrigido
- **"Desconfirmar treino" aparecia só depois de marcar presenças.** O botão estava condicionado
  a existir alguém marcado na turma. Agora ele fica **sempre** no cabeçalho da turma: habilitado
  quando o treino está confirmado e desabilitado (com o aviso "Treino já está em aberto")
  quando não há nada a desconfirmar.

---

## [3.3.2] — 2026-11-28

Correções de cor, base de dados e legibilidade (build de trabalho, não publicada).

### Corrigido
- **Neon:** o vermelho voltou a ser vermelho. As seis cores agora são o **mesmo matiz** nas
  três tonalidades — antes "neon" era um conjunto de cores (rosa com nome de vermelho, ciano
  com nome de azul) e "terrosas" misturava matizes (azul esverdeado, roxo acinzentado).
  Agora: vermelho · azul · verde · amarelo · roxo · rosa em todas as famílias.
- **Terrosas:** azul é azul, roxo é roxo, rosa é rosa — dessaturados e mais escuros, como barro.
- **Rótulos do eixo X dos gráficos** estavam achatados (o SVG é esticado no eixo X e comprimia
  o texto). Os rótulos passaram a ser HTML abaixo do gráfico, com o mesmo espaçamento das
  barras: dias da semana e meses voltaram a ser legíveis.
- **"Desconfirmar treino" continuava em aberto:** o app não tinha registro de sessão
  confirmada, então o treino nunca podia ser desconfirmado. Agora existe
  `sessionLog['data|turma']` desde a base, o botão apaga esse registro e o cabeçalho do dia
  mostra o estado de cada turma (`confirmado` / `em aberto`).
- **`loadDB`** substitui bases antigas pelo recorte novo, sem apagar o navegador à mão.

### Alterado
- **Base recortada em 23/11/2026.** Só entram medições a partir dessa data: 6 dias de chamada
  (23 a 27 e 30/11), 9 sessões confirmadas, 20 mensalidades de novembro e a despesa de 27/11.
  Presenças, sessões, mensalidades e despesas anteriores foram descartadas; o seed em
  `app/seed/arandu-seed-2026-11-23.json` é a versão limpa.
- **Tabela de Alunos:** o nome do aluno aparece sozinho (a confirmação de turma abaixo do nome
  saiu) e existe **coluna Turma** própria, com a cor fixa de cada turma.
- **Alinhamento:** Freq sem/mês, Idade, Em aberto e Mensalidade agora alinham à esquerda,
  como as demais colunas.

---

## [3.3.1] — 2026-11-28

Rodada de ajustes em Frequência, Alunos, Financeiro e Aparência (build de trabalho, não publicada).

### Adicionado
- **Desconfirmar treino, ao lado de "Marcar todos"** (na chamada de cada turma): o botão só
  aparece quando há presenças na turma; ao apertar, as presenças da turma saem do dia e a
  sessão deixa de estar confirmada (com "Desfazer" no aviso).
- **"Marcar todos" vira "Desmarcar todos"** quando a turma inteira está marcada.
- **Coluna Idade** na tabela de Alunos.

### Alterado
- **Cores fixas que não dependem da paleta:** receita em **verde** e despesa em **azul** em
  todos os gráficos financeiros; turma **Adulto = vermelho neon** e **Kids = azul neon** no
  calendário, na chamada e na ocupação por turma. Trocar o acento nos Ajustes não muda nada disso.
- **Coluna Aluno só com o nome** (a linha de apoio do desktop perdeu turma e localidade);
  a turma aparece com a cor fixa ao lado do nome, e a localidade ganhou coluna própria.
- **Mensalidade agora mostra a situação:** `em dia`, `atrasado` ou `inadimplente` — herdando a
  lógica de "Em aberto" (atraso pelo vencimento, 15 dias separam atraso de inadimplência).
  A coluna "Em aberto" saiu do padrão e pode ser religada na engrenagem.
- **Ordem padrão das colunas:** Aluno, Faixa, Freq sem/mês, Idade, Localidade, Mensalidade
  (Último treino, Em aberto, Plano e Risco começam escondidas).
- **Freq sem/mês centralizada** na coluna (a célula herdava o alinhamento à direita).
- **Textura de fundo:** "Suave" passou a ter exatamente o valor que era do "Sutil", e "Sutil"
  agora é **metade** disso (22,5% da textura base). "Sem textura" continua.
- **Esquema de cores com seis opções sempre:** vermelho, azul, verde, amarelo, roxo e rosa.
  O que muda entre **Primárias, Neon e Terrosas** é a tonalidade (saturação e temperatura),
  nunca o matiz — a mesma cor escolhida continua em todas as famílias.

### Corrigido
- `diasBetween` inexistente (o utilitário é `daysBetween`) quebrava a tabela de Alunos.

---

## [3.3.0] — 2026-11-28

Tabela de Alunos configurável e calendário mais legível (build de trabalho, não publicada).

### Adicionado
- **Menu de colunas (engrenagem) na tabela de Alunos.** Fica ao lado do campo de busca e,
  no desktop, abre o painel "Colunas" com uma caixa por coluna — mostrar ou esconder não
  mexe na ordem escolhida, e a coluna volta ao lugar original quando é reexibida. A escolha
  fica salva no aparelho e o botão mostra quantas colunas estão escondidas. Fecha com Esc ou
  clique fora; "Padrão" volta à configuração de fábrica.
- **Coluna "Localidade"**, visível por padrão.
- **Coluna "Freq sem/mês"**: as presenças da **semana corrente** sobre as do **mês**, no
  formato `x/y` — por exemplo `1/3`. Fica verde quando o aluno já cumpriu as aulas da semana.
- **Aviso "sem treino"** dentro dos dias em que não há aula.
- **Cartão do aluno no celular** ficou mais enxuto: localidade e freq sem/mês aparecem só no
  desktop (a localidade já está na linha de apoio do cartão). A altura do cartão caiu de 82px
  para 63px e as colunas novas não empurraram a faixa.

### Alterado
- **Padrão de organização da tabela = faixa, decrescente** (preta › azul › branca, e mais
  graus primeiro). Clicar duas vezes no título de Faixa volta a essa ordem padrão.
- **Colunas padrão:** Aluno, Faixa, Localidade, Freq sem/mês, Último treino e Aberto.
  **Plano, Mensalidade e Risco** passaram a vir escondidas (ligáveis na engrenagem).
- **Dias sem treino mais discretos:** a hachura caiu para 5% de tinta no claro e 6% no
  escuro (1px a cada 8px), o número do dia fica mais apagado e o aviso "sem treino" aparece
  no rodapé da célula. A legenda passou a dizer "sem treino".
- **Dia com só uma turma confirmada mostra só a coluna dela:** se apenas o Adulto treinou,
  aparece uma barra centralizada em vez de uma barra vazia ao lado. Exemplo do mês: 24/11
  (Adulto 10) e 27/11 (Adulto 10) com barra única; 23, 25 e 26/11 com as duas.

---

## [3.2.0] — 2026-11-28

Calendário de frequência, navegação por semana e tabela de Alunos ordenável (build de trabalho, não publicada).

### Alterado
- **O calor do calendário virou borda.** As células de "Frequência de \<mês\>" não são mais
  preenchidas por dentro: a **borda** muda de intensidade (fraca › morna › forte › cheia),
  com a célula mantendo o fundo normal. A legenda do rodapé passou a mostrar bordas.
- **Duas barras por dia no calendário.** O número do dia subiu para o alto da célula e, no
  centro, ficaram **duas colunas**: **Adulto (esquerda)** e **Kids (direita)**. Cada barra é
  proporcional à frequência da turma naquele dia e traz o **número da turma na base**. As
  células ficaram mais verticais (74px no desktop, 64px no celular), com barras estreitas
  e legíveis nas duas larguras. As **duas colunas foram aproximadas** (2px de respiro,
  com recuo lateral de 10px) para ler Adulto e Kids como um par.
- **Dias sem treino ganharam hachura.** Sábado, domingo e dias fora da grade de aulas
  agora têm uma **listra diagonal bem suave** no fundo (1px a cada 6px, 16% de tinta no
  tema claro e 22% no escuro), indicando "aqui não houve treino" sem competir com o calor.

### Corrigido
- **As setas do card da semana não funcionavam.** Não existia a ação `freq-week`; as setas
  agora voltam/avançam **uma semana por vez** mantendo o dia da semana, e a seta da direita
  só desabilita na semana de hoje.
- Enquanto ajustava a tabela de Alunos, a view tinha sido sobrescrita e o app não subia
  (`viewAlunos is not defined` / `ALUNO_COLS já declarado`); a view e o corte de risco foram
  recompostos e o boot voltou a zero erro.

### Adicionado
- **Tabela de Alunos ordenável por qualquer coluna (web).** Clicar no título ordena
  (mesmo título inverte crescente/decrescente, com seta e `aria-sort`); nas colunas de
  dinheiro e risco o primeiro clique já vem com o "pior primeiro" (decrescente).
- **Colunas arrastáveis (web).** Segurar o título e arrastar move a coluna para a posição
  de outra; a ordem fica salva no aparelho. Pelo teclado, as setas ←/→ movem a coluna e
  Enter/Espaço ordenam.

---

## [3.1.3] — 2026-11-28

Versionamento no nome do build (build de trabalho, não publicada).

### Alterado
- **O arquivo gerado leva a versão no nome**: `app/Arandu_v3.1.3.html`
  (antes saía só como `arandu.html`). O build também mantém uma cópia de trabalho
  `app/arandu.html` com o mesmo conteúdo, para atalhos e preview.
- **App instalado (PWA) com a versão**: o manifest passa a declarar
  `Arandu v3.1.3 · Sistema do Dojo` / `Arandu v3.1.3` e o título da aba e os nomes
  de instalação (Apple/Android) seguem a mesma regra.
- **Exportações com a versão no nome do arquivo**:
  `arandu-v3.1.3-backup-2026-11-28.json`, `arandu-v3.1.3-alunos-…csv`,
  `arandu-v3.1.3-financeiro-…csv` e `arandu-v3.1.3-relatorio-….csv`.

---

## [3.1.2] — 2026-11-28

Ajustes de marca, botões da tela inicial e famílias de cor (build de trabalho, não publicada).

### Alterado
- **Versão no topo virou "V 3.1.2"** (só o "V", espaço e os números) na barra lateral e
  na barra do celular.
- **A marca perdeu a moldura**: ficou só o fundo preto e o torii na cor do destaque.
  No escuro a chapa encosta na barra sem fio branco.
- **"Fazer chamada" e "Nova matrícula" no mesmo estilo**: os dois são vazados
  (`btn--ghost`) e só a chamada carrega um **neon sutil** ao redor, na cor do destaque
  (halo de borda + brilho de fundo bem leve, mais forte no escuro).
- **Cores de acento em três famílias**, com a mesma chave (segmented) usada na
  textura de fundo: **Primárias** (Brasa · Maré · Ouro), **Neon** (Flamingo · Ácido ·
  Turbina) e **Terrosas** (Terracota · Areia · Oliva). Trocar de família troca as três
  variantes mostradas e, se o acento atual não for da família, entra a primeira dela.
  A escolha fica salva no aparelho.

### Corrigido
- **Tema escuro não voltava** depois da troca de paletas: o bloco `[data-theme="dark"]`
  tinha sido removido de `00-tokens.css` junto com o bloco antigo de paletas. Bloco
  restaurado e conferido (barra lateral `#0b0c0e` no escuro, `#e2ded3` no papel).

---

## [3.1.1] — 2026-11-28

Correções rápidas sobre a 3.1.0 (build de trabalho, não publicada).

### Corrigido
- **Os filtros de Alunos não funcionavam.** O estado `UI.filters.alunos` tinha
  nascido como a string `"todos"` em vez de um objeto, então nenhuma filtragem
  era gravada (grupo, situação, pendência, ordenação e busca). Agora ele é `{}` e
  cada chip aplica de fato o filtro: Kids (1), Adulto (20), Inativos (1),
  Com pendência (2).
- **Chip "Risco de saída" não devolvia ninguém** porque o corte estava fixo em 30
  pontos e o maior risco da base é 22. O corte passou a acompanhar a base
  (85% do maior score, entre 12 e 30) e o chip só aparece se houver alguém acima dele.
- **Faixa minúscula em Alunos no celular.** A faixa agora dimensiona pelo espaço
  que sobra da linha (coluna de 34%, piso de 84px, altura limitada a 18px),
  com avatar de 30px e a linha de idade/localidade/turma em uma linha só.

### Alterado
- **Nova marca: portal torii.** Fundo preto e o portal na **cor de destaque do
  app** (`--brand-accent` acompanha a paleta escolhida: Brasa, Maré, Mata, Noite,
  Ouro, Sereia). Vale para a barra lateral, a barra do topo, o favicon e os ícones.
- **Topo da versão web**: saiu o "· sistema do dojo" — fica só "Arandu" e
  "versão 3.1.1", com o texto da versão 1,5px menor.
- **Barra lateral no tom da barra do celular**: fundo `#e2ded3` no papel e
  `#0b0c0e` no escuro (antes eram `#f4f1e9` e `#1a1d22`), com a textura das ondas
  por cima, igual às duas barras do app.

---

## [3.1.0] — 2026-11-28

Rodada de identidade e de rotina de visitas (build de trabalho, não publicada).

### Corrigido
- **Seleção da lupa no celular.** Fechar a paleta de comandos com `Esc` devolvia o
  foco ao botão da lupa e o anel de foco ficava **preso** nele (o quadrado
  destacado do print). Agora o foco é solto ao fechar a paleta e, em aparelho de
  toque (`pointer: coarse`), os botões da barra do topo não mostram anel.
- **A barra lateral tinha outro tom de textura** que a barra do celular. As duas
  passaram a usar **o mesmo tom**: mesma opacidade relativa (`--wave-depth ×
  --texture-opacity`), mesmo tile (0,38× do tile de referência) e as mesmas ondas
  do kimono — a versão web é que mudou, como pedido.

### Adicionado
- **Nova marca.** O ícone virou um **kimono com a faixa sendo amarrada**: nó em
  primeiro plano, duas pontas caindo e o V da gola ao fundo, em duas cores (tinta
  e creme), então lê igual no papel, no escuro, no favicon e no ícone do app.
  A marca também entrou na **barra do topo do celular**, ao lado de "Arandu".

### Alterado
- **Registrar visita agora é um clique.** O botão abre direto a **lista dos alunos
  inativos**, com "Marcar" em cada linha: um toque registra a presença do dia (com
  **Desfazer** no aviso) e a linha já volta marcada como presente.
  **"Nova visita (cadastro)"** é o botão que abre o cadastro em branco, para quem
  veio de fora — não abre a ficha de aluno.
- **Visitantes confirmados aparecem no fim da lista de cada treino.** Cada turma da
  chamada fecha com "Visitantes confirmados" (nome, origem, selo de presença e o
  × para remover). Em dia sem turma, um cartão "Visitantes do dia" faz o mesmo.

---

## [3.0.9] — 2026-11-28

Legibilidade dos gráficos e fluxo de registrar visita (build de trabalho, não publicada).

### Corrigido
- **Eixos dos gráficos ilegíveis.** O SVG usava `preserveAspectRatio="none"`, então o
  texto era **esticado** junto com o desenho (e saía em 3–6px na prática). Além disso
  o eixo Y de contagem caía em valores quebrados (7 / 13 / 20). Agora:
  rótulos em **11px mono tabular** com cor `--ink-2` (contraste real nos dois temas),
  eixo Y de contagem com **máximo e passo inteiros** (5 / 10 / 15 / 20 no perfil da
  semana) e o rótulo do dia em destaque no dia aberto. Vale para todos os gráficos
  de barras do app.
- **Registrar visita em duas etapas**, como pedido: o botão abre primeiro a escolha
  de **quem veio** (alunos **inativos** do cadastro ou pessoa nova) e só então o
  botão "Cadastrar visita" abre os **dados da visita** — nome, telefone, origem,
  data e turma já pré-preenchidos quando é aluno do cadastro (data e turma dele),
  com "Voltar" para trocar a escolha. A visita fica ligada ao aluno (`studentId`).

---

## [3.0.8] — 2026-11-28

Rodada de acabamento: barra do topo, Alunos no celular, acentos e faixa
(build de trabalho, não publicada).

### Alterado
- **Barra do topo (celular)**: o texto da versão ficou 2px menor (9,5 → 7,5px);
  a textura agora corre na **horizontal** (tile inteiro, sem esticar), com **zoom
  menor** (0,38× do tile) e a barra é **mais translúcida** (80% da cor do fundo
  com leve desfoque atrás).
- **Título do app virou link**: clicar em "Arandu" volta para a página inicial
  (44px de área de toque, `aria-label` explicando).
- **Alunos no celular**: os filtros ficam atrás de um **botão "Filtros"** (com
  contador de filtros ativos e seta que gira); dentro do cartão de cada aluno
  ficaram apenas **nome, faixa (ícone), idade, localidade e turma** — saíram
  mensalidade, frequência, risco, plano, último treino e "aberto".
- **Ajustes → Cor de acento**: cada paleta agora é só **círculo + nome fantasia**
  (ícone em cima, nome embaixo, sem descrição) e entraram duas cores novas.
- **Faixa**: a **preta** voltou a ser preta de verdade (tecido #101114 no papel,
  #0a0b0d no escuro) com **ponteira vermelha** e graus brancos; e o bloco da
  ponteira foi **deslocado 15 unidades para a direita** em todas as faixas
  (o respiro interno dos graus e as medidas deles não mudaram).
- Na página Alunos (desktop) a coluna Faixa mostra **só o ícone** — saiu o texto
  "Branca 2º" ao lado.
- **Anel de ocupação (Hoje)**: o percentual passou a ser dimensionado pelo miolo
  do anel — em vez de 24px fixos, 15,1px no anel de 64px, centralizado no círculo.

### Paletas (nome fantasia)
| Chave | Nome | Cor |
| :--- | :--- | :--- |
| `vermelho` | **Brasa** | coral do tatame |
| `azul` | **Maré** | azul frio |
| `verde` | **Mata** | verde sobriedade |
| `roxo` | **Noite** | roxo presença |
| `amarelo` | **Ouro** *(novo)* | amarelo sol da tarde |
| `ciano` | **Sereia** *(novo)* | ciano água rasa |

---

## [3.0.7] — 2026-11-28

Barra do topo, avisos, logo e textura das barras (build de trabalho, não publicada).

### Alterado
- **Barra do topo (celular) sem o botão de Chamada.** O bloco à esquerda agora traz
  **Arandu** com a **versão em letras pequenas logo abaixo**; busca, tema e menu
  continuam à direita. No desktop a barra superior foi **removida por completo** —
  marca (com versão), busca e tema já vivem na sidebar, então a página começa
  direto no conteúdo.
- **Textura das barras agora é a arte enviada** (`uploads/image-18.png`): as ondas
  viraram máscara tileável por espelhamento (A|A′ nos dois eixos) e o app pinta a
  cor por cima com `--wave-line`, então a mesma arte serve no papel e no escuro.
  Sidebar no desktop (mais densa no pé) e topbar no celular (apagando à direita).
  Continua presa aos modos de Ajustes → Aparência (Suave / Sutil / Sem textura).
- **Faixa encostada na ponta**: a ponteira escura parte da extremidade esquerda
  (1,5% de respiro) e cresce para a direita com os graus — do 1º grau até o 6º da
  preta. O grau segue branco em todas as faixas.

### Corrigido
- **Ícone do menu centralizado e 15% maior** (17 → 19,6 px, traço mais longo no
  SVG): antes o desenho ficava deslocado dentro do botão.
- **Avisos (toast) respeitam o tema.** No escuro o fundo agora é escuro (#1e2229,
  texto claro); no papel continua tinta com texto creme. Saiu o fundo branco
  fixo que aparecia no tema escuro.
- **Ícone/logo do app carrega sempre**: a marca saiu do `<img> assets/icon-192.png`
  (que quebrava em preview e em HTML solto) e virou **SVG inline**; o favicon
  também é data-URI. As artes em `app/assets/` foram refeitas com a nova logo.
- **Novo logo**: disco creme com duas cristas de onda em tinta — mesma linguagem
  do tecido. Gerado por `tools/logo.py` em 512/192/180/maskable.
- **Ícone de "mensalidade em aberto" removido** da lateral das linhas de chamada;
  a informação continua no texto da linha.

---

## [3.0.6] — 2026-11-28

Textura de ondas nas barras e faixa corrigida (build de trabalho, não publicada).

### Adicionado
- **Textura de ondas de kimono nas barras.** Inspirada no tecido de `uploads/image-13.png`:
  fileiras de leques (seigaiha estilizado) desenhadas em SVG e embutidas como
  data-URI — `src/13-texture.js`, tile de 168×56, sem imagem externa e sem peso
  no HTML. Entra como detalhe na **sidebar** (desktop, mais densa no pé da barra)
  e na **topbar** (celular, apagando da esquerda para a direita), atrás do
  conteúdo e com máscara nas bordas.
- A onda segue a **mesma lógica da textura de fundo**: opacidade derivada de
  `--wave-depth` (0,12 papel · 0,10 escuro) × `--texture-opacity`, e responde aos
  mesmos modos de Ajustes → Aparência (Suave 100% · Sutil 45% · Sem textura 0).
- A cor da linha é resolvida em JS (`--wave-line`) e a camada é refeita quando o
  tema muda, porque imagem em data-URI não lê variável CSS.

### Corrigido
- **Ponteira da faixa agora fica à esquerda**, com os graus somando da esquerda
  para a direita (antes a leitura estava invertida).
- **O grau é sempre branco**, em todas as faixas: azul, marrom, roxa e preta
  mantêm o tecido na cor da graduação e a fita em creme. Na preta, a ponteira
  ganhou um carvão mais claro (`--belt-ponteira-preta`) para o bloco aparecer
  entre o corpo escuro e a fita branca.

---

## [3.0.5] — 2026-11-28

Calendário de frequência do mês, navegação mobile por botão de menu e faixa
refeita no padrão exato da imagem de referência (build de trabalho, não publicada).

### Adicionado
- **Calendário de frequência ao fim da página Frequência.** Grade do mês (seg → dom)
  com um quadrado por dia: dias de aula mostram o número de presenças e a
  intensidade da cor; dias sem aula ficam vazados; dias futuros ficam apagados;
  sábados e domingos sem turma não viram "falta". O cabeçalho resume o mês
  (presenças, dias de aula e média por dia) e a legenda explica os cinco estados
  (cheio · forte · morno · fraco · sem chamada / sem aula). Tocar num dia abre a
  chamada daquele dia; o dia em edição fica marcado.
- Escala de cor do calendário em tokens próprios (`--cal-*`), calculada a partir
  do acento do tema — os mesmos quatro tons no papel e no escuro.

### Alterado
- **Faixa refeita no padrão de `uploads/image-12.png`**, medido pixel a pixel na
  referência: corpo na cor do tecido, ponteira escura com **40%** da barra
  (x 42→91 de 120) e, dentro dela, **fitas de largura fixa com vãos de igual
  medida** (fita 5 e vão 5), começando sempre na mesma margem. A ponteira agora
  **cresce com o número de graus** — 1 grau = 1 fita, 4 graus = a ponteira cheia.
  Na faixa preta as fitas são vermelhas e a ponteira ganha mais dois lugares
  (5º e 6º grau). Saiu o "fio" solto antes da ponteira que existia na 3.0.4.
- `--belt-ponteira` mais escuro (#0d0f13 no papel, #08090c no escuro) para a
  ponteira se separar do corpo da faixa preta.
- **Navegação no celular: a barra inferior saiu.** O menu de páginas agora é um
  botão no canto superior direito da barra do topo que abre um submenu flutuante
  (`popover` nativo) com as 7 páginas, o badge do financeiro e o rodapé da base.
  No celular o submenu abre em **duas colunas** (cabe inteiro na tela, sem rolar);
  no desktop o botão não aparece — lá a sidebar continua. O submenu fecha ao
  navegar, ao tocar fora e com Esc.
- Limpeza: `--tabbar-h` removido dos tokens, `.main-inner` e FAB com respiro para
  a barra inferior de gestos (`safe-area-inset-bottom`).

### Corrigido
- Presenças contadas só para alunos do cadastro: o backup real traz ids legados
  em alguns dias de chamada (23/11 e 25/11), que apareciam como "presenças"
  fantasma no calendário e nos contadores do dia.

---

## [3.0.4] — 2026-11-28

Ícone de faixa redesenhado a partir da tabela oficial de graus e textura na diagonal
(build de trabalho, não publicada). *A faixa desta versão foi substituída em 3.0.5.*

### Alterado
- **Faixa redesenhada fiel à referência de graus e dimensões**: barra plana com
  contorno, corpo na cor da graduação e a **ponteira como um bloco escuro** no
  primeiro terço (preta nas faixas coloridas, **vermelha na faixa preta**), com os
  graus em **fitas de largura igual ao espaço entre elas** — 1 grau = 1 fita, 4
  graus = 7 colunas, 6 graus da preta = 11 colunas. Proporção do desenho em 7,2:1
  (a barra da referência é ~7:1), sem mais o look de "barrinha" curta.
- Faixa preta aceita **até 6 graus** (as demais seguem em 4), como na tabela.
- Toda faixa tem contorno (`--belt-outline`): antes a preta desaparecia no tema
  escuro e a branca no papel.
- **Textura do fundo agora renderiza na diagonal** (fios a 45° e −45°, cruzados) e a
  opacidade subiu 10%: 0,20 → **0,22** no papel e 0,16 → **0,176** no tema escuro.
- Na chamada a faixa ganhou escala correta (mantém a proporção do desenho em vez de
  esticar) e a descrição do aluno encurta no celular para ela respirar.

---

## [3.0.3] — 2026-11-28

Ajuste de textura e de leitura dos cartões (build de trabalho, não publicada).

### Alterado
- **Textura de fundo trocada por trama de tecido de kimono**, bem mais suave: fios
  horizontais e verticais de 3px (algodão) + irregularidade da fibra em ruído SVG
  (`feTurbulence`, 240px, sem padrão repetitivo). Opacidade caiu de 0,55 → **0,20**
  no papel e de 1,0 → **0,16** no tema escuro, com fios mais fracos.
- **Aparência ganhou "Textura de fundo"** com três intensidades — Suave (padrão),
  Sutil (quase imperceptível) e Sem textura (fundo liso) — persistidas em
  `localStorage` (`arandu.texture`).
- Halo de acento do fundo ficou mais discreto (6% e 3% no claro, 9% e 5% no escuro).

### Corrigido
- **Badge "sem base" cortava o texto do KPI** ("18 mensalidades pagas" quebrava em
  duas linhas apertadas): o rodapé do cartão agora usa `flex-wrap` com o selo em
  `white-space: nowrap`, então o texto flui por baixo sem ser esmagado.

---

## [3.0.2] — 2026-11-28

Primeira versão que roda **com o banco real do dojo** (build de trabalho, não
publicada): o backup de 28/11/2026 14:31 foi embutido como base inicial.

### Adicionado
- **Base real embutida** (`src/05-seed.js`): 21 alunos, 20 mensalidades, 6 dias de
  chamada e 300 eventos de log, no mesmo formato do backup exportado pelo app. Um
  navegador limpo abre já com os dados do dojo, não com a base fictícia.
- **Importar backup** em Ajustes (aceita JSON do 2.x e do 3.x), com normalização:
  remove presenças de alunos inexistentes (`demo-*`) e deduplica o log.
- Card "Fonte de dados" agora mostra o que é a base atual e oferece exportar,
  importar e conectar Supabase.
- `Stats.freqOf` **infere a aula dada** pelos dias de chamada registrados quando o
  backup não traz `sessionLog` — antes a ocupação e "alunos por aula" ficavam em 0.
- LTV e churn têm plano B para bases recém-importadas (sem série histórica).

### Alterado
- **Textura de fundo refeita**: tramado de kimono deu lugar a **fibra de carbono**
  (fios cruzados de 8px + reflexo diagonal), mais discreta e sem interferir na
  leitura. Tons próprios para papel e para o tema escuro.
- Menu lateral: o cartão do usuário mostra **Steven Primeiro · Desenvolvedor**,
  sem a faixa preta ao lado do cargo.
- Frequência abre no **dia com aula mais próximo** (hoje, se houver turma; senão o
  último dia com chamada) em vez de abrir num sábado vazio.
- "Média de receita" no gráfico considera só meses com movimento.

### Corrigido
- Churn aparecia 0% mesmo com aluno inativo na base (backup sem `statusDate`).
- LTV aparecia R$ 0 quando a série de churn era vazia.
- Cards de retenção e churn se contradiziam na mesma tela.
- "1 dias em atraso" → "1 dia em atraso".
- Guardas para bases antigas sem `visitors`/`sessionLog` (evitava erro de render).

---

## [3.0.1] — 2026-11-28

Correção de acabamento sobre a 3.0.0: o app ganhou paletas, textura de tecido,
faixa redesenhada, semana clicável na chamada, Treinos replanejado e a aba Lucros.

### Adicionado
- **Financeiro → Lucros**: balanço do mês (receita recebida × despesa confirmada),
  lucro final, **divisão 50/50** entre Anderson e Nicholas com o valor de cada sócio,
  indicador de conferência do cálculo e leitura de margem.
- **Aparência → 4 paletas de acento** (vermelho, azul, verde, roxo) com persistência
  em `localStorage` (`arandu.palette`) e aplicação imediata em todo o app.
- **Frequência → seletor da semana** (seg → dom): um toque troca o dia da chamada,
  com marcador de presenças, dias sem aula e dias futuros desabilitados; setas para
  navegar de semana em semana.
- **Treinos** replanejado: cards mostram as posições da aula; o formulário ganhou
  **seletor de posições do banco técnico** (filtro por família, contador, chips
  removíveis) e a sequência escolhida é salva no treino. Banco técnico mostra
  quantas vezes cada posição entrou em planos.
- **Textura de fundo** sutil inspirada no tramado do kimono (fios horizontais,
  verticais e diagonais) + halo de acento nos cantos; opacidade calibrada por tema.
- Tokens novos: `--belt-grau`, faixas de calor do mapa de coorte adaptadas ao tema.

### Alterado
- **Ícone de faixa redesenhado**: proporção de faixa dobrada (corpo 60% / ponteira
  40%), ponteira preta, sombra de virada, costura central e **graus como fitas
  brancas centradas, sem contorno**. Escala por altura sem deformar.
- **Faixa na chamada**: cada aluno agora tem a faixa ao lado da descrição,
  centralizada verticalmente na linha (e não colada à direita).
- Diálogo de equipe: o usuário logado é **Steven Primeiro · Desenvolvedor**.
- Diagnóstico: variação de receita abaixo de 0,5% deixa de virar manchete de
  "subiu/caiu" e passa a ser lida como **estável**.
- Ajustes: "Regras do dojo" deixou de duplicar os dias da semana.
- Grade fluida `.grid-cols` para cards de altura variável (Treinos, Relatórios).

### Corrigido
- **`undefined` no cartão "Alunos por aula"** (Frequência) — faltava `value` no KPI.
- **Espaçamento entre cards**: `.stack-*` usava `display:block` e anulava o `gap`;
  agora é `flex-direction: column` com gaps de 4 a 24px (Relatórios e Ajustes).
- Aba **Lucros** não renderizava: o encadeamento de templates do Financeiro tinha
  um ramo sem condição, quebrava a expressão e derrubava todo o JavaScript da página.
- Mapa de coorte: números ilegíveis nos tons claros (texto branco sobre rosa) →
  cor por nível de calor, legível nos dois temas.
- "Apoio de limpeza" classificado como *Salário* (inexistente na folha) → *Estrutura*.
- Plural do KPI "Atenção" ("1 alunos" → "1 aluno").

### Dados de demonstração (mudaram de propósito)
- Mensalidade padrão **R$ 70** (planos de 65 e 60 para trimestral/semestral).
- **20 adultos ativos + 7 kids ativos + 5 adultos inativos** (32 no total).
- Despesa recorrente: ~20 garrafões de 20L por mês (R$ 4 cada) — 72 no mês corrente.
- **Kimonos R$ 600 em 3× de R$ 200** (2 pagas, 1 em aberto).
- R$ 50 de material de limpeza e R$ 60 de material elétrico no mês corrente.
- Professores (**Anderson** e **Nicholas**) não têm salário: o lucro é dividido.
  **Steven Primeiro** é o desenvolvedor.

### Notas de migração
Nenhuma ação necessária. Quem já tem dados locais mantém a base salva em
`localStorage` (`arandu.db`); os dados de demonstração novos só aparecem em navegador
limpo. Para ver a base demo 3.0.1 num navegador já usado, apague a chave `arandu.db`
(DevTools → Application → Local Storage) ou use uma janela anônima.

---

## [3.0.0] — 2026-11-28

### Adicionado
- Módulo **Relatórios** próprio, com 5 abas: Visão geral, Retenção, Frequência,
  Financeiro e Alunos.
- Motor estatístico `Stats`: coortes M0–M12, retenção, churn, ARPU, LTV, runway,
  ponto de equilíbrio, projeção por regressão linear e risco de evasão ponderado.
- **Diagnóstico em linguagem natural** na página Hoje e nos Relatórios.
- **Mapa de presença** individual (16 semanas) na ficha do aluno.
- **Chamada em um toque**, com salvamento imediato e Desfazer.
- **Paleta de comandos** `⌘K` / `Ctrl+K`.
- Exportações CSV (alunos, financeiro, relatório) e backup JSON.
- PWA com `manifest`, atalhos de sistema e service worker com cache versionado.
- Tabelas viram **cartões** abaixo de 760px; paginação de 30 alunos.

### Alterado
- Novo design system "Tatame": papel quente + tinta, acento único de selo,
  tipografia serif editorial nos números. Contraste AA verificado nos dois temas.
- Navegação: sidebar com grupos Operação/Gestão no desktop e tab bar fixa na zona
  do polegar no celular (substitui o menu suspenso no topo).
- Relatórios saíram de dentro do Financeiro e ganharam página própria.

### Corrigido
- Regressão linear da projeção retornava inclinação zero (bug de índice).
- Classe CSS `.bar` (progresso) colidia com as barras dos gráficos SVG.
- Eixos com valores arbitrários (R$ 7.788) → escalas legíveis (R$ 7.500 / 5.000).
- Aluno recém-matriculado aparecia como risco alto de evasão.
- Apelidos duplicados na chamada → desambiguação automática.
- Gráfico de série vazia exibia eixo fantasma → estado vazio explicativo.
- `<head>` publicado não declarava `rel="manifest"` (PWA não instalava).
- Service worker pedia `./arandu.html` em vez de `./index.html` (404 no fallback).

### Notas de migração
- A base de dados mudou de esquema local para o motor `Stats` sobre `db`. A
  integração real com Supabase está no roadmap (3.1.0); esta build roda em modo
  demonstração determinístico.

---

## [2.90.19p] — anterior (legado)

Versão pública cloud-only recebida em `_legacy/v2.90.19p.html`.
Referência de comparação: `docs/README.md` §1.
