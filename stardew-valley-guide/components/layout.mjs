const nav = [
  ["Home", "/"],
  ["Characters", "/characters"],
  ["Crops", "/crops"],
  ["Fishing", "/fishing"],
  ["Guides", "/guides"],
];

export function card({eyebrow="Guide", title, text, href="#", meta="Open guide", tone="green"}) {
  return `<a class="guide-card tone-${tone}" href="${href}">
    <span class="card-kicker">${eyebrow}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    <span class="card-link">${meta} <span aria-hidden="true">↗</span></span>
  </a>`;
}

export function breadcrumb(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map((x,i)=>
    i === items.length - 1 ? `<span>${x[0]}</span>` : `<a href="${x[1]}">${x[0]}</a><b>/</b>`
  ).join("")}</nav>`;
}

export function faq(items) {
  return `<div class="faq-list">${items.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
}

export function stat(label, value) {
  return `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`;
}

export function layout(page, path) {
  const links = nav.map(([label,href]) => `<a class="${path === href ? "active" : ""}" href="${href}">${label}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${page.title}</title>
  <meta name="description" content="${page.description}" />
  <meta name="theme-color" content="#10271f" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header class="site-header">
    <a class="brand" href="/" aria-label="Stardew Guide home">
      <span class="brand-mark">✦</span><span>STARDEW <b>GUIDE</b></span>
    </a>
    <nav class="main-nav">${links}</nav>
    <a class="header-cta" href="/guides">START HERE <span>↗</span></a>
  </header>
  <main>${page.body}</main>
  <footer class="site-footer">
    <div>
      <a class="brand footer-brand" href="/"><span class="brand-mark">✦</span><span>STARDEW <b>GUIDE</b></span></a>
      <p>Independent field notes for farmers, fishers, miners and Pelican Town regulars.</p>
    </div>
    <div class="footer-links"><a href="/characters">Characters</a><a href="/crops">Crops</a><a href="/fishing">Fishing</a><a href="/guides">Guides</a></div>
    <p class="legal">This is an unofficial fan-made guide and is not affiliated with the game publisher or developer.</p>
  </footer>
</body>
</html>`;
}
