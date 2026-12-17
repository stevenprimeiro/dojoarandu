<div align="center">

# ⛩ Arandu · Sistema do Dojo

**Gestão completa de um dojo de jiu-jitsu em um único arquivo HTML.**
Chamada, mensalidades, treinos, calendário e relatórios — com a base compartilhada
entre os três professores, ao vivo.

`v4.0.56` · zero dependências externas · base no Supabase · abre offline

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
| **Versão** | 4.0.56 |
| **App** | `index.html` — arquivo autocontido, tudo embutido (CSS, JS, SVG, imagem da marca) · **sem base de dados dentro** |
| **Dependências externas** | **zero** — sem CDN, sem fonte externa, sem biblioteca de gráfico |
| **Usuários** | exatamente três: Nicholas, Anderson e Steven |
| **Base** | Supabase · projeto `dojoarandu` · Postgres + RLS fechado |
| **Offline** | o app abre com a base que está no próprio aparelho (o espelho local), marca "sem sinal" e o que for feito entra numa fila que sobe quando o sinal volta |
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

## As oito páginas

| Página | Para quê |
| :--- | :--- |
| **Hoje** | o dia em uma tela: turmas do dia, quem confirmou, pendências, o que fazer agora |
| **Alunos** | a base inteira — aluno, professor e parceiro, com faixa, idade, turma, mensalidade, frequência e risco de evasão explicado; o cartão de turmas (Total, Adulto, Kids) filtra a lista ao toque |
| **Visitas** | quem passou pelo dojo: origem, se voltou, se virou aluno; calendário do mês e ficha da visita com o botão **Matricular** |
| **Frequência** | a chamada em um toque (salva na hora, com Desfazer) e o calendário do mês com as barras de cada turma |
| **Treinos** | grade da semana, planejamento da aula por posições do banco técnico (7 famílias, 68 posições), rascunho e **Modo Tatame** — em testes, visível só para o Steven |
| **Financeiro** | 5 abas — mensalidades, despesas, parcelamentos, lucros (divisão entre os sócios) e comprovantes recebidos pelo WhatsApp |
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

O repositório publicado tem **cinco arquivos e uma pasta** — é tudo o que a página lê
para abrir. Os outros arquivos deste projeto (código-fonte em `app/src/`, script de
build, documentação, SQL do Supabase) **não vão para o repositório publicado**: ficam
só na pasta de trabalho, para gerar e versionar o app.

```
/
├── index.html                  ← O APP. Um arquivo, tudo dentro. É o que sobe.
├── manifest.webmanifest        ← instalação como app (nome, ícone, tela cheia)
├── sw.js                       ← cache/offline (o nome do cache carrega a versão)
├── assets/
│   ├── icon-192.png            ← ícone do PWA
│   ├── icon-512.png            ← ícone do PWA em alta
│   ├── icon-maskable-512.png   ← ícone para Android (recorte do sistema)
│   ├── apple-touch-icon.png    ← ícone no iOS
│   ├── bars-waves.webp         ← textura das ondas de kimono (usada nas barras)
│   ├── logo/                   ← artes originais da logo animada na tela de entrada
│   │   ├── portal.png
│   │   ├── nuvem-1.png
│   │   └── nuvem-2.png
│   └── equipe/                 ← retrato de cada professor na tela de entrada
│       ├── nicholas-tinta-branca.png   ├── nicholas-tinta-preta.png
│       ├── anderson-tinta-branca.png   ├── anderson-tinta-preta.png
│       ├── steven-tinta-branca.png     └── steven-tinta-preta.png
├── README.md                   ← esta página (Markdown)
└── README.txt                  ← a mesma página em texto puro
```

Nada aqui é editado à mão no repositório: `index.html` é gerado por `app/build.py` a
partir de `app/src/`, e o pacote inteiro sai de `tools/make_release.py` em um ZIP
(**19 arquivos, cerca de 3,2 MB**) com prefixo `arandu-v<versão>/`.

---

## Como é feito

