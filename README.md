# 🌱 O Caminho da Merenda — Documentação do Projeto

## Estrutura de Arquivos

```
caminho-da-merenda/
│
├── index.html                  ← Página principal (SPA)
│
└── assets/
    ├── css/
    │   └── style.css           ← Todo o estilo (CSS puro, sem frameworks)
    │
    ├── js/
    │   └── script.js           ← Toda a lógica JS (Vanilla, sem frameworks)
    │
    ├── img/                    ← ⚠️ CRIAR ESTA PASTA E ADICIONAR AS IMAGENS
    │   ├── hero-campo.jpg      → Foto de fundo do Hero (campo/fazenda vista ampla)
    │   ├── sobre-campo.jpg     → Foto da seção Sobre (agricultor/a em campo)
    │   ├── etapa-fazenda.jpg   → Foto da etapa 01 (Fazenda Boa Terra)
    │   ├── etapa-colheita.jpg  → Foto da etapa 02 (colheitadeira em ação)
    │   ├── etapa-cooperativa.jpg → Foto da etapa 03 (interior da cooperativa)
    │   ├── etapa-logistica.jpg → Foto da etapa 04 (caminhão de entrega)
    │   ├── etapa-cozinha.jpg   → Foto da etapa 05 (merendeira cozinhando)
    │   ├── etapa-prato.jpg     → Foto da etapa 06 (criança recebendo prato)
    │   └── logo.svg            → Logo vetorial (opcional, substitui o emoji 🌱)
    │
    ├── icons/                  ← ⚠️ CRIAR ESTA PASTA
    │   ├── instagram.svg       → Ícone Instagram (rodapé)
    │   └── facebook.svg        → Ícone Facebook (rodapé)
    │
    ├── fonts/                  ← ⚠️ OPCIONAL (se quiser fontes offline)
    │   ├── Fraunces-Regular.woff2
    │   ├── Fraunces-Bold.woff2
    │   ├── DMSans-Regular.woff2
    │   ├── DMSans-Medium.woff2
    │   └── SpaceMono-Regular.woff2
    │
    └── docs/                   ← ⚠️ CRIAR ESTA PASTA
        └── relatorio-sustentabilidade.pdf  → PDF para download (seção Sobre)
```

---

## Como Ativar as Imagens

### 1. Imagem de Fundo do Hero
No `style.css`, na regra `.hero`, substitua:
```css
/* ATUAL (gradiente placeholder): */
background-image: radial-gradient(...), linear-gradient(...);

/* SUBSTITUA POR: */
background-image:
  linear-gradient(160deg, rgba(15,34,19,0.75) 0%, rgba(26,58,31,0.65) 100%),
  url('../img/hero-campo.jpg');
background-size: cover;
background-position: center;
```

### 2. Imagens das Etapas da Jornada
No `script.js`, em cada objeto do array `etapasJornada`, altere:
```js
// ANTES:
imagem: null,

// DEPOIS (quando tiver a imagem):
imagem: 'assets/img/etapa-fazenda.jpg',
```

### 3. Imagem da Seção Sobre
No `index.html`, na seção `<section class="sobre">`, substitua o `<div class="img-placeholder">` por:
```html
<img src="assets/img/sobre-campo.jpg" alt="Agricultura colhendo feijão na Fazenda Boa Terra" />
```

---

## Fontes Offline (Opcional)

Se quiser independência total da internet, baixe as fontes em [fonts.google.com](https://fonts.google.com) e adicione no início do `style.css`:

```css
@font-face {
  font-family: 'Fraunces';
  src: url('../fonts/Fraunces-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'Fraunces';
  src: url('../fonts/Fraunces-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}
/* ... repita para DM Sans e Space Mono */
```

E remova o `<link>` das fontes do Google no `index.html`.

---

## Personalizando o Conteúdo

Todo o conteúdo textual e de dados está centralizado no arquivo `script.js`, nos dois arrays no topo:

- **`etapasJornada`** — altera título, descrição, práticas, dados do produtor e caminhos de imagem de cada etapa do mapa
- **`metricas`** — altera ícone, número, sufixo e legenda de cada card de impacto

---

## Paleta de Cores

| Variável CSS           | Cor          | Uso                          |
|------------------------|--------------|------------------------------|
| `--cor-terra-escura`   | `#0f2213`    | Header, hero, footer         |
| `--cor-terra`          | `#1a3a1f`    | Fundos escuros, botão hover  |
| `--cor-folha`          | `#4a8c54`    | Ícones, destaques verdes     |
| `--cor-ouro`           | `#c8a84b`    | CTAs, progresso, destaques   |
| `--cor-ouro-claro`     | `#e5c97a`    | Textos claros em fundo escuro |
| `--cor-creme`          | `#f5f0e8`    | Fundo principal              |
| `--cor-creme-escuro`   | `#e8e0d0`    | Bordas e divisores sutis     |

---

## Tecnologias Utilizadas

- **HTML5 semântico** (`<main>`, `<section>`, `<article>`, `<figure>`, etc.)
- **CSS3 puro** — CSS Variables, Grid, Flexbox, Media Queries, Animations
- **JavaScript ES6+ Vanilla** — Array/Object, DOM manipulation, IntersectionObserver, requestAnimationFrame
- **Zero frameworks** — sem Bootstrap, Tailwind, jQuery ou similares

---

*Projeto desenvolvido para o Programa de Alimentação Escolar Sustentável — PNAE / Ibiporã, PR.*
