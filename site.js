const ROOT = new URL('./', document.currentScript.src);
const email = 'jchen823@asu.edu';
const github = 'https://github.com/yohoo217';
const linkedin = 'https://www.linkedin.com/in/jyun-yan-chen-3a746422b/';

const projects = {
  ads: {
    number: '01', category: 'Advertising operations', title: 'Ad-Creation Automation',
    summary: 'A guided workflow for validation, image uploads, and batch creation across seven advertising formats.',
    contribution: 'Built with Flask, Playwright, and MongoDB. Reduced related manual QA effort by 40%.',
    detail: 'Seven ad formats', visual: 'AD / 07', tone: 'orange',
    url: 'https://github.com/yohoo217/ad-automation-scripts', linkText: 'View repository'
  },
  desk: {
    number: '02', category: 'Computer vision', title: 'DeskGuard',
    summary: 'A local computer vision demo that captures positive, negative, and hard-negative examples.',
    contribution: 'Built temporal decision logic and verified it with unit tests.',
    detail: 'Observation → decision', visual: 'CV / 02', tone: 'blue'
  },
  game: {
    number: '03', category: 'Applied machine learning', title: 'AI Game Agent',
    summary: 'A Python and PyTorch agent exploring when to move across falling platforms in an arcade game.',
    contribution: 'Explores observations, actions, and measured changes in behavior.',
    detail: 'Observe / act / learn', visual: 'ML / 03', tone: 'blue'
  },
  maker: {
    number: '04', category: 'Product engineering', title: 'DevilMaker',
    summary: 'A discussion board for maker ideas with anonymous posting, image uploads, and STL previews.',
    contribution: 'Built with Nuxt, Vue, TypeScript, and SQLite.',
    detail: 'Ideas into objects', visual: 'DM / 04', tone: 'ink',
    url: 'https://github.com/yohoo217/DevilMaker', linkText: 'View repository'
  },
  quest: {
    number: '05', category: 'Connected devices', title: 'Quest 3 IoT Control',
    summary: 'A pinch gesture on Quest 3 toggles a physical relay and LED over MQTT.',
    contribution: 'The mixed reality view includes a digital twin of the device.',
    detail: 'Gesture → MQTT → device', visual: 'XR / 05', tone: 'green'
  },
  ptt: {
    number: '06', category: 'Data workflow', title: 'PTT Scraper & Analysis',
    summary: 'Python scrapers collect posts and comments via API, analyze them, and export structured data.',
    contribution: 'Review-ready output in Google Sheets.',
    detail: 'Collect / analyze / export', visual: 'DATA / 06', tone: 'ink'
  },
  fab: {
    number: '07', category: 'Equipment monitoring · In progress', title: 'FabGuard',
    summary: 'A semiconductor equipment monitoring prototype for the QNX Global Hackathon.',
    contribution: 'Work in progress: Python simulation, FastAPI telemetry, anomaly alerts, and a monitoring dashboard.',
    detail: 'Prototype in progress', visual: 'FG / 07', tone: 'green'
  }
};