Um único arquivo, gerado a partir de `app/src/` (CSS, JS e a textura em data-URI)
por `app/build.py`: nada é editado à mão no `index.html` publicado. O que sobe para
o repositório é só o pacote de release — os seis itens da árvore acima, sem
documentação interna, sem SQL e sem base de dados.

Antes de fechar versão, o código passa por quatro provas: dez suítes em node
(158 verificações — caixa, fila, comprovante, visitas, parcelamento, localidade,
virada do dia, modo offline, botões e teclado dos controles SVG), um script que audita semântica, viewport e
acessibilidade do HTML, uma varredura de tela × tema × paleta conferindo o console e
`node --check` em cada módulo.

---

## Histórico

| Versão | O que trouxe |
| :--- | :--- |
| **3.3.97** | textura na barra superior móvel restaurada; órbita vermelha no botão Fazer chamada; botões de confirmação vazados pela cor de cada turma; calendários ajustados sem rolagem lateral |
| **3.3.96** | chamada permite confirmar aula extra Kids às terças e quintas sem alterar a grade recorrente |
| **3.3.95** | textura removida do modo celular; barra superior fixa ao viewport e estável durante a rolagem, com respeito à área segura |
| **3.3.94** | login ajustado a telas estreitas, carrossel infinito, onda de carregamento somente nas bolinhas do PIN e melhorias de ergonomia |
| **3.3.93** | ergonomia e acessibilidade: alvos de 44 px, foco visível, estados de seleção anunciados e histórico financeiro operável por teclado |
| **3.3.92** | nova arte da logo aplicada à tela de entrada, splash, cabeçalho, favicon e ícones PWA, com transparência e área segura para o ícone maskable |
| **3.3.91** | destaques da tela de login fixos no laranja-vermelho `#fd341d` da logo; o restante do app mantém a paleta escolhida |
| **3.3.90** | botão Fazer chamada da tela inicial corrigido; ações `data-act` cobertas e nós SVG do mapa técnico passam a aceitar Enter/Espaço |
| **3.3.89** | imagem oficial agora com fundo transparente; traços pretos preservados em login, splash, interface e ícones PWA |
| **3.3.88** | marca oficial fixa, sem seguir tema ou paleta; imagem na tela de entrada, splash, favicon e ícones PWA |
| **3.3.87** | checagem profunda (R112): **abre sem sinal** (lê o espelho do aparelho) e a sessão continua valendo sem rede; cortesia (valor zero) deixa de virar dívida; o pagamento parcial aparece na tabela de Mensalidades; valor combinado no mês não é sobrescrito; quitar tudo pede confirmação; o app aberto de um dia para o outro acerta o "hoje" e gera a cobrança do mês novo; contraste do verde neon no tema claro; nomes escapados no HTML. Junta: **localidade nas visitas**, **autocompletar de localidade** e **verde neon como cor padrão** |
| 3.3.86 | terceira revisão Ponytail aplicada (18 achados): a visita passa a subir origem, "virou aluno" e vínculo com o aluno; turma da visita no lugar certo; restaurar backup volta a subir para o servidor; comprovante e formulários com trava de duplo toque; índice único de cobrança em aberto por aluno/mês; badge de inadimplência sempre no DOM; "Sair da conta" de volta; senhas de teste fora do repositório; parcelamento de despesa persistido no servidor |
| **3.3.85** | revisão Ponytail 1 e 2: o caixa multiplica a despesa pela quantidade (R$ 238 no mês em vez de R$ 94), valor com vírgula deixa de virar zero, fila da nuvem que travava no primeiro erro, vencimento 29–31 normalizado para 1–28, status Isento fora do código |
| **3.3.84** | leitura de código: ordenação por mensalidade, fila da nuvem que travava no primeiro erro, vencimento 29–31 sem cobrança, cor do indicador de variação, área segura no celular; código e CSS mortos removidos |
| **3.3.83** | varredura de integridade: treino salvo não derrubava a folha nem deixava de aparecer na próxima abertura, lista de treinos estável entre recargas e código da página antiga de treinos removido |
| **3.3.82** | página **Treinos** refeita: grade da semana com arquitetura da aula por blocos, radar de equilíbrio curricular, mapa técnico em SVG, banco técnico com rascunho de aula e **Modo Tatame** (cronômetro de rounds com a sequência na tela) |
| **3.3.81** | botão **Matricular** na ficha da visita (a visita vira aluno com nome, telefone, turma e observação e conta como convertida) e a tabela de alunos abre com todos os cadastros, todas as turmas, ativos e inativos, sem corte de 30 linhas |
| **3.3.80** | ficha da visita: clicar na linha abre a visita para ler e editar (nome, telefone, como chegou, dia, turma, observação e "virou aluno"), calendário do mês na página Visitas e o card de visitas no fim da página Alunos |
| **3.3.79** | visitas com observação e página própria: card de visitas abaixo da tabela de alunos, página Visitas com visitas do mês, quantas voltaram e quantas viraram aluno, e campo de observação no cadastro da visita |
| **3.3.78** | mensagem de cobrança sem a linha de separador entre o Pix e o encerramento |
| **3.3.77** | texto da cobrança no formato do dojo: agradecimento do mês, o dia de vencimento da ficha, resumo em lista, Pix e encerramento |
| **3.3.76** | mensagem de cobrança reativa: "Oss" para o aluno e "Olá" para o responsável do aluno de menor, com as mensalidades em lista, total, Pix do dojo e mensagem de encerramento |
| **3.3.75** | digitação que não se perde: linha das mensalidades não abre mais o histórico por cima do campo de valor, data aceita teclado (dd/mm/aaaa) além do calendário, Enter salva a folha e valor com vírgula (45,50) é entendido |
| **3.3.74** | ficha do aluno com o botão **Financeiro**, edição de um pagamento já feito (valor, data, forma e comprovante anexado), **Lançar pagamento** ao lado de Lançar despesa e o mesmo aluno/mês não gera cobrança duplicada |
| **3.3.73** | a cobrança do mês puxa o valor da ficha do aluno: desconto no cadastro (mãe que paga junto com o filho) chega na mensalidade em aberto — inclusive na que já estava lançada — e o pagamento confirmado não se mexe |
| **3.3.68** | o terceiro retrato da equipe passa de dragão para tigre, na mesma pintura de tinta |
| **3.3.67** | dragão de volta à posição frontal e os respingos de tinta fora das três artes |
| **3.3.66** | dragão refeito na referência de pincel: cabeça em três quartos, bigodes em espiral, sem chifres |
| **3.3.65** | a versão clara dos retratos passa a ser o negativo da escura (um desenho só) e o dragão perde os chifres |
| **3.3.64** | retratos da equipe em pintura de tinta (sumi-ê): tinta branca no tema escuro e preta no claro, trocando pelo CSS |
| **3.3.63** | o cartão Quem está usando passa a mostrar o retrato da equipe no lugar da inicial, com o papel embaixo do nome |
| **3.3.62** | a mensagem de leitura negada mostra o motivo cru do banco e manda verificar, em vez de adivinhar o conserto; requisição negada passa a aparecer no console |
| **3.3.61** | a mensagem de leitura negada aponta o arquivo de conserto do 3b (`docs/supabase-conserto-3b.sql`) em vez do passo 4 inteiro |
| **3.3.60** | cabeça da águia refeita sem o leque de penas — o retrato parou de sair achatado ao lado do lobo e do dragão |
| **3.3.59** | retratos da equipe soltos na tela de entrada — sem círculo, sem corte e 20% maiores, com a escolha acesa na própria arte |
| **3.3.58** | tela de entrada sem as duas frases de instrução, retratos 30% maiores e seleção sem borda — a escolha aparece só no disco atrás do retrato |
| **3.3.57** | login não entra mais em laço quando o banco recusa a leitura — a mensagem fica na tela com o motivo exato e botão de copiar — e a porta de entrada ganha os avatares da equipe (lobo, águia e dragão de frente) |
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

O histórico completo, versão por versão, fica com o autor do projeto (fora do repositório publicado).

---

## Licença

Uso do Dojo Arandu. O repositório publicado não inclui o arquivo de licença;
pedidos de uso vão para o autor do projeto.

<div align="center">

⛩ **Arandu** · o caminho se faz treinando

</div>
