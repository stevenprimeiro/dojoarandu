ARANDU — SISTEMA DO DOJO
versão 3.3.35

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

  index.html                         687.4 KB
  manifest.webmanifest                 1.3 KB
  sw.js                                1.1 KB
  assets/icon-192.png                  4.7 KB
  assets/icon-512.png                 13.0 KB
  assets/icon-maskable-512.png         6.6 KB
  assets/apple-touch-icon.png          4.4 KB
  README.md                          (documentação)
  README.txt                         (a mesma, em texto puro)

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
NESTA VERSÃO (3.3.35)
================================================================

- Indicador de conexão sem halo: O ponto verde do indicador de nuvem perdeu o anel de brilho (box-shadow de 4px).
- Celular · tema saiu da barra e foi para o menu de páginas: O botão de tema não aparece mais na barra do topo no celular; na web ele continua na sidebar (a classe .desk-only-tema esconde só abaixo de 900px).

================================================================
VERSÕES RECENTES
================================================================

  3.3.35 · 2026-12-01
  3.3.34 · 2026-12-01
  3.3.33 · 2026-12-01
  3.3.32 · 2026-12-01
  3.3.31 · 2026-12-01

Histórico completo: docs/CHANGELOG.md no repositório.

================================================================
O QUE NÃO VAI PARA REPOSITÓRIO PÚBLICO
================================================================

- Backups JSON com dados de alunos (nome e telefone de menor).
- A chave secret / service_role do Supabase. O app usa só a publishable.
- .env, credenciais, exportações CSV com nomes e telefones.

Uso do Dojo Arandu.
