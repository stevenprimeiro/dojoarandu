ARANDU — SISTEMA DO DOJO
versão 3.3.84

================================================================
O QUE É
================================================================

Gestão de um dojo de jiu-jitsu em um único arquivo HTML: chamada,
mensalidades, treinos, calendário e relatórios. A base fica no Supabase
e é compartilhada entre os três professores, ao vivo.

Sem instalação, sem build, sem CDN. Abre no navegador e, se quiser,
instala na tela inicial como app (PWA).

================================================================
CONTEÚDO DO PACOTE
================================================================

  index.html                         818.1 KB
  manifest.webmanifest                 1.7 KB
  sw.js                                3.6 KB
  assets/icon-192.png                  4.6 KB
  assets/icon-512.png                 12.4 KB
  assets/icon-maskable-512.png        10.6 KB
  assets/apple-touch-icon.png          4.3 KB
  assets/equipe/anderson-tinta-branca.png    23.2 KB
  assets/equipe/anderson-tinta-preta.png    19.4 KB
  assets/equipe/nicholas-tinta-branca.png    24.4 KB
  assets/equipe/nicholas-tinta-preta.png    20.9 KB
  assets/equipe/steven-tinta-branca.png    24.5 KB
  assets/equipe/steven-tinta-preta.png    21.1 KB
  README.md                          (esta página, em Markdown)
  README.txt                         (a mesma, em texto puro)

O app é um arquivo só (index.html): o manifesto, o service worker e os
ícones existem para a instalação como app e o funcionamento offline.

================================================================
ESTRUTURA DO REPOSITÓRIO PUBLICADO
================================================================

  /
  |-- index.html                O APP. Um arquivo, tudo dentro. É o que sobe.
  |-- manifest.webmanifest      instalação como app (nome, ícone, tela cheia)
  |-- sw.js                     cache/offline (o nome do cache tem a versão)
  |-- assets/
  |   |-- icon-192.png          ícone do PWA
  |   |-- icon-512.png          ícone do PWA em alta
  |   |-- icon-maskable-512.png ícone para Android (recorte do sistema)
  |   |-- apple-touch-icon.png  ícone no iOS
  |   `-- equipe/               retrato de cada professor na tela de entrada
  |       |-- nicholas.png
  |       |-- anderson.png
  |       `-- steven.png
  |-- README.md                 esta página (Markdown)
  `-- README.txt                a mesma página em texto puro

Cinco arquivos e uma pasta: é tudo o que a página lê para abrir. O
código-fonte (app/src/), o script de build, a documentação interna e o
SQL do Supabase ficam na pasta de trabalho, fora do repositório.

================================================================
AS SETE PÁGINAS
================================================================

  Hoje        o dia em uma tela: turmas, quem confirmou, pendências
  Alunos      faixa, idade, turma, mensalidade, frequência, risco
  Frequência  chamada em um toque e calendário do mês
  Treinos     planejamento por posições do banco técnico
  Financeiro  mensalidades, despesas, inadimplência e a divisão 50/50
  Relatórios  coortes, churn, LTV, equilíbrio, projeção e diagnóstico
  Ajustes     tema, acento, textura, ordem dos cartões e fonte de dados

================================================================
ACESSO
================================================================

O app abre na porta de entrada e pede só a senha do usuário escolhido.
São três, fixos: Nicholas, Anderson e Steven.
Não existe cadastro público e não existe usuário admin.

================================================================
DADOS E SINCRONIA
================================================================

- Toda alteração sobe para o Supabase na hora.
- Sem sinal, a mudança entra numa fila no aparelho e sobe quando o sinal
  volta. Nada se perde. O indicador de nuvem mostra o estado.
- Ao vivo: o que um professor faz aparece no aparelho do outro sem
  recarregar. Queda de rede reconecta sozinho.
- RLS ligado nas seis tabelas; só usuário autenticado lê e escreve.
- A base tem dado de menor: fica no servidor e em backup do dojo, nunca
  no repositório. O app usa só a chave pública do Supabase.

================================================================
NESTA VERSÃO (3.3.84)
================================================================

- Leitura de código: Revisão linha a linha dos 14 módulos, com linter (ESLint, regras de erro) e o app rodando de verdade: 272 ações de interface clicadas uma por uma e as 64 telas possíveis conferidas.
- Limpeza: Código morto removido: loadDB/baseVazia (o espelho local do banco de alunos não é mais usado), entrarComo, enfileirar, equipeOf, explicacaoAdiantada, sessoesAbertas, waveLayer, niceMax, plotH, AMOSTRA_COR, GRUPO_COR, COL_INVERT,….

================================================================
VERSÕES RECENTES
================================================================

  3.3.84 · 2026-12-12
  3.3.83 · 2026-12-12
  3.3.82 · 2026-12-12
  3.3.81 · 2026-12-11
  3.3.80 · 2026-12-11

Histórico completo, versão por versão: com o autor do projeto.

Uso do Dojo Arandu.
