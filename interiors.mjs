export const investmentSectors = [
  {
    id: 'pharmaceuticals',
    title: 'Pharmaceuticals & Life Sciences',
    description: 'Interests in pharmaceutical manufacturing, active pharmaceutical ingredients, contract development and manufacturing, chemicals and healthcare-related businesses.',
  },
  {
    id: 'real-estate',
    title: 'Global Real Estate',
    description: 'Investments and strategic interests across residential, commercial, mixed-use and development opportunities in international real estate markets.',
  },
  {
    id: 'venture-capital',
    title: 'Venture Capital & Growth Investments',
    description: 'Participation in emerging businesses, entrepreneurial ventures, growth-stage companies and strategic equity opportunities.',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description: 'Interests across hotels, resorts, hospitality assets, leisure developments and related business opportunities.',
  },
  {
    id: 'commerce',
    title: 'Trading & International Commerce',
    description: 'Trading entities, international commerce, commodities, distribution networks and cross-border business opportunities.',
  },
  {
    id: 'engineering',
    title: 'MEP & Engineering Services',
    description: 'Mechanical, electrical and plumbing services, building systems, engineering solutions and infrastructure-related businesses.',
  },
  {
    id: 'trade-finance',
    title: 'Trade Finance & Funding',
    description: 'Interests in trade financing, structured funding, working capital solutions and financial participation supporting domestic and international commerce.',
  },
  {
    id: 'agro-food',
    title: 'Agro, Agriculture & Food Processing',
    description: 'Interests in agricultural businesses, rice milling, grain processing, food manufacturing, agro-processing and integrated agricultural value chains.',
  },
];

const principles = [
  ['Long-term ownership', 'We look for enduring business value and the opportunity to participate in a company’s growth over time.'],
  ['Strategic partnerships', 'We build relationships with entrepreneurs, promoters, operators and business partners who share a long-term vision.'],
  ['Disciplined investment', 'We evaluate opportunities through business fundamentals, strategic alignment and long-term potential.'],
  ['Sustainable value creation', 'We support businesses through strategic participation, relationships and a broader understanding of their markets.'],
];

const approach = [
  'Direct and indirect equity participation',
  'Minority and strategic shareholdings',
  'Long-term business partnerships',
  'Participation in new ventures and acquisitions',
  'Investments in real assets and operating businesses',
  'Selective financial and commercial opportunities',
];

const escape = text => text.replaceAll('&', '&amp;');

const about = `
  <article class="edition-inner page-about">
    <header class="wrap inner-intro inner-split-intro">
      <div>
        <p class="eyebrow">About AR Holdings</p>
        <h1 class="inner-display">Independent perspective.<br>Long-term <em>vision.</em></h1>
      </div>
      <p class="inner-lead">AR Holdings is a personal investment identity representing Abhinav Nallamani’s equity interests, business associations and strategic investments.</p>
    </header>

    <figure class="wrap inner-panorama">
      <img src="./assets/photos/home-real-estate.webp" alt="Tree-lined office buildings in the early evening" width="1080" height="720" fetchpriority="high">
    </figure>

    <section class="wrap inner-section inner-columns" aria-labelledby="promoter-name">
      <div>
        <p class="eyebrow">The promoter</p>
        <h2 class="inner-heading" id="promoter-name">Abhinav<br>Nallamani</h2>
        <p class="inner-roles">Entrepreneur. Investor.<br>Strategic business stakeholder.</p>
      </div>
      <div class="inner-prose">
        <p>Abhinav Nallamani is an entrepreneur and investor based in Hyderabad, India. He began his entrepreneurial journey with a food and beverage venture. He went on to develop experience in imports, agri-based commodity trading, infrastructure, financing and food and beverage businesses.</p>
        <p>His business interests have since broadened to include pharmaceutical and industrial businesses, strategic partnerships and cross-border opportunities. He looks for businesses with long-term potential and participates in their growth through ownership, relationships and disciplined investment.</p>
        <p>Through AR Holdings, Abhinav brings together his personal investment interests and business associations across pharmaceuticals and life sciences, global real estate, venture capital, hospitality, international commerce, engineering services, trade finance and agro-food processing.</p>
        <p>His investment philosophy centres on long-term value creation, aligned partnerships, business fundamentals and a considered approach to opportunities across industries and markets.</p>
      </div>
    </section>

    <section class="inner-tint">
      <div class="wrap inner-section inner-columns" aria-labelledby="global-heading">
        <div>
          <p class="eyebrow">Global perspective</p>
          <h2 class="inner-heading" id="global-heading">India and international markets.</h2>
        </div>
        <div class="inner-prose">
          <p>AR Holdings reflects direct and indirect participation in businesses, partnerships and investment opportunities across India and international markets.</p>
          <p>Cross-border relationships and international partnerships shape this outlook. They connect entrepreneurs, industries and markets, bringing a wider perspective to each opportunity.</p>
          <a class="inner-link" href="./investment-interests.html">Explore investment interests</a>
        </div>
      </div>
    </section>
  </article>`;

