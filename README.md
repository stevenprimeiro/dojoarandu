<div align="center">

# ⛩ Arandu · Sistema do Dojo

**Gestão completa de um dojo de jiu-jitsu em um único arquivo HTML.**
Chamada, mensalidades, treinos, calendário e relatórios — com a base compartilhada
entre os três professores, ao vivo.

`v3.3.35` · 678 KB · zero dependências · funciona offline

</div>

---

## O que é

O Arandu é o sistema de operação do **Dojo Arandu**: um app que o professor abre no
celular, no tatame, entre uma demonstração e outra. Não tem instalação, não tem
servidor de aplicação, não tem build na máquina de quem usa — é **um `index.html`**
que abre no navegador e, se quiser, instala como app na tela inicial.

Os dados ficam no **Supabase** (Postgres + Auth). Os três professores entram com a
própria conta e veem a mesma base: quando um marca presença, o outro vê o nome mudar
de estado **sem recarregar a página**.

| | |
| :--- | :--- |
| **Versão** | 3.3.35 |
| **App** | `index.html` — 678 KB, tudo embutido (CSS, JS, SVG, ícones) |
| **Dependências externas** | **zero** — sem CDN, sem fonte externa, sem biblioteca de gráfico |
| **Usuários** | exatamente três: Nicholas, Anderson e Steven |
| **Base** | Supabase · projeto `dojoarandu` · Postgres + RLS fechado |
| **Offline** | abre e opera; as mudanças entram numa fila e sobem quando o sinal volta |

---

## Como abrir

**Publicado (GitHub Pages):** `https://SEU-USUARIO.github.io/arandu/`
→ abre na tela de entrada, pede só a senha do usuário escolhido.

**No computador:** `index.html` aberto direto no navegador funciona para navegar e
testar. Para a base compartilhada e a atualização ao vivo valerem, sirva por
`http://` ou `https://` — é o que o Pages faz.

**No celular:** abra o endereço publicado e use *Adicionar à tela inicial*. O
`manifest.webmanifest` já traz ícone, cor e nome; o `sw.js` guarda a casca para abrir offline.

---

## As sete páginas

| Página | Para quê |
| :--- | :--- |
| **Hoje** | o dia em uma tela: turmas do dia, quem confirmou, pendências, o que fazer agora |
| **Alunos** | a base inteira — faixa, idade, turma, mensalidade, frequência, risco de evasão explicado |
| **Frequência** | a chamada em um toque (salva na hora, com Desfazer), calendário do mês com calor em borda |
| **Treinos** | planejamento da aula por posições do banco técnico (7 famílias, 68 posições) |
| **Financeiro** | mensalidades, despesas, inadimplência e a divisão 50/50 entre os dois professores-sócios |
| **Relatórios** | coortes de retenção, churn, LTV, ponto de equilíbrio, projeção e diagnóstico em texto |
| **Ajustes** | tema, acento, textura, ordem dos cartões e **Fonte de dados** (sincronia, backup) |

No celular a navegação é um menu flutuante no canto superior direito — sempre
centralizado na tela, em duas colunas.

---

## Acesso

O app abre na **porta de entrada**: três nomes, um campo de senha, nada mais.
Não existe cadastro público, não existe "entrar como visitante" e **`admin` não existe**.
As senhas vivem no Supabase Auth (e-mail interno `nome@dojoarandu.local`), nunca no
código nem neste repositório.

O nome de quem entrou aparece na saudação, no cartão *Fonte de dados* e no rodapé
do menu; o botão **Sair da conta** encerra a sessão e volta para a porta.

---

## Como os dados viajam

```
        celular do Anderson                    notebook do Nicholas
                │                                     │
        ┌───────┴────────┐                    ┌───────┴────────┐
        │  base local    │◄── realtime ──────►│  base local    │
        │  (localStorage)│      WebSocket     │  (localStorage)│
        └───────┬────────┘                    └───────┬────────┘
                └──────────►  Supabase  ◄─────────────┘
                        (Postgres + RLS + Auth)
```

