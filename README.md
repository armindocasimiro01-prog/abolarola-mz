# A Bola Rola

Site estático em português para notícias e histórias de várias modalidades, preparado para publicação no GitHub Pages e para o domínio `abolarola.mz`.

## Publicar no GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions** como origem.
3. O workflow em `.github/workflows/pages.yml` publica o site após cada alteração na branch `main`.
4. Em **Custom domain**, confirme `abolarola.mz` e aguarde a validação do DNS/HTTPS.

## Configurar o domínio

No painel do fornecedor onde o domínio está registado, configure os registos DNS para o domínio raiz (`@`):

- Tipo `A`: `185.199.108.153`
- Tipo `A`: `185.199.109.153`
- Tipo `A`: `185.199.110.153`
- Tipo `A`: `185.199.111.153`

Opcionalmente, configure IPv6 com os registos `AAAA` documentados pelo GitHub Pages. Para `www`, crie um registo `CNAME` apontando para `armindocasimiro01-prog.github.io`. A propagação DNS pode demorar. O ficheiro `CNAME` já declara `abolarola.mz` ao GitHub Pages.

## Personalização

Edite os títulos, textos, imagens e categorias em `index.html`; cores e apresentação em `styles.css`; filtros e pesquisa em `app.js`. As notícias atuais são conteúdo demonstrativo e devem ser substituídas por informação editorial verificada antes do lançamento público. A inscrição de email é apenas uma demonstração visual e precisa de integração com um serviço de newsletter para guardar subscrições.
