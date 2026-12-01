# ROADMAP · Arandu 3.3.30

O que está pronto, o que depende de você e o que vem depois.

---

## Pronto

- [x] Shell, design system "Tatame", dois temas e seis acentos com matiz preservado
- [x] Chamada em um toque (salva na hora, com Desfazer) e calendário de frequência
- [x] Alunos: faixa desenhada, idade, turma, mensalidade, frequência e risco explicado
- [x] Treinos por posições do banco técnico (7 famílias, 68 posições)
- [x] Financeiro com inadimplência, lucros e divisão 50/50
- [x] Relatórios: coortes, churn, LTV, ponto de equilíbrio, projeção e diagnóstico
- [x] Cartões arrastáveis com ordem salva; Aparência primeiro em Ajustes
- [x] **Login obrigatório** no Supabase Auth (Nicholas, Anderson, Steven)
- [x] **Base compartilhada** no Supabase, com fila offline e selo de sincronia
- [x] **Atualização ao vivo** entre os aparelhos (realtime, 3.3.30)

---

## Depende de você (5 minutos no painel do Supabase)

- [ ] Rodar `docs/supabase-passo3.sql` se quiser autoria por linha — o app já
      funciona sem ele, apenas não carimba `updated_by`.
- [ ] Desligar *Allow new users to sign up* em **Authentication → Providers → Email**
      (o cadastro público está aberto mesmo com só três usuários criados).

---

## Próximos passos sugeridos

1. **Histórico de alterações na tela** — "quem marcou presença, quando". O banco já
   guarda `updated_by` e `updated_at`; falta a leitura na interface.
2. **Aviso de professor no tatame** — como agora há canal aberto, mostrar
   "Anderson está na chamada de hoje" evita dois aparelhos na mesma turma.
3. **Fechamento mensal em PDF** — o relatório do mês em uma folha para o sócio.
4. **Modo visita no local** — tela cheia de cadastro de visitante para usar na porta.

---

## Fora de escopo (por decisão)

- Multi-dojo / multi-tenant: o Arandu é de um dojo, com três usuários.
- Pagamento online, boleto, gateway: o controle é de caixa, não de cobrança bancária.
- App nas lojas: o PWA instalado cobre o uso no tatame sem passar por revisão.