- **Toda alteração sobe na hora.** Presença, mensalidade, aluno, visita, treino.
- **Sem sinal, nada se perde:** a mudança entra numa fila no aparelho e é enviada
  quando a conexão volta (inclusive ao voltar para a aba). O selo
  `● tudo salvo` / `● 1 alteração esperando sinal` mostra o estado.
- **Ao vivo:** o app assina o realtime do Supabase. O que chega do servidor é
  aplicado na tela e **não** volta para a fila — sem eco entre os aparelhos.
  Queda de rede não é problema: reconecta sozinho (1s → 30s de espera).
- **Segurança:** RLS ligado nas seis tabelas, `anon` revogado, só `authenticated`
  lê e escreve. `updated_at` é carimbado por trigger no servidor; `updated_by`
  registra o autor de cada linha.

---

## Publicar no GitHub Pages

Só estes itens são **runtime**. Copie para a **raiz** do repositório:

```
index.html               ← o app inteiro (682 KB)
manifest.webmanifest
sw.js
assets/icon-192.png
assets/icon-512.png
assets/icon-maskable-512.png
assets/apple-touch-icon.png
README.txt               ← a página do projeto em texto puro
```

Depois:

1. **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**
2. Espere o build e abra `https://SEU-USUARIO.github.io/arandu/`
3. **Force a atualização** depois de cada deploy: aba anônima, ou
   DevTools → Application → Service Workers → *Update*, ou `Ctrl+Shift+R`.

> **O app tem que estar na raiz.** O `manifest` usa `start_url: "./index.html"` e o
> `sw.js` usa caminhos relativos. Em subpasta, ícones e cache quebram.

O passo a passo detalhado, com os três caminhos de publicação (repo novo, repo
existente, upload pelo navegador), está em **[`README.txt`](README.txt)**
— e, dentro do pacote de release, no **`README.txt`**.

### O que não vai para repositório público

- Backups JSON com dados de alunos (`arandu-backup-*.json`) — nome e telefone de menor.
- A chave `secret` / `service_role` do Supabase. O app só usa a **publishable**.
- `.env`, credenciais, exportações CSV.

---

## Estrutura deste repositório

```
/
├── index.html                  ← O APP (gerado; não editar à mão)
├── manifest.webmanifest        ← instalação como app
├── sw.js                       ← cache/offline (o nome do cache carrega a versão)
├── assets/                     ← ícones do PWA
├── app/
│   ├── src/                    ← CÓDIGO-FONTE: 16 arquivos (CSS, JS, textura)
│   ├── build.py                ← gera o index.html único a partir de src/
│   ├── release-meta.json       ← versão, codename, canal
│   └── shots/                  ← capturas das validações
├── docs/
│   ├── CHANGELOG.md            ← histórico versão por versão
│   ├── README.md               ← guia técnico (design system, motor de dados, faixa)
│   ├── publicar-no-github.md   ← publicação na Pages, passo a passo
│   ├── sincronia-supabase.md   ← como a base compartilhada funciona
│   └── supabase-*.sql          ← scripts de provisionamento (tabelas, RLS, autoria)
├── release/                    ← pacotes publicáveis, um por versão + zip
├── scripts/                    ← sweep de UI (168 combinações) e auditoria de acessibilidade
└── tools/                      ← empacotador de release, capturas, teste de realtime
```

---

## Desenvolvimento

```bash
python3 app/build.py                 # gera app/arandu.html a partir de app/src/
python3 scripts/sweep.py             # 168 combinações de tela × tema × paleta, com console limpo
python3 scripts/audit_html_ux.py app/arandu.html    # semântica, viewport, acessibilidade
python3 tools/make_release.py 3.3.30  # cria release/v3.3.30/ + zip + checksums
```

