import { writeFile } from 'node:fs/promises';
import { interiorPages, investmentSectors } from './interiors.mjs';
import { renderHomeSections } from './home-sections.mjs';

const pageTitles = {
  index: 'Private Holdings & Investments',
  about: 'About & Promoter Profile',
  'investment-interests': 'Investment Interests',
  philosophy: 'Investment Philosophy',
  contact: 'Contact',
};
const descriptions = {
  index: 'The personal investment interests and strategic business associations of Abhinav Nallamani across India and international markets.',
  about: 'Learn about AR Holdings and Hyderabad-based entrepreneur and investor Abhinav Nallamani.',
  'investment-interests': 'Eight areas of interest across life sciences, property, growth investments, hospitality, trade, engineering, funding and agriculture.',
  philosophy: 'An independent approach to ownership, partnerships and investment decisions.',
  contact: 'Professional enquiries and correspondence with AR Holdings.',
};
const navigation = [['About','about'],['Approach','approach'],['Criteria','criteria'],['Focus','sectors'],['Connect','contact']];
const brand = (href) => `<a class="brand" href="${href}" aria-label="AR Holdings home">AR HOLDINGS</a>`;

function header(isHome) {
  const home = isHome ? '' : './index.html';
  const links = navigation.map(([title, id]) => `<a href="${home}#${id}">${title}</a>`).join('');
  return `<header class="masthead">
    ${brand(isHome ? '#top' : './index.html')}
    <nav class="wide-nav" aria-label="Main navigation">${links}</nav>
    <button class="theme-switch" type="button" hidden><span class="theme-icon" aria-hidden="true">◐</span><span class="theme-name">Dark</span></button>
    <details class="small-nav"><summary aria-label="Open navigation"><i></i><i></i></summary><nav aria-label="Mobile navigation">${links}</nav></details>
  </header>`;
}

const heroPhotos = [
  { id: 'pharma', name: 'Life sciences', file: 'hero-pharmaceuticals.webp', width: 1536, height: 1024 },
  { id: 'trade', name: 'International commerce', file: 'focus.webp', width: 2400, height: 1350 },
  { id: 'property', name: 'Global real estate', file: 'hero-real-estate.webp', width: 1448, height: 1086 },
];
const homeHero = `<section id="top" class="opening" aria-labelledby="home-title">
  <div class="opening-photos" aria-hidden="true">${heroPhotos.map((photo, i) =>
    `<div class="opening-slide slide-${photo.id}${i === 0 ? ' is-current' : ''}"><img src="./assets/photos/${photo.file}" alt="" width="${photo.width}" height="${photo.height}" fetchpriority="${i === 0 ? 'high' : 'low'}"></div>`
  ).join('')}</div>
  <div class="opening-text">
    <p class="eyebrow">AR Holdings · India</p>
    <h1 id="home-title">Ownership.<br>Vision. <em>Legacy.</em></h1>
    <p class="intro-line">A long-term perspective on ownership, investment and value creation.</p>
    <a class="hairline-link" href="#about">Discover AR Holdings <span aria-hidden="true">↓</span></a>
  </div>
  <p class="margin-note">Private holdings / Strategic investments</p>
  <div class="photo-controls" role="group" aria-label="Homepage sector images" hidden>
    <button type="button" class="photo-playback" aria-label="Pause slideshow" title="Pause slideshow"><span aria-hidden="true"></span></button>
    ${heroPhotos.map((photo,i) =>
      `<button type="button" class="photo-choice" data-name="${photo.name}" aria-label="Show ${photo.name.toLowerCase()} image" aria-pressed="${i === 0}" title="${photo.name}">${String(i + 1).padStart(2, '0')}</button>`
    ).join('')}
    <span class="photo-caption" aria-hidden="true">${heroPhotos[0].name}</span>
  </div>
  <div class="opening-index" aria-label="Investment interests">
    <a href="./investment-interests.html#pharmaceuticals">Life sciences</a><a href="./investment-interests.html#real-estate">Real estate</a><a href="./investment-interests.html#venture-capital">Venture capital</a><a href="./investment-interests.html#commerce">Commerce</a>
  </div>
</section>`;

