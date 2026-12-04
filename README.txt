ARANDU — SISTEMA DO DOJO
versão 3.3.58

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

  index.html                         657.8 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.5 KB
  assets/icon-192.png                  4.6 KB
  assets/icon-512.png                 12.4 KB
  assets/icon-maskable-512.png        10.6 KB
  assets/apple-touch-icon.png          4.3 KB
  assets/equipe/anderson.png          44.8 KB
  assets/equipe/nicholas.png          44.3 KB
  assets/equipe/steven.png            51.6 KB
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
NESTA VERSÃO (3.3.58)
================================================================

- Tela de entrada mais limpa: Saíram a frase "Sistema do dojo · entre para abrir o painel" e o rótulo "Quem está entrando" — o título, os três retratos e o teclado já dizem o que fazer.
- Seleção sem borda: Antes, escolher a pessoa acendia duas molduras: uma no cartão e um anel fino em volta do retrato.

================================================================
VERSÕES RECENTES
================================================================

  3.3.58 · 2026-12-04
  3.3.57 · 2026-12-04
  3.3.56 · 2026-12-04
  3.3.55 · 2026-12-04
  3.3.54 · 2026-12-04

Histórico completo, versão por versão: com o autor do projeto.

Uso do Dojo Arandu.