O ciclo é sempre esse: **fonte → arquivo único → pacote**. O pacote é autossuficiente
e validado por SHA-256 antes de fechar.

Para testar sem rede e sem login: abra `arandu.html?verificacao=1` — usa a base local
de demonstração. É o modo que o `sweep.py` percorre.

---

## Decisões de design

- **A marca é um torii**, fundo preto, detalhe no acento. A abertura é preta e
  caprichada — a primeira impressão é do dojo, não de um formulário.
- **Seis acentos** (Brasa, Maré, Mata, Noite, Ouro, Sereia), todos com o mesmo
  matiz preservado em tema claro e escuro.
- **Cores financeiras e de turma são fixas:** receita verde, despesa azul,
  Adulto vermelho, Kids azul. Cor aqui é informação, não enfeite.
- **Textura de kimono** na diagonal, com slider de 0 a 100 (padrão no máximo,
  "Suave" no meio, 0 = liso). A onda da lateral é a arte enviada, recortada e
  emendada por espelhamento.
- **No escuro, neon discreto:** acende em 3s, só no brilho de fundo, nunca muda a
  cor da borda. No claro, sombra preta a 45° que escurece no hover.
- **A faixa é desenhada**, não é emoji: ponteira à esquerda, graus como fitas
  brancas de largura fixa, e a ponteira é que se alarga com o número de graus.
- **Cartões arrastáveis** (só na web), com a ordem salva por página.
- **Zero número inventado na interface:** todo valor sai de um registro do banco.
  Recém-matriculado nunca aparece como risco alto — ele ainda não teve chance.

---

## Limites conhecidos

- **Realtime depende de WebSocket.** Em rede ruim ele cai e volta; durante a queda
  o app segue funcionando na base local e enfileirando as mudanças.
- **Sem sinal desde a primeira abertura**, o app não tem o que mostrar: ele precisa
  de uma sessão ao menos uma vez para baixar a base.
- **O ponto da nuvem diz o estado real**, não um rótulo fixo: verde é base
  compartilhada ao vivo, âmbar é fila/reconexão, vermelho é sem sinal.
- **Três usuários fixos.** Criar ou remover professor é feito no painel do Supabase
  (o cadastro público está desligado de propósito).
- **Repositório público, dados privados.** O código pode ser aberto; o banco não.
  Nunca suba backup com dados de aluno.

---

## Histórico

| Versão | O que trouxe |
| :--- | :--- |
| **3.3.35** | indicador de conexão sem halo e tema movido para o menu de páginas no celular |
| 3.3.34 | ordenação de Alunos e da chamada por graduação, calendário com "?" nos dias futuros, faixa sem contorno, menu 30% mais estreito e README em .md + .txt no pacote |
| 3.3.33 | service worker registrado de verdade (offline/PWA), pacote de publicação enxuto (224 KB) e README.txt em toda versão |
| 3.3.32 | celular: faixa do aluno na linha do nome, menu de páginas em uma coluna, tonalidade em três colunas, filtros compactos e sem Exportar CSV |
| 3.3.31 | navegação destravada depois do login (clique em página mudava a URL mas não abria) e indicador de conexão em nuvem no lugar da pill "base real" |
| 3.3.30 | realtime entre os aparelhos: mudança de um professor aparece no outro sem recarregar, com reconexão automática e sem eco |
| 3.3.29 | login obrigatório no Supabase Auth, base compartilhada, fila offline e selo de sincronia |
| 3.3.28 | documento de atualização de cadastro e matrícula pelo app |
| 3.3.20–27 | calendário, cartões arrastáveis, sombras, menu central, alinhamentos mobile |

O histórico completo, versão por versão, está em **[`README.txt`](README.txt)**.

---

## Licença

Uso do Dojo Arandu. Detalhes em [`LICENSE`](LICENSE).

<div align="center">

⛩ **Arandu** · o caminho se faz treinando

</div>
