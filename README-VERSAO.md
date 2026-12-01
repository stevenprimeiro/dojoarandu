# Arandu — versão 3.0.1 "Tatame"

**Data do release:** 28/11/2026
**Anterior:** 3.0.0 (mesma base, primeiro pacote público do Tatame)
**Pacote:** `release/v3.0.1/` + `arandu-v3.0.1-release.zip`

**Tipo:** correção de acabamento (+0,01) sobre a 3.0.0 — sem mudança de arquitetura
**Arquivo principal:** `index.html` (o `arandu-v3.0.1.html` é a cópia portátil)
**Fonte:** `app/src/*.css` + `app/src/*.js` → gerado por `app/build.py`

## Resumo deste deploy

- **Aparência com 4 paletas** (vermelho, azul, verde, roxo), persistidas em
  `localStorage`. O acento deriva de uma semente RGB via `color-mix()`, então trocar
  de paleta recolore o app inteiro de uma vez.
- **Textura de fundo** sutil: tramado de kimono (fios horizontais, verticais e
  diagonais) + halo de acento. Fica atrás do app, com `pointer-events: none`.
- **Ícone de faixa refeito**: proporção de faixa dobrada, ponteira preta, costura,
  sombra de virada e graus como fitas claras centradas, **sem contorno**.
- **Frequência com seletor da semana** (seg→dom), indicador de presenças por dia,
  dias sem aula e futuros desabilitados.
- **Chamada com a faixa ao lado do nome**, centralizada na vertical.
- **Treinos replanejado**: planejamento por posições do banco técnico (7 famílias,
  68 posições), com sequência em chips, contador e uso por posição na aba técnica.
- **Financeiro → Lucros**: balanço do mês, lucro final e divisão 50/50 entre os dois
  professores-sócios (Anderson e Nicholas), com conferência do cálculo.
- **Base demo nova**: mensalidade R$ 70; 20 adultos ativos + 7 kids + 5 inativos;
  água ~20 garrafões × R$ 4; kimonos R$ 600 em 3× (2 pagas); R$ 50 de limpeza e
  R$ 60 de material elétrico. Equipe: Anderson e Nicholas (professores) e
  Steven Primeiro (desenvolvedor).

## Correções

- `undefined` no cartão "Alunos por aula".
- Espaçamento entre cards em Relatórios e Ajustes (`.stack-*` com `display:block`
  anulava o `gap`).
- Aba Lucros não renderizava (ramo de template sem condição quebrava o JS da página).
- Mapa de coorte ilegível nos tons médios (texto branco sobre rosa) e com cantos
  vazados no escuro.
- Diagnóstico "receita subiu 0%" → agora "receita estável" abaixo de 0,5%.
- "Apoio de limpeza" classificado como Salário → Estrutura.
- Plural do KPI "Atenção" ("1 alunos").

## Verificação

Ver `VALIDACAO-v3.0.1.md` (comandos, resultados e o que **não** foi testado) e
`ROADMAP.md` (integração Supabase e próximos passos).