const about = `<section class="identity" id="about" aria-labelledby="identity-title">
  <img src="./assets/photos/home-real-estate.webp" alt="" loading="lazy">
  <p class="eyebrow">About</p>
  <div class="identity-body">
    <div><h2 id="identity-title">An independent<br><em>perspective.</em></h2><p class="identity-sub">Private holdings.<br>International outlook.</p></div>
    <div class="identity-copy">
      <p>AR Holdings brings together the personal investment interests and strategic business associations of Abhinav Nallamani, an entrepreneur and investor based in Hyderabad, India.</p>
      <div><p>His first venture was in food and beverage. His experience grew to include imports, agricultural commodities, infrastructure and financing.</p>
      <p>Today, his interests span businesses, real assets and partnerships across India and international markets. <a href="./about.html">Meet the promoter <span aria-hidden="true">↗</span></a></p></div>
    </div>
  </div>
  <p class="identity-foot">Ownership / Vision / Legacy</p>
</section>`;

const connect = `<section id="contact" class="connect" aria-labelledby="connect-heading">
  <div class="watermark" aria-hidden="true">AR</div>
  <p class="eyebrow">Professional enquiries</p>
  <h2 id="connect-heading">Let’s start<br>a <em>conversation.</em></h2>
  <a class="contact-link" href="./contact.html"><span class="eyebrow">Contact AR Holdings</span><strong>Get in touch</strong><i aria-hidden="true">↗</i></a>
  <div class="contact-details"><div><p class="eyebrow">Location</p><p>Hyderabad<br>Telangana, India</p></div><div><p class="eyebrow">Explore</p><a href="./about.html">Promoter profile ↗</a><a href="./investment-interests.html">Investment interests ↗</a><a href="./philosophy.html">Investment philosophy ↗</a></div></div>
</section>`;

function footer() {
  return `<footer class="colophon">
    <div class="footer-row">${brand('./index.html')}<p>Ownership. Vision. Legacy.</p><span>© AR Holdings</span></div>
    <details class="legal"><summary>Website disclaimer</summary><p>AR Holdings is a personal investment brand representing the investment interests and business associations of an individual. It is not, by virtue of this brand or website, a separate legal holding company, investment fund or regulated financial institution.</p><p>References to investments, business interests and associated entities are provided for general informational purposes. Nothing on this website constitutes an offer, solicitation, investment advice or recommendation to invest. Any reference to third-party businesses is subject to applicable disclosure permissions.</p></details>
  </footer>`;
}

for (const [key, title] of Object.entries(pageTitles)) {
  const home = key === 'index';
  const content = home ? homeHero + about + renderHomeSections(investmentSectors) + connect : interiorPages[key];
  if (!content) throw new Error(`Missing content for ${key}`);
  const html = `<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>AR Holdings | ${title.replaceAll('&','&amp;')}</title><meta name="description" content="${descriptions[key]}">
<link rel="icon" type="image/png" href="./assets/favicon.png">
<script>try {const t=localStorage.getItem('ar-edition-theme');document.documentElement.dataset.theme=(t==='dark'||t==='light')?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')} catch {}</script>
<link rel="preload" href="./assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="./assets/site.css"><link rel="stylesheet" href="./assets/${home?'sections':'interiors'}.css">
<script defer src="./assets/site.js"></script>${home ? '<script defer src="./assets/hero-motion.js"></script>' : ''}
</head><body class="${home?'home':'inner'}"><a class="skip" href="#main">Skip to content</a>
${header(home)}<main id="main" tabindex="-1">${content}</main>${footer()}</body></html>`;
  await writeFile(new URL(`./${key}.html`, import.meta.url),html+'\n');
}
