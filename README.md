# garimpo⭑

Vitrine estática de links de afiliado — curadoria própria, compra na loja oficial.

**Stack:** HTML/CSS/JS puro + [three.js](https://threejs.org) (cena 3D), [GSAP + ScrollTrigger](https://gsap.com) (animações de entrada e scroll) e [Motion](https://motion.dev) (micro-interações com física de mola). Sem build, sem framework — é só servir os arquivos.

## Estrutura

```
├── index.html      → home: hero, seleção da semana, destaque, como funciona
├── vitrine.html    → catálogo completo com filtros e paginação
└── assets/
    ├── data.js     → ⭐ catálogo de produtos (o único arquivo do dia a dia)
    ├── styles.css  → tema (paleta no :root)
    └── app.js      → animações, filtros, paginação e cena 3D
```

## Editando produtos

Tudo em [`assets/data.js`](assets/data.js). Cada produto é um objeto:

- `link` — **seu link de afiliado** (amzn.to, mercadolivre.com/sec…)
- `img` — PNG com fundo transparente
- `loja` / `lojaNome` — selo da loja (`amazon`, `meli`, `shopee`, `magalu`, `kabum`)
- `tag` — categoria do filtro (`tech`, `casa`, `estilo`)
- `home: true` — aparece na seleção da home
- `preco`, `precoAntigo`, `off`, `nome`, `blurb`, `glow`

O destaque da semana é editado direto na seção `#destaque` do `index.html`.
As imagens atuais são placeholders hotlinkados do pngimg.com — troque pelas suas.

## Rodando local

```bash
python3 -m http.server 4321
```

Abra http://localhost:4321.

## Deploy

Feito pra GitHub Pages: `index.html` na raiz, 100% estático.
Em **Settings → Pages**, aponte para a branch `main` (root).
