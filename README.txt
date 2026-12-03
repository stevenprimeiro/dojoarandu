ARANDU — SISTEMA DO DOJO
versão 3.3.51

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

  index.html                         796.2 KB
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
NESTA VERSÃO (3.3.51)
================================================================

- Tela cheia no celular, desde a senha: O app instalado voltou a ocupar a tela inteira — e agora antes da senha: a porta de entrada já nasce sem a barra do sistema e sem a barra de gestos.
- O campo que não aceitava digitação: Três causas foram fechadas: a busca de Alunos não redesenha mais o campo a cada tecla (redesenhava e o cursor morria no celular — agora o texto só é redesenhado quando muda, e o foco volta para o fim da linha); a troca de página não….
- Histórico financeiro no celular: Cada mês virou um cartão de verdade: mês e situação em cima, vencimento e valor numa linha, o botão de receber à direita — nada mais escapa da diagramação, e a tabela não rola para o lado.
- Fora o "pode adiantar": O texto solto abaixo do nome do aluno saiu do histórico: o subtítulo agora é só "mensalidade vence dia 10" e a possibilidade de pagar antes vive na própria linha do mês, com a conta do adiantamento.

================================================================
VERSÕES RECENTES
================================================================

  3.3.51 · 2026-12-03
  3.3.50 · 2026-12-03
  3.3.49 · 2026-12-03
  3.3.48 · 2026-12-03
  3.3.47 · 2026-12-03

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