const editions = {
  home: {
    label: 'Selected work', title: 'Engineering ideas into useful systems.',
    intro: 'I’m Jyun-Yan Chen, an AI graduate student at Arizona State University and a former Technical Solutions Engineer at Aotter. I build software, automation, and applied AI around real workflows.',
    workIntro: 'A selection of work across advertising technology, AI, and connected systems.',
    art: 'Build.<br>Test.<br>Make useful.', feature: 'ads', order: ['ads', 'desk', 'maker', 'fab'],
    experienceIntro: 'Three and a half years translating product needs into tools, integrations, and reliable operations.'
  },
  adtech: {
    label: 'Advertising technology', title: 'Making digital advertising work better.',
    intro: 'I build the tools behind advertising workflows: creative operations, validation, publisher integrations, and the fixes that make production work smoother.',
    workIntro: 'Advertising operations first, with supporting work in data and product engineering.',
    art: 'Ideas<br>meet<br>delivery.', feature: 'ads', order: ['ads', 'ptt', 'maker', 'desk'],
    experienceIntro: 'At Aotter, I worked where advertising products, engineering, and publisher needs meet.'
  },
  ai: {
    label: 'AI & machine learning', title: 'From an idea to observable behavior.',
    intro: 'I’m studying AI at Arizona State University and building practical projects that make model behavior visible, testable, and useful.',
    workIntro: 'Applied projects that connect models with evaluation, software, and real use.',
    art: 'Observe.<br>Learn.<br>Verify.', feature: 'desk', order: ['desk', 'game', 'fab', 'ads'],
    experienceIntro: 'My production software background shapes how I build and test AI systems.'
  },
  systems: {
    label: 'Systems & semiconductor', title: 'Software for the physical world.',
    intro: 'I’m exploring equipment monitoring and AI infrastructure through prototypes, connected devices, and a background in automation and cross-platform integration.',
    workIntro: 'Monitoring, device interaction, and the software that connects operational systems.',
    art: 'Signal.<br>System.<br>Response.', feature: 'fab', order: ['fab', 'quest', 'ads', 'desk'],
    experienceIntro: 'I bring experience in debugging Web, iOS, and Android integrations for publisher partners.'
  },
  software: {
    label: 'Software engineering', title: 'Practical software, built end to end.',
    intro: 'I turn messy workflows into usable products and reliable integrations, from browser automation and APIs to full-stack applications.',
    workIntro: 'Products and internal tools built around clear workflows and maintainable behavior.',
    art: 'Define.<br>Build.<br>Ship.', feature: 'maker', order: ['maker', 'ads', 'ptt', 'quest'],
    experienceIntro: 'I’ve delivered internal tools and supported production integrations across platforms.'
  }
};

const route = location.pathname.split('/').filter(Boolean).at(-1);
const editionKey = Object.hasOwn(editions, route) ? route : 'home';
const edition = editions[editionKey];
document.documentElement.dataset.edition = editionKey;
document.title = `${edition.label} — Jyun-Yan Chen`;

const routeLink = key => key === 'home' ? ROOT.href : new URL(`${key}/`, ROOT).href;
const external = (url, text, className = '') => `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${text}<span aria-hidden="true">↗</span></a>`;
const icons = {
  home: '<path d="M5 18V6l7 6 7-6v12"/><circle cx="12" cy="12" r="2"/>',
  adtech: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  ai: '<circle cx="5" cy="12" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M7 11 16 6M7 13l9 5M18 7v10"/>',
  systems: '<path d="M2 12h4l2-5 4 10 3-7 2 2h5"/>',
  software: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 17h7m-3.5-3.5v7"/>'
};

function projectMarkup(id, index) {
  const p = projects[id];
  return `<article class="project ${index === 0 ? 'project-feature' : ''}">
    <div class="project-visual tone-${p.tone}" aria-hidden="true"><span class="visual-index">${p.number} / JY</span><span class="visual-word">${p.visual}</span><span class="visual-detail">${p.detail}</span></div>
    <div class="project-copy"><span class="project-category">${p.category}</span><h3>${p.title}</h3><p>${p.summary}</p><p class="project-contribution">${p.contribution}</p>${p.url ? external(p.url, p.linkText, 'text-link') : ''}</div>
  </article>`;
}