const sectorNavigation = investmentSectors.map(({ id, title }) =>
  `<li><a href="#${id}">${escape(title)}</a></li>`
).join('');

const sectorEntries = investmentSectors.map(({ id, title, description }, index) => `
  <section class="inner-sector-entry" id="${id}" aria-labelledby="${id}-title">
    <span class="inner-sector-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
    <div>
      <h2 id="${id}-title">${escape(title)}</h2>
      <p>${description}</p>
    </div>
  </section>`).join('');

const interests = `
  <article class="edition-inner page-interests">
    <header class="wrap inner-visual-intro">
      <div>
        <p class="eyebrow">Investment interests</p>
        <h1 class="inner-display">Across industries and <em>markets.</em></h1>
        <p class="inner-lead">Our interests extend across industries, geographies and opportunities, guided by a consistent investment philosophy.</p>
      </div>
      <figure class="inner-cover">
        <img src="./assets/photos/life-sciences.webp" alt="Amber glass vials on a pharmaceutical production line" width="840" height="560" fetchpriority="high">
      </figure>
    </header>

    <div class="wrap inner-directory">
      <aside class="inner-directory-side" aria-label="Sector index">
        <h2 class="inner-side-title">Eight areas<br> of interest.</h2>
        <p>The sectors describe Abhinav Nallamani’s personal investment interests and strategic business associations.</p>
        <nav aria-label="Jump to a sector">
          <details class="inner-index-menu">
            <summary>Jump to a sector</summary>
            <ol>${sectorNavigation}</ol>
          </details>
        </nav>
      </aside>
      <div class="inner-sector-list">${sectorEntries}</div>
    </div>
  </article>`;

const philosophy = `
  <article class="edition-inner page-philosophy">
    <header class="wrap inner-intro inner-split-intro">
      <div>
        <p class="eyebrow">Investment philosophy</p>
        <h1 class="inner-display">A considered approach to <em>long-term value.</em></h1>
      </div>
      <p class="inner-lead">Our philosophy brings together long-term ownership, aligned partnerships and a close reading of business fundamentals.</p>
    </header>

    <div class="wrap inner-principles-layout">
      <figure class="inner-cover inner-philosophy-image">
        <img src="./assets/photos/venture-capital.webp" alt="Business partners reviewing documents together" width="840" height="560">
      </figure>
      <section class="inner-principles" aria-label="Investment principles">
        ${principles.map(([title, copy]) => `<section><h2>${title}</h2><p>${copy}</p></section>`).join('')}
      </section>
    </div>

    <section class="inner-tint">
      <div class="wrap inner-section inner-columns" aria-labelledby="approach-heading">
        <div>
          <p class="eyebrow">Our approach</p>
          <h2 class="inner-heading" id="approach-heading">How we participate.</h2>
          <p class="inner-body">AR Holdings takes an independent and flexible approach to business participation. The form of involvement depends on the opportunity, its ownership structure and its market.</p>
        </div>
        <ul class="inner-approach">${approach.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
    </section>
  </article>`;

const contact = `
  <article class="edition-inner page-contact">
    <div class="wrap inner-contact">
      <header>
        <p class="eyebrow">Contact</p>
        <h1 class="inner-display">Building relationships.<br>Exploring <em>opportunities.</em></h1>
        <p class="inner-lead">AR Holdings welcomes professional engagement with business owners, entrepreneurs, investors and strategic partners.</p>
      </header>
      <section class="inner-correspondence" aria-labelledby="email-heading">
        <h2 id="email-heading">Email correspondence</h2>
        <div>
          <address>office@arholdings.com</address>
          <p>Proposed address · pending confirmation</p>
        </div>
      </section>
    </div>
  </article>`;

export const interiorPages = {
  about,
  'investment-interests': interests,
  philosophy,
  contact,
};
