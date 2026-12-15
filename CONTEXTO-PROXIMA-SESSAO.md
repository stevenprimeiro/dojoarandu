# Continuação do Arandu — novo repositório de prévia

## Objetivo imediato

Continuar o trabalho no repositório público **`stevenprimeiro/dojoarandu-v4alpha`**, criado pelo usuário para hospedar uma prévia separada do Arandu. A intenção do usuário é passar a trabalhar no novo repositório, em vez de continuar usando a branch/fork anterior. Primeiro, publicar e configurar a prévia; depois, confirmar com o usuário como ele pretende manter e atualizar esse repositório a longo prazo.

**Não alterar o repositório original nem a fonte do Pages atual** sem autorização específica. O site atual é `https://stevenprimeiro.github.io/dojoarandu/`, e sua fonte era a branch `main` do repositório original na última verificação.

## Estado ao encerrar a sessão anterior

- O usuário criou `https://github.com/stevenprimeiro/dojoarandu-v4alpha` como repositório público, inicialmente vazio. A última tela mostrava o Quick setup; não há confirmação de que arquivos tenham sido enviados ou de que o Pages tenha sido configurado.
- Uma consulta à API GitHub durante a sessão anterior retornou permissões de `push` e `admin` no novo repositório. Isso não garante que a próxima sessão terá exatamente as mesmas permissões: verifique antes de agir.
- O endereço esperado, após habilitar o Pages e concluir a publicação, é `https://stevenprimeiro.github.io/dojoarandu-v4alpha/`. Ele ainda não foi confirmado como publicado.
- O conteúdo-base está no repositório original `stevenprimeiro/dojoarandu`, branch remota **`arena/v4alpha`**, commit **`7bf6e9b`**. A versão do app é **3.3.92**. Nessa branch foram implementados os contadores rolantes e adicionados GIF e imagem de demonstração em `docs/preview/`.
- Foi preparado o arquivo **`preview-v4alpha.zip`** na sessão anterior. Peça ao usuário para anexá-lo à nova sessão junto com este documento se ele estiver disponível. Não presuma que o workspace da sessão anterior será compartilhado. O pacote contém `index.html` e `assets/` na raiz; seu conteúdo foi preparado para ser publicado na raiz do novo repositório, **não o ZIP em si**.

## Cuidados essenciais da prévia

Os sites de projeto `stevenprimeiro.github.io/dojoarandu/` e `stevenprimeiro.github.io/dojoarandu-v4alpha/` compartilham a mesma origem e, portanto, o mesmo `localStorage` real. **Não publique o app em modo demonstração gravando nele a chave `arandu.verificacao` no armazenamento real**, pois isso pode afetar o aplicativo publicado.

O `index.html` do ZIP foi adaptado em relação à branch original para:

1. Substituir `localStorage` e `sessionStorage` por armazenamentos separados em memória, antes dos scripts do app.
2. Definir `arandu.verificacao=1` no armazenamento temporário, abrindo a base de demonstração sem login.
3. Bloquear conexões de rede com CSP `connect-src 'none'` e workers com `worker-src 'none'`; desativar o registro do service worker e retirar o link do manifesto.
4. Exibir a marca `PRÉVIA v4alpha · dados temporários`.

Dados inseridos nessa prévia são temporários e desaparecem ao recarregar. A intenção é não misturar dados com o app real nem acessar o Supabase. O bloqueio de conexões também significa que recursos do aplicativo dependentes da rede não funcionarão nessa prévia. Não prometa persistência nem paridade completa com o app real.

O pacote foi testado localmente em Chromium: `window.__aranduBootOk === true`, bilhete de verificação presente no armazenamento substituído, faixa visível, nove elementos de contador na página inicial e nenhum `pageerror` durante a abertura. A publicação no GitHub Pages ainda não foi testada.

## Se o ZIP não estiver disponível

Recupere `index.html` e a pasta `assets/` do commit `7bf6e9b` da branch `arena/v4alpha` do repositório original, sem alterar esse repositório, e reconstrua a adaptação descrita acima. Valide cuidadosamente o isolamento do armazenamento, o bloqueio de conexões, a abertura em modo demo e a presença de arquivos locais. Não use um iframe com fallback para o app original sem isolamento. Não carregue dados reais nem reutilize uma sessão de produção.

## Próximos passos sugeridos

1. Confirme que a nova sessão está vinculada ao repositório `stevenprimeiro/dojoarandu-v4alpha` e siga as restrições de branch da sessão. Se o repositório vazio impedir a abertura de sessão, peça ao usuário para inicializá-lo com um README pela interface do GitHub.
2. Verifique o estado real do repositório e do Pages antes de alterar qualquer coisa. Peça o ZIP ao usuário se necessário ou reconstrua a partir da fonte identificada acima.
3. Coloque o conteúdo descompactado na raiz do repositório da prévia; valide que caminhos relativos dos assets funcionam. Teste a abertura e o isolamento, verificando também que não ocorrem solicitações ao Supabase.
4. Faça commit e push respeitando as regras da sessão. Configure o GitHub Pages se a permissão e as regras da sessão permitirem. A fonte do Pages precisa apontar para a branch e a pasta realmente publicadas; não presuma que a branch da sessão seja `main`. Se for necessário um passo que a sessão não puder executar, explique e peça ao usuário para realizá-lo.
5. Verifique o estado do deploy e o endereço publicado, quando possível. Não informe que o site está ativo sem confirmar.

## Preferências e histórico úteis

- Comunique-se em **português do Brasil**, de forma direta.
- O usuário não enxerga um painel de workspace; forneça arquivos como anexos ou links acessíveis na conversa.
- Um link de live preview do sandbox retornou `502 SANDBOX NOT FOUND` anteriormente. Não dependa dele como endereço permanente do site.
- A prévia foi escolhida como um repositório separado para preservar o Pages atual. O usuário pediu para passar a trabalhar no novo repositório; confirme antes de transformar a prévia temporária, sem persistência e sem rede, em uma instalação de uso real.
- A branch original contém `docs/preview/arandu-contador.gif` e `docs/preview/arandu-contador-momentos.png`, caso seja necessário consultar a demonstração da animação.
