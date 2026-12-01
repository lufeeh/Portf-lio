# Portfólio · Luiz Felipe Apostolo

Site estático (HTML + CSS + JavaScript). Não precisa instalar nada.

## Estrutura
```
index.html        página principal
css/style.css     estilos
js/script.js      comportamento, animações e lista de projetos
img/              imagens, uma pasta por projeto (00-geral = esfera e foto da página)
```

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo `portfolio`).
2. Envie **o conteúdo desta pasta** (index.html, css, js, img) para a raiz do repositório.
3. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.
4. Aguarde um ou dois minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Adicionar um projeto
Abra `js/script.js`, procure `const PROJECTS` e copie um dos blocos de projeto (há um modelo comentado no final da lista). Crie uma pasta nova em `img/` para as imagens dele.

## Observação
As fontes (Poppins, Inter, Cormorant Garamond, Cinzel, Playfair Display e Montserrat) carregam do Google Fonts, então o site precisa de internet para aparecer com a tipografia correta.
