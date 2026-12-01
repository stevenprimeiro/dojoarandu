ARANDU — SISTEMA DO DOJO
versão 3.3.33

================================================================
O QUE É
================================================================

Gestão de um dojo de jiu-jitsu em um único arquivo HTML: chamada,
mensalidades, treinos, calendário e relatórios. A base fica no Supabase
e é compartilhada entre os três professores, ao vivo.

Sem instalação, sem build, sem CDN. Abre no navegador e, se quiser,
instala na tela inicial como app (PWA).

================================================================
O QUE SOBE PARA A PÁGINA (GitHub Pages) — só isto
================================================================

  index.html                         682.7 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.1 KB
  assets/icon-192.png                  4.7 KB
  assets/icon-512.png                 13.0 KB
  assets/icon-maskable-512.png         6.6 KB
  assets/apple-touch-icon.png          4.4 KB

Copie estes itens para a RAIZ do repositório. O manifest usa
start_url "./index.html" e o sw.js usa caminhos relativos: em subpasta,
os ícones e o cache quebram.

================================================================
COMO PUBLICAR
================================================================

1. Suba os arquivos acima na raiz do repositório (branch main).
2. Settings -> Pages -> Source: Deploy from a branch -> main / (root).
3. Abra https://SEU-USUARIO.github.io/SEU-REPO/
4. Depois de cada deploy, force a atualização: aba anônima, ou
   DevTools -> Application -> Service Workers -> Update, ou Ctrl+Shift+R.

O service worker pode servir o index.html antigo por algumas horas.
Se a tela não mudar depois do deploy, é isso: force a atualização.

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

================================================================
NESTA VERSÃO (3.3.33)
================================================================

- Corrigido · service worker que nunca registrava (offline/PWA): Segundo caso do mesmo padrão do 3.3.31: o navigator.serviceWorker.register('sw.js') vivia dentro do .then() de abrirPainelLogado(), que só existe quando o boot já começa com sessão válida.
- Pacote de publicação enxuto: O ZIP carregava documentação e duplicata a cada versão.
- Novo · README.txt em toda versão: make_release.py gera um README.txt em texto puro a cada deploy: o que é o app, a lista exata do que sobe com os tamanhos, como publicar na Pages, acesso, sincronia, as mudanças desta versão (lidas….

================================================================
VERSÕES RECENTES
================================================================

  3.3.33 · 2026-12-01
  3.3.32 · 2026-12-01
  3.3.31 · 2026-12-01
  3.3.30 · 2026-12-01
  3.3.29 · 2026-12-01

Histórico completo: docs/CHANGELOG.md no repositório.

================================================================
O QUE NÃO VAI PARA REPOSITÓRIO PÚBLICO
================================================================

- Backups JSON com dados de alunos (nome e telefone de menor).
- A chave secret / service_role do Supabase. O app usa só a publishable.
- .env, credenciais, exportações CSV com nomes e telefones.

Uso do Dojo Arandu.
