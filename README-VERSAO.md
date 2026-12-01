# Arandu — versão 3.3.31

**Data do release:** 01/12/2026
**Anterior:** 3.3.30
**Pacote:** `release/v3.3.31/` + `arandu-v3.3.31-release.zip`

**Tipo:** patch (+0,01) — correção crítica de navegação + indicador de conexão
**Arquivo principal:** `index.html`, um arquivo só
**Fonte:** `app/src/*.css` + `app/src/*.js` → gerado por `app/build.py`

## O que mudou

- **Navegação corrigida.** Clicar numa página mudava o `#hash` mas a tela não trocava; só o F5
  funcionava. O bloco que registra os cliques globais tinha ficado atrás de um `return` do boot
  (herança do login obrigatório da 3.3.29). Agora `registrarEventos()` roda na primeira linha do
  boot. Testado com clique real: 7/7 páginas no desktop e 7/7 no celular.
- **Indicador de conexão.** Nuvem com ponto de estado: na web, no rodapé da barra lateral acima do
  login (onde era a pill "base real"); no celular, à esquerda do botão de menu. Verde = ao vivo,
  âmbar = fila/reconectando, vermelho = sem sinal.
- **Sem codinomes.** As versões passam a se chamar só pelo número.

## O que sobe para o servidor

| Arquivo | Papel | Tamanho |
| :--- | :--- | ---: |
| `index.html` | **o app inteiro** | ~678 KB |
| `manifest.webmanifest` | instalável como PWA | 1,3 KB |
| `sw.js` | cache e fallback offline | 1,2 KB |
| `assets/icon-*.png` | ícones do PWA | ~1,1 MB |

## Validação

- `scripts/sweep.py`: 168 combinações, 0 falhas, 0 erros de console.
- `scripts/audit_html_ux.py`: **APROVADO**.
- Dois aparelhos logados ao mesmo tempo: presença marcada no desktop apareceu no celular
  (realtime ok); indicador mudou para "sem sinal" com a rede derrubada e voltou a "conectado" sozinho.
