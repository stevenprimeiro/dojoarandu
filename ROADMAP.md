# ROADMAP · Arandu 3.0.1 → 3.1

O que está pronto, o que é decisão sua e o que é engenharia de integração.

---

## Pronto nesta build (3.0.1)

- [x] Shell novo: sidebar (Operação/Gestão) + tab bar mobile na zona do polegar
- [x] Design system "Tatame": tokens, 2 temas, tipografia editorial, contraste AA
- [x] **4 paletas de acento** persistidas (vermelho, azul, verde, roxo)
- [x] Textura sutil de tramado de kimono no fundo, com halo de acento
- [x] Ícone de faixa refeito (ponteira preta, graus sem contorno, escala por altura)
- [x] Frequência com **seletor da semana** seg→dom e faixa ao lado do nome na chamada
- [x] **Treinos por posições** do banco técnico (7 famílias, 68 posições)
- [x] Financeiro com aba **Lucros** e divisão 50/50 entre os sócios
- [x] Página **Hoje** orientada a ação (agenda, leitura do mês, pendências, ranking)
- [x] **Alunos**: busca, 8 filtros, 4 ordenações, paginação, tabela→cartões no mobile
- [x] **Ficha do aluno**: frequência 90d, mapa de presença 16 semanas, mensalidades, contato, risco
- [x] **Chamada**: toque-para-salvar, visitas, perfil da semana, histórico
- [x] **Treinos**: planejados / realizados / banco técnico (68 posições em 7 famílias)
- [x] **Financeiro**: mensalidades, despesas, parcelamentos, régua de cobrança, recebido por forma
- [x] **Relatórios**: 5 abas — visão geral, retenção (coortes M0–M12, LTV, churn), frequência
      (ocupação, perfil semanal, sumidos), financeiro (break-even, projeção, mix), alunos (faixas,
      localidade, mapa de risco)
- [x] **Ajustes**: fonte de dados, aparência, backup, regras do dojo, sobre
- [x] Exportações CSV (alunos, financeiro, relatório) + backup JSON
- [x] Paleta de comandos ⌘K / Ctrl+K
- [x] PWA: manifest com atalhos, service worker network-first, ícones maskable
- [x] Auditoria do kit aprovada, zero erro de console, zero rolagem horizontal

---

## 3.1 · Integração real com o Supabase (prioridade 1)

O motor `Stats` só lê `db`. Basta trocar a origem:

1. **Autenticação**: `supabase-js` via ESM local (baixar para `vendor/` para manter
   o preview offline funcionando) com `signInWithPassword` por e-mail da equipe.
2. **Camada de dados** (`src/15-repo.js`) com as operações que a interface já chama:
   `listStudents`, `upsertStudent`, `attendanceOf/addAttendance`, `payments`, `expenses`,
   `trainings`, `visitors`. Escrita otimista + fila de reenvio quando offline.
3. **Esquema mínimo** (confirmar nomes com o projeto atual antes de migrar):

```sql
-- students
id uuid pk, name text, nickname text, class_group text, status text,
status_date date, belt text, degrees int, age int, phone text, locality text,
plan text, fee numeric, bolsa bool, due_day int, join_date date, grad_date date,
guardian text, guardian_phone text, active bool
-- attendance (1 linha por aluno/dia/turma)
student_id uuid fk, date date, class_group text, present bool, pk(student_id, date)
-- payments
id uuid pk, student_id uuid fk, month text, due_date date, amount numeric,
status text, paid_at date, method text
-- expenses / trainings / visitors  — espelham o objeto atual
```

4. **Migração de dados**: importador de backup JSON (`Ajustes → importar`) valida o
   formato antigo (`students/payments/expenses/attendance`) e escreve no Supabase.
5. **`session_log`**: hoje o app sabe quais turmas aconteceram por inferência. Com
   o banco, gravar `(date, class_group, confirmed_at)` — é o que sustenta ocupação
   e coorte com precisão.

**Regra de segurança que não deve mudar:** a chave `service_role` nunca entra no
navegador. Só `anon`/publishable + RLS por academia.

---

## 3.2 · Relatórios que fecham o ciclo

- **Cohort de receita** (não só de alunos): quanto cada coorte já gerou de caixa — é
  o número que decide investimento em captação.
- **Comparação ano a ano** (nov/2025 vs nov/2026) com correção de dias úteis.
- **Motivo de saída** no momento da inativação (`mudou de cidade`, `preço`,
  `lesão`, `horário`) → relatório de churn por causa. Uma linha de formulário que
  transforma o relatório mais importante do app em diagnóstico.
- **Metas por turma** e acompanhamento (capacidade × matriculados × frequência).
- **Exportação XLSX** com uma aba por relatório (hoje é CSV).

## 3.3 · Operação

- **Modo offline de chamada**: fila local da chamada do dia, sincroniza quando a
  rede volta. Resolve o pior caso real (academia sem wi-fi no tatame).
- **Notificações de cobrança** em lote por WhatsApp (hoje, uma por aluno).
- **Convite de aluno para o app** (portal de leitura: presenças, faixas, mensalidades).
- **Auditoria de alterações** (`log` já existe no esquema antigo, ficou fora desta build).

## 3.4 · Polimento

- Testes automatizados do motor estatístico (Vitest, ~40 casos: coorte, churn,
  risco, projeção) — a matemática hoje tem verificação manual, não suite.
- Virtualização da lista em bases > 500 alunos.
- `container queries` para os cartões de KPI, eliminando o último `@media` de largura.
- [x] Calendário de frequência do mês ao fim da página Frequência (3.0.5)
- [x] Faixa no padrão de fitas de largura fixa (3.0.5)
- [x] Textura de ondas de kimono na sidebar/topbar, na lógica da textura de fundo (3.0.6)
- [x] Faixa com ponteira à esquerda e grau sempre branco (3.0.6)
- [x] Barra do topo do celular com marca + versão, sem botão de Chamada; desktop sem topbar (3.0.7)
- [x] Textura real de ondas (image-18) como máscara nas barras (3.0.7)
- [x] Logo próprio em SVG inline + ícones PNG refeitos (3.0.7)
- [x] Filtros recolhíveis e cartão enxuto em Alunos no celular (3.0.8)
- [x] Acentos com nome fantasia + amarelo e ciano (3.0.8)
- [x] Faixa preta preta com ponteira vermelha; ponteira 15 unidades à direita (3.0.8)
- [x] Eixos legíveis em todos os gráficos (11px, inteiros) (3.0.9)
- [x] Registrar visita em duas etapas (quem veio → dados) (3.0.9)
- [x] Nova marca (kimono com a faixa amarrada) e favicon (3.1.0)
- [x] Textura das barras no mesmo tom em web e celular (3.1.0)
- [x] Visita em um clique pela lista de inativos (3.1.0)
- [x] Visitantes confirmados no fim de cada treino (3.1.0)
- [x] Marca torii na cor do destaque, sem moldura (3.1.2)
- [x] Cores de acento em três famílias: primárias, neon e terrosas (3.1.2)
