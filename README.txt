ARANDU — SISTEMA DO DOJO
versão 3.3.47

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

  index.html                         775.2 KB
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
NESTA VERSÃO (3.3.47)
================================================================

- Mensalidades · a tabela na ordem do caixa: A tabela de Mensalidades passou a ler da esquerda para a direita na ordem em que o dinheiro acontece: Aluno · Status · Vence · Confirmar · Pagamento · Valor.
- Status que fala a verdade: A etiqueta sem cobrança virou ativo — é o aluno em dia, com a mensalidade do mês já emitida e ainda em aberto.
- Mensalidade do mês novo já nasce aberta: Ao abrir o app, todo aluno em dia, que não é da equipe e não é bolsista, ganha a cobrança do mês corrente se ainda não tiver uma — vencimento no dia que ele escolheu no cadastro (1 a 28, padrão 10).
- Histórico financeiro · o mês por extenso: No histórico de cada aluno, a coluna do mês mostra o mês por extenso e, embaixo, o dia do vencimento: Dezembro · vence dia 10 de dezembro.
- Último treino · segue o relógio: O cartão Último treino agora respeita a hora: quando o treino de hoje já terminou e as turmas do dia estão confirmadas, é o de hoje que aparece — com o subtítulo hoje, 02/12.
- Último treino · a mesma cara do card Adulto: No tatame e Vs. treino anterior ficaram com a estética do cartão Adulto: fundo sólido, borda definida, número grande em 24px e o ponto vermelho do Adulto.
- Tela cheia · sem mensagens do sistema: Os avisos do navegador sobre a tela cheia saíram do caminho: nada de faixa de "instale o app", nada de convite para sair da tela cheia.

================================================================
VERSÕES RECENTES
================================================================

  3.3.47 · 2026-12-03
  3.3.46 · 2026-12-02
  3.3.45 · 2026-12-02
  3.3.44 · 2026-12-02
  3.3.43 · 2026-12-02

Histórico completo: CHANGELOG.md no repositório.

Uso do Dojo Arandu.
