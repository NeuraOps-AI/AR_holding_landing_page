const principles = [
  ['Long-term ownership', 'We look for businesses with the fundamentals to create value over time. Our interest in an opportunity extends beyond its immediate prospects.'],
  ['Strategic partnerships', 'We work with entrepreneurs, promoters and operators who share a long-term view of their business and the markets they serve.'],
  ['Disciplined investment', 'We consider the underlying business, the fit with our experience and the role we can play in its development.'],
];

const investmentForms = [
  ['Direct equity', 'An ownership interest held directly in a business.'],
  ['Indirect equity', 'Participation in a business through an investment or ownership structure.'],
  ['Minority holdings', 'An equity interest alongside a business’s promoters and other shareholders.'],
  ['Strategic holdings', 'A shareholding that supports a longer-term business relationship.'],
  ['Business partnerships', 'Long-term participation with entrepreneurs, operators or business partners.'],
  ['New ventures', 'Participation in emerging businesses and entrepreneurial ventures.'],
  ['Acquisitions', 'Opportunities to take an ownership interest in an established business.'],
  ['Real assets', 'Interests in physical assets, including property and development opportunities.'],
  ['Operating businesses', 'Participation in companies that produce goods or provide services.'],
];

const number = index => String(index + 1).padStart(2, '0');
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function renderHomeSections(investmentSectors) {
  const principlesMarkup = principles.map(([title, copy]) =>
    `<div class="approach-principle"><h3>${title}</h3><p>${copy}</p></div>`
  ).join('\n');

  const cards = investmentForms.map(([title, copy], index) =>
    `<article class="investment-form"><span class="form-index">${number(index)}</span><span class="form-sign" aria-hidden="true"></span><h3>${title}</h3><p>${copy}</p></article>`
  ).join('\n');
  const disclosures = investmentForms.map(([title, copy], index) =>
    `<details name="investment-forms"><summary><span class="form-index">${number(index)}</span><span>${title}</span><span class="form-sign" aria-hidden="true"></span></summary><p>${copy}</p></details>`
  ).join('\n');
  const sectors = investmentSectors.map(({ id, title }, index) =>
    `<li><a href="./investment-interests.html#${encodeURIComponent(id)}"><span class="focus-index" aria-hidden="true">${number(index)}</span><span>${escape(title)}</span></a></li>`
  ).join('\n');

  return `
    <section id="approach" class="home-approach" aria-labelledby="home-approach-heading">
      <div class="approach-heading-row">
        <p class="eyebrow">Our approach</p>
        <h2 id="home-approach-heading" class="approach-display">An owner’s<br><em>perspective.</em></h2>
        <p class="approach-lead">Three principles guide the way we consider an investment and the people we choose to work with.</p>
      </div>
      <div class="approach-principles">${principlesMarkup}</div>
    </section>
    <section id="criteria" class="home-criteria" aria-labelledby="home-criteria-heading">
      <span class="criteria-count" aria-hidden="true">${investmentForms.length}</span>
      <div class="criteria-introduction">
        <p class="eyebrow">Forms of participation</p>
        <h2 class="criteria-display" id="home-criteria-heading">Ways to<br><em>participate.</em></h2>
        <p>Our role depends on the opportunity. It may begin with a minority shareholding, a new venture with a partner or a direct interest in an established business.</p>
      </div>
      <div class="criteria-cards">${cards}</div>
      <div class="criteria-disclosures">${disclosures}</div>
    </section>
    <section id="sectors" class="home-focus" aria-labelledby="home-focus-heading">
      <figure class="focus-photo">
        <img src="./assets/photos/focus.webp" width="1400" height="1700" alt="Aerial view of cargo terminals, shipping lanes and cranes at the Port of Vancouver" loading="lazy" decoding="async">
        <figcaption>Port of Vancouver, Canada</figcaption>
      </figure>
      <div class="focus-editorial">
        <p class="eyebrow">Investment interests</p>
        <h2 class="focus-display" id="home-focus-heading">Eight sectors.<br>One long-term<br><em>perspective.</em></h2>
        <div class="focus-description">
          <p>Our interests span established businesses, emerging ventures and real assets across India and international markets.</p>
          <p>They reflect the promoter’s experience in operating businesses, building partnerships and connecting industries across borders.</p>
        </div>
        <ol class="focus-directory">${sectors}</ol>
      </div>
    </section>
    <section class="home-thesis" aria-labelledby="home-thesis-heading">
      <h2 class="eyebrow" id="home-thesis-heading">Our philosophy</h2>
      <p class="thesis-statement">We look for sound businesses and people who share our long-term view.</p>
      <a href="./philosophy.html" class="thesis-link">Investment philosophy <span aria-hidden="true">↗</span></a>
    </section>`;
}
