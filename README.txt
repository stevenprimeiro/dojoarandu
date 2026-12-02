ARANDU — SISTEMA DO DOJO
versão 3.3.42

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

  index.html                         737.1 KB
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
NESTA VERSÃO (3.3.42)
================================================================

- Login · PIN de 6 dígitos no lugar da senha: A porta de entrada não tem mais campo de senha à vista: é um teclado de PIN 1–9 com a estética do painel (tecla 0 e as funções Limpar e Apagar na última linha), seis bolinhas que acendem a cada….
- Financeiro · botão de despesa parcelada: A aba Parcelamentos ganhou o botão Nova despesa parcelada, que abre o mesmo formulário de despesa já com o campo de parcelas à mão.
- Financeiro · ficha da despesa: Clicar na linha de uma despesa (aba Despesas) abre a ficha da despesa, no desenho da ficha do aluno: resumo do valor, situação e tipo, o bloco de informações completo e, quando for parcelada, a….

================================================================
VERSÕES RECENTES
================================================================

  3.3.42 · 2026-12-01
  3.3.41 · 2026-12-01
  3.3.40 · 2026-12-01
  3.3.39 · 2026-12-01
  3.3.38 · 2026-12-01

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
