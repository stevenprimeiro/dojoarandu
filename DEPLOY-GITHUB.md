# Deploy no GitHub — Arandu v3.3.31

Este pacote é autossuficiente: `index.html` roda sozinho, sem build, sem servidor,
sem CDN. Há três formas de publicar — escolha uma.

---

## Opção A · Repositório novo (5 comandos)

Dentro desta pasta `v3.3.31`:

```bash
git init
git add .
git commit -m "Arandu v3.3.31"
git branch -M main
git remote add origin git@github.com:SEU-USUARIO/arandu.git
git push -u origin main
```

Depois: **Settings → Pages → Source: Deploy from a branch → branch `main` / pasta `/ (root)`**.
O app sobe em `https://SEU-USUARIO.github.io/arandu/`.

> Se o repositório já existir, pule o `init` e use `git add . && git commit -m "v3.3.31" && git push`.

---

## Opção B · Já tem repositório (substituir a versão)

```bash
# copie o conteúdo desta pasta para a raiz do seu clone, sobrescrevendo
cp -r ./* /caminho/do/seu-clone/
cd /caminho/do/seu-clone
git add -A
git commit -m "release: Arandu v3.3.31"
git tag -a v3.3.31 -m "Arandu v3.3.31"
git push origin main --tags
```

A tag `v3.3.31` cria um ponto histórico imutável — é o que permite voltar atrás
(`git checkout v3.0.0`).

---

## Opção C · Upload pelo navegador (sem terminal)

1. github.com → seu repositório → **Add file → Upload files**
2. Arraste o conteúdo da pasta (não a pasta em si).
3. Commit em `main`.
4. Settings → Pages → branch `main` / `/ (root)`.

---

## Checklist antes de publicar

- [ ] Abrir `index.html` no navegador e navegar pelas 7 páginas.
- [ ] Confirmar a versão no rodapé da barra lateral (deve dizer `v3.3.31`).
- [ ] Testar em celular real (não só no DevTools): chamada, ficha do aluno, financeiro.
- [ ] Entrar com um dos três usuários do Supabase Auth e conferir, em
      **Ajustes → Fonte de dados**, o selo `● tudo salvo` e o selo `● ao vivo`.
- [ ] Abrir em um segundo aparelho com outro usuário e confirmar que a mudança
      feita em um aparece no outro sem recarregar (atualização ao vivo).
- [ ] Verificar se `manifest.webmanifest` e `sw.js` foram para a raiz do site
      (sem eles o app funciona, mas perde instalação como PWA).
- [ ] Guardar `CHECKSUMS.sha256` do deploy — serve para provar que o arquivo
      publicado é o arquivo validado.

---

## O que NÃO deve ir para o repositório público

- Backups JSON com dados de alunos (`arandu-backup-*.json`) — contêm dados pessoais.
- Chave `service_role` do Supabase. O app só usa `anon`/publishable.
- `.env`, credenciais, exportações CSV com nomes e telefones.

O `.gitignore` incluído já cobre os casos de build; os arquivos de dados são
gerados no navegador do usuário, não nesta pasta.