document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="${routeLink('home')}" aria-label="Jyun-Yan Chen, home">JY<span class="brand-dot">.</span></a>
    <nav class="main-nav" aria-label="Portfolio tabs"><a href="#work" data-tab="work">Work</a><a href="#experience" data-tab="experience">Experience</a><a href="#about" data-tab="about">About</a><a href="#contact" data-tab="contact">Contact</a></nav>
  </div></header>
  <main id="main">
    <section class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="edition-label">${edition.label} <span>— Jyun-Yan Chen</span></p><h1 id="hero-title">${edition.title}</h1><p class="hero-intro">${edition.intro}</p><div class="hero-actions"><a class="button" href="#work">Explore work <span aria-hidden="true">↗</span></a><button class="theme-icon" type="button" aria-label="Animate ${edition.label} icon" aria-pressed="false" title="Tap to animate"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[editionKey]}</svg></button></div></div>
      <div class="hero-art" aria-hidden="true"><div class="art-rule"></div><span class="art-word">${edition.art}</span><span class="art-caption">JY / Selected work</span></div>
    </section>
    <div class="edition-bar"><div class="shell edition-inner"><span>Explore by focus</span><nav aria-label="Portfolio editions">${Object.entries(editions).map(([key, e]) => `<a href="${routeLink(key)}" ${key === editionKey ? 'aria-current="page"' : ''}>${e.label}</a>`).join('')}</nav></div></div>
    <section class="section shell" id="work" aria-labelledby="work-title"><div class="section-intro"><span class="section-number">01 / Work</span><div><h2 id="work-title">Selected work<span class="period">.</span></h2><p>${edition.workIntro}</p></div></div><div class="project-list">${edition.order.map(projectMarkup).join('')}</div></section>
    <section class="experience-section" id="experience" aria-labelledby="experience-title"><div class="shell"><div class="section-intro"><span class="section-number">02 / Experience</span><div><h2 id="experience-title">Built in production<span class="period">.</span></h2><p>${edition.experienceIntro}</p></div></div><div class="experience-row"><span class="experience-date">2023 — 2026<br>Taipei, Taiwan</span><div><h3>Technical Solutions Engineer <span>at Aotter Inc.</span></h3><p>Built an operations platform MVP in eight weeks, reducing power-user effort by 50%. Automated workflows for seven advertising formats, reducing related manual QA by 40%. Diagnosed SDK integration issues for more than 20 publisher partners across Web, iOS, and Android.</p></div></div><div class="experience-row"><span class="experience-date">2021 — 2022<br>Taipei, Taiwan</span><div><h3>Bilingual STEM Curriculum Designer & Instructor <span>at Gymboree Education</span></h3><p>Designed and delivered more than ten bilingual STEM courses per week for young learners.</p></div></div></div></section>
    <section class="section shell about-section" id="about" aria-labelledby="about-title"><div class="section-intro"><span class="section-number">03 / About</span><div><h2 id="about-title">Curious by nature.<br>Practical by training.</h2></div></div><div class="about-columns"><p>I’m pursuing an M.S. in Artificial Intelligence at Arizona State University. My work connects software implementation with the people and systems using it.</p><div><h3>Education</h3><p>Arizona State University<br>M.S. Artificial Intelligence · Expected May 2028</p><p>Tzu Chi University<br>B.Ed. Child Development and Family Studies · 2017</p><h3>Working languages</h3><p>English and Mandarin</p></div></div></section>
    <section class="contact-section" id="contact"><div class="shell contact-inner"><span class="section-number">04 / Contact</span><div><h2>Let’s make something useful.</h2><a href="mailto:${email}" class="contact-email">${email} <span aria-hidden="true">↗</span></a><div class="socials">${external(github, 'GitHub')}${external(linkedin, 'LinkedIn')}</div></div></div></section>
  </main><footer class="shell footer"><span>© ${new Date().getFullYear()} Jyun-Yan Chen</span><a href="#main">Back to top ↑</a></footer>
  <aside class="helper is-closed" aria-label="Portfolio guide">
    <div class="helper-bubble" id="helper-bubble" role="status" aria-live="polite">
      <button class="helper-close" type="button" aria-label="Close helper tip">×</button>
      <strong>Hi, I’m Clip.</strong><p class="helper-message"></p>
      <button class="helper-action" type="button"></button>
    </div>
    <button class="helper-character" type="button" aria-label="Open portfolio helper" aria-expanded="false" aria-controls="helper-bubble" title="Ask Clip for a tip">
      <svg viewBox="0 0 88 100" role="img" aria-label="Smiling paperclip character" xmlns="http://www.w3.org/2000/svg">
        <path class="clip-shadow" d="M45 10c18 0 30 12 30 29v34c0 13-9 22-22 22s-22-9-22-22V34c0-8 5-13 12-13s12 5 12 13v37c0 4-2 6-5 6s-5-2-5-6V39"/>
        <path class="clip-body" d="M45 10c18 0 30 12 30 29v34c0 13-9 22-22 22s-22-9-22-22V34c0-8 5-13 12-13s12 5 12 13v37c0 4-2 6-5 6s-5-2-5-6V39"/>
        <ellipse cx="45" cy="48" rx="4" ry="6" fill="#fff"/><ellipse cx="59" cy="48" rx="4" ry="6" fill="#fff"/>
        <circle class="clip-eye" cx="46" cy="49" r="2" fill="#172029"/><circle class="clip-eye" cx="60" cy="49" r="2" fill="#172029"/>
        <path d="M47 59q7 7 14 0" fill="none" stroke="#172029" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    </button>
  </aside>`;

const panels = ['work', 'experience', 'about', 'contact'];
function showTab(id, scroll = false) {
  const selected = panels.includes(id) ? id : 'work';
  panels.forEach(panel => { document.getElementById(panel).hidden = panel !== selected; });
  document.querySelector('.hero').hidden = selected !== 'work';
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (typeof updateHelper === 'function') updateHelper(selected);
  if (scroll) window.scrollTo({top: 0, behavior: 'smooth'});
}
document.querySelectorAll('[data-tab], .hero-actions .button').forEach(link => link.addEventListener('click', event => {
  const id = link.getAttribute('href').slice(1);
  if (!panels.includes(id)) return;
  event.preventDefault();
  history.pushState(null, '', `#${id}`);
  showTab(id, true);
}));
window.addEventListener('popstate', () => showTab(location.hash.slice(1)));
const iconButton = document.querySelector('.theme-icon');
iconButton.addEventListener('click', () => {
  const active = iconButton.getAttribute('aria-pressed') !== 'true';
  iconButton.setAttribute('aria-pressed', String(active));
  document.querySelector('.hero-art').classList.toggle('is-active', active);
});

