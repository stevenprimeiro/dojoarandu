ARANDU — SISTEMA DO DOJO
versão 3.3.56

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

  index.html                         652.3 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.5 KB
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
NESTA VERSÃO (3.3.56)
================================================================

- O espelho local não é fonte de verdade: Depois que a base saiu do arquivo, quem olhasse a tela "Alunos" desenhada antes da troca de página veria a base de outra sessão guardada no aparelho — um celular usado por dois professores mostrava nome e telefone do aluno do outro até….
- Sincronia sem trabalho dobrado: abrirPainelLogado() gerava as mensalidades do mês chamando saveDB() — que já refaz a fila e já grava o espelho — e logo em seguida gravava o espelho de novo.
- Um ouvinte de foco, não um por abertura: O visibilitychange que sobe a fila quando o app volta ao primeiro plano era registrado dentro de abrirPainelLogado().

================================================================
VERSÕES RECENTES
================================================================

  3.3.56 · 2026-12-04
  3.3.55 · 2026-12-04
  3.3.54 · 2026-12-04
  3.3.53 · 2026-12-03
  3.3.52 · 2026-12-03

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
