import { engineering } from '../content/engineering.mjs';

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const encode = data => JSON.stringify(data).replaceAll('<', '\\u003c');

// One set of links for both the project index and the notes. The current
// article is omitted on its own page.
export function engineeringLinks(current) {
  const links = engineering.filter(entry => entry !== current).map(entry =>
    `<a href="${entry.path}">${escape(entry.label)} <span aria-hidden="true">↗</span></a>`
  );
  return `<nav class="engineering-links" aria-label="Engineering notes"><span>${current ? 'More notes' : 'Engineering notes'}</span>${links.join('')}</nav>`;
}

export function renderEngineering(entry, { site, author, header, footer }) {
  const url = new URL(entry.path, site).href;
  const career = new URL('career-snapshots.html', site).href;
  const person = { '@type': 'Person', '@id': new URL('#person', site).href, name: author, url: site.href };
  const image = new URL(entry.image || 'Images/Image_Landing.png', site).href;
  const title = escape(entry.title), description = escape(entry.description);
  const breadcrumbs = [[author, site.href], ['Career', career], [entry.label, url]];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TechArticle', '@id': url + '#article', url, headline: entry.heading,
        description: entry.description, inLanguage: 'en', author: person,
        mainEntityOfPage: url, isPartOf: { '@id': new URL('#website', site).href },
        ...(entry.image ? { image } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map(([name, item], index) =>
        ({ '@type': 'ListItem', position: index + 1, name, item })) }
    ]
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="${escape(author)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article"><meta property="og:site_name" content="${escape(author)}">
  <meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}"><meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${escape(entry.imageAlt || author)}">
  <meta name="twitter:card" content="${entry.image ? 'summary_large_image' : 'summary'}">
  <link rel="icon" href="Images/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Poppins:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="engineering.css">
  <script type="application/ld+json">${encode(data)}</script><script src="script.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main-content">Skip to project note</a>
${header}
<main class="container note-page" id="main-content">
  <nav class="note-trail" aria-label="Breadcrumb"><a href="./">${escape(author)}</a> / <a href="career-snapshots.html">Career</a> / <span aria-current="page">${escape(entry.label)}</span></nav>
  <article>
    <header class="note-heading">
      <p class="eyebrow">Engineering notes</p>
      <h1>${escape(entry.heading)}<span class="gold-period">.</span></h1>
      <p class="note-lead">${escape(entry.intro)}</p>
      <p class="note-author"><a href="./#about" rel="author">${escape(author)}</a> · Kathmandu, Nepal</p>
    </header>
    <div class="note-text">${entry.body}
    </div>
  </article>
  <aside class="note-contact" aria-label="Discuss a project">
    <p>${escape(entry.prompt)}</p>
    <a class="text-link" href="mailto:saumyabhandary22@gmail.com">Email Saumya <span aria-hidden="true">↗</span></a>
  </aside>
  ${engineeringLinks(entry)}
</main>
${footer}
</body></html>
`;
}
