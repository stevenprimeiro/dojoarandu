ARANDU — SISTEMA DO DOJO
versão 3.3.37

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

  index.html                         698.6 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.1 KB
  assets/icon-192.png                  4.7 KB
  assets/icon-512.png                 13.0 KB
  assets/icon-maskable-512.png         6.6 KB
  assets/apple-touch-icon.png          4.4 KB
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
NESTA VERSÃO (3.3.37)
================================================================

- Celular · menu de páginas no canto direito: O menu pousava no meio da tela porque o popover nativo abria com largura de encaixe: o right era ignorado e sobrava a centralização.
- Celular · tema saiu do menu de páginas: O item "Tema claro/escuro" não está mais no menu.
- Menu · alerta do Financeiro sempre vermelho: O contador de mensalidades em aberto usava o --neg do tema, que no escuro é um coral claro.
- Alunos · resumo da base acima de Nova matrícula: Um cartão novo no cabeçalho, antes dos botões: cadastrados, inativos, bolsistas, faixa azul, faixa branca e idade média — tudo contado do banco, sem número inventado.
- Alunos · filtros não empurram mais a página: O painel de filtros abria embaixo do botão e esticava o cabeçalho.
- Frequência · calendário com os pontos das turmas: O "?" dos dias futuros saiu.

================================================================
VERSÕES RECENTES
================================================================

  3.3.37 · 2026-12-01
  3.3.36 · 2026-12-01
  3.3.35 · 2026-12-01
  3.3.34 · 2026-12-01
  3.3.33 · 2026-12-01

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
