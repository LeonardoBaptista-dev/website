# Leonardo Baptista, site pessoal

Site pessoal e portfólio de Leonardo Baptista, desenvolvedor de IA e software full stack em Curitiba.

No ar em https://leonardobaptista-dev.github.io/website/ (GitHub Pages, branch `main`, raiz).

## Como é feito

- HTML, CSS e JavaScript estáticos, sem build e sem framework.
- Bilíngue: português no HTML, inglês em `assets/js/main.js`. A escolha fica salva no navegador.
- Tema escuro por padrão e tema claro, aplicados antes da pintura para não piscar.
- Fontes: Bricolage Grotesque e Source Serif 4, do Google Fonts.

## Estrutura

```
index.html            página única
assets/css/style.css  estilos e tokens de cor dos dois temas
assets/js/main.js     idioma, tema e menu do celular
assets/img/           retrato (WebP e PNG), og.png, favicons
```

## Rodar localmente

```
python -m http.server 8090
```

Depois abra http://localhost:8090.
