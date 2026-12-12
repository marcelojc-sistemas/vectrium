# Site VECTRIUM · V2 (ainda não publicada)

Site estático (HTML, CSS e JS, sem build) para **www.vectrium.com.br**, no GitHub Pages.

## Estrutura
- `index.html`: página inicial em formato de cartão (`css/cartao.css`, `js/cartao.js`, `assets/cartao/`)
- `jornada.html`: site completo (Início, Números, Sobre, Serviços, Para quem, Resultados, Jornada, Formação, Contato), aberto pelo botão "Jornada Profissional"
- `css/style.css`: tema escuro com as cores da marca (teal #12A19B, ouro #C0920B)
- `js/main.js`: menu no celular, animações, contadores e ampliação das fotos
- `assets/img/`: logo para fundo escuro, foto, favicons e a imagem de compartilhamento `og-vectrium.jpg` (1200×630)
- `fotos/jornada/`: fotos da seção Jornada (ver o LEIAME da pasta)
- `CNAME`, `robots.txt`, `sitemap.xml`, `404.html`: arquivos de publicação

## Ver no computador
Abra `index.html` no navegador.

## Publicar (só depois da aprovação)
1. Na **conta particular do Marcelo no GitHub** (não na conta da MAXLIMPO), criar um repositório só da VECTRIUM, por exemplo `vectrium-site`, e enviar o conteúdo **desta pasta** para a raiz do branch `main`.
2. No repositório: Settings > Pages > Source: `main` / `(root)`. Em Custom domain: `www.vectrium.com.br`. Marcar **Enforce HTTPS** quando o certificado ficar pronto.
3. No Registro.br, editar a zona DNS de `vectrium.com.br`:
   - 4 registros **A** para o domínio raiz (`vectrium.com.br`): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 registro **CNAME**: `www` → `<usuario-particular>.github.io`
4. Conferir o preview do link no LinkedIn: https://www.linkedin.com/post-inspector/

## Versões
Cada nova versão é uma pasta irmã (`V2`, `V3`…). Para publicar uma versão, substitua o conteúdo do repositório por ela.