const helper = document.querySelector('.helper');
const helperToggle = document.querySelector('.helper-character');
const helperAction = document.querySelector('.helper-action');
const helperTips = {
  work: {text: `This ${edition.label.toLowerCase()} edition puts the most relevant projects first.`, action: 'See experience', target: 'experience'},
  experience: {text: 'The Aotter role connects product needs, automation, and publisher integrations.', action: 'Read about Jyun-Yan', target: 'about'},
  about: {text: 'Curious about the work behind this portfolio?', action: 'Explore projects', target: 'work'},
  contact: {text: 'Have a role or project in mind? A short email is a great start.', action: 'Write an email', target: 'email'}
};
function updateHelper(tab) {
  if (!helper) return;
  const tip = helperTips[tab];
  helper.querySelector('.helper-message').textContent = tip.text;
  helperAction.textContent = tip.action + ' ↗';
  helperAction.dataset.target = tip.target;
}
updateHelper(panels.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'work');
helperToggle.addEventListener('click', () => {
  const open = helper.classList.toggle('is-closed') === false;
  helperToggle.setAttribute('aria-expanded', String(open));
  helperToggle.setAttribute('aria-label', open ? 'Close portfolio helper' : 'Open portfolio helper');
  helperToggle.classList.remove('is-waving');
  void helperToggle.offsetWidth;
  helperToggle.classList.add('is-waving');
});
helper.querySelector('.helper-close').addEventListener('click', () => {
  helper.classList.add('is-closed');
  helperToggle.setAttribute('aria-expanded', 'false');
  helperToggle.setAttribute('aria-label', 'Open portfolio helper');
  helperToggle.focus();
});
helperAction.addEventListener('click', () => {
  const target = helperAction.dataset.target;
  if (target === 'email') { location.href = `mailto:${email}`; return; }
  history.pushState(null, '', `#${target}`);
  showTab(target, true);
});
showTab(location.hash.slice(1));
