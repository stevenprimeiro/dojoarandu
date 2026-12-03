ARANDU — SISTEMA DO DOJO
versão 3.3.52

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

  index.html                         801.7 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.1 KB
  assets/icon-192.png                  4.6 KB
  assets/icon-512.png                 12.4 KB
  assets/icon-maskable-512.png        10.6 KB
  assets/apple-touch-icon.png          4.3 KB
  README.md                          (esta página, em Markdown)
  README.txt                         (a mesma, em texto puro)

O app é um arquivo só (index.html): o manifesto, o service worker e os
ícones existem para a instalação como app e o funcionamento offline.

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
NESTA VERSÃO (3.3.52)
================================================================

- O vencimento é do aluno, não do pagamento: Quem paga adiantado continuava com a data do pagamento no lugar do vencimento: um aluno com vencimento no dia 15 pagava no dia 2 e o histórico passava a dizer "vence 02/12". Agora o vencimento é sempre o dia que o aluno escolheu no….
- Histórico financeiro redesenhado: Cada mês é um cartão igual no celular e no computador: mês (com a etiqueta "agora" no mês em curso) e o que aconteceu com ele embaixo, valor e selo do status na linha seguinte, e a linha do tempo do vencimento ao pagamento — vence 15/12….
- Mensalidades: a coluna Aluno é o nome: O ícone com as iniciais saiu da tabela de mensalidades do mês — fica só o nome, com turma e plano embaixo, e a coluna encostou no começo da tabela (132 px no celular, 150 px na web).

================================================================
VERSÕES RECENTES
================================================================

  3.3.52 · 2026-12-03
  3.3.51 · 2026-12-03
  3.3.50 · 2026-12-03
  3.3.49 · 2026-12-03
  3.3.48 · 2026-12-03

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
