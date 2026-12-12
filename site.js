const ROOT = new URL('./', document.currentScript.src);
const email = 'jchen823@asu.edu';
const github = 'https://github.com/yohoo217';
const linkedin = 'https://www.linkedin.com/in/jyun-yan-chen-3a746422b/';

const projects = {
  ads: {
    number: '01', category: 'Advertising operations', title: 'Ad-Creation Automation',
    summary: 'Creative operations involved checking inputs, uploading assets, and creating ads in seven different formats. This tool brings those repetitive steps into one guided workflow so teams can catch errors before submission.',
    contribution: 'I built the Flask interface, Playwright browser automation, and MongoDB-backed workflow. The automation reduced related manual QA effort by 40% while keeping validation visible to the operator.',
    detail: 'Seven advertising formats', visual: 'Ad creation', tone: 'orange',
    url: 'https://github.com/yohoo217/ad-automation-scripts', linkText: 'View repository'
  },
  desk: {
    number: '02', category: 'Computer vision', title: 'DeskGuard',
    summary: 'A local computer vision experiment for deciding when a desk scene should trigger an alert. The dataset includes positive, negative, and difficult negative examples, so the demo can be checked against cases that look similar.',
    contribution: 'I built the observation-to-decision flow and temporal logic that considers changes over time instead of relying on a single frame. Unit tests exercise the decision behavior; this remains a local demo.',
    detail: 'Computer vision demo', visual: 'DeskGuard', tone: 'blue'
  },
  game: {
    number: '03', category: 'Applied machine learning', title: 'AI Game Agent',
    summary: 'An arcade-game learning project built around a practical question: how can an agent decide when to move as platforms fall? The environment turns each game state into observations and exposes actions the agent can try.',
    contribution: 'I use Python and PyTorch to explore the training loop and compare behavior over repeated play. This is an experiment in observations, actions, and evaluation, not a claim of a solved game.',
    detail: 'Arcade game learning experiment', visual: 'Game agent', tone: 'blue'
  },
  maker: {
    number: '04', category: 'Product engineering', title: 'DevilMaker',
    summary: 'A place where makers can share an idea, attach an image or STL model, and discuss how to turn it into a physical object. Visitors can post with a nickname, browse approved ideas, and reply to a particular project version.',
    contribution: 'I built the Nuxt and Vue interface, TypeScript server routes, SQLite storage, file previews, and an admin review flow for posts and edits. Private edit links let authors propose changes without requiring accounts.',
    detail: 'Maker discussion board', visual: 'DevilMaker', tone: 'ink',
    url: 'https://github.com/yohoo217/DevilMaker', linkText: 'View repository'
  },
  quest: {
    number: '05', category: 'Connected devices', title: 'Quest 3 IoT Control',
    summary: 'A mixed reality interaction prototype connecting a hand gesture to a real device. Pinching in the Quest 3 view sends an MQTT command that toggles a physical relay and LED.',
    contribution: 'The scene also shows a digital twin of the device, making the relationship between the virtual control and physical state easier to follow. The project explores the full gesture-to-message-to-device path.',
    detail: 'Gesture → MQTT → device', visual: 'Quest 3 IoT', tone: 'green'
  },
  ptt: {
    number: '06', category: 'Data workflow', title: 'PTT Scraper & Analysis',
    summary: 'A data workflow for turning PTT discussions into something easier to inspect. Python scripts collect posts and comments through an API, organize the text, and prepare it for analysis.',
    contribution: 'The resulting structured output is exported to Google Sheets for review. The project focuses on the path from collection to a usable table rather than a polished standalone product.',
    detail: 'Collect / analyze / export', visual: 'PTT analysis', tone: 'ink'
  },
  fab: {
    number: '07', category: 'Equipment monitoring · In progress', title: 'FabGuard',
    summary: 'A fault replay and monitoring prototype for semiconductor equipment software. A Python simulator produces sensor readings and deadline faults, which travel through TCP telemetry to a FastAPI service and a live React dashboard.',
    contribution: 'I connected anomaly detection, explicit limit checks, SQLite event logs, and replay reports so abnormal runs can be inspected. The C++ agent has been tested in Linux host mode; QNX target execution remains to be validated.',
    detail: 'Prototype in progress', visual: 'FabGuard', tone: 'green'
  },
  crm: {
    number: '08', category: 'Full-stack product', title: 'Course-Booking CRM',
    summary: 'A bilingual course-booking application with separate workflows for different user roles. It brings scheduling and customer management into one web interface.',
    contribution: 'The repository documents the booking and role-based product flow. This project was part of the original portfolio and remains relevant to full-stack roles.',
    detail: 'Bilingual booking', visual: 'Course booking', tone: 'green',
    url: 'https://github.com/yohoo217/corrine-vue3-crm', linkText: 'View repository'
  },
  marketing: {
    number: '09', category: 'Full-stack product', title: 'Marketing Creative Platform',
    summary: 'A workspace for marketing creative work that connects the web experience to cloud delivery. The project focuses on presenting and moving creative output through a product workflow.',
    contribution: 'The original portfolio highlighted its server-rendered workspace. The source repository shows the implementation and scope.',
    detail: 'Creative workspace', visual: 'Creative platform', tone: 'blue',
    url: 'https://github.com/yohoo217/market_creative', linkText: 'View repository'
  },
  dsp: {
    number: '10', category: 'Advertising data', title: 'DSP Performance Monitor',
    summary: 'An operational view of advertising performance data. It turns dense DSP reporting signals into a format that can be reviewed for changes and possible follow-up.',
    contribution: 'The original portfolio described a Google Apps Script and Sheets workflow for decisions and alerts. The repository contains the implementation.',
    detail: 'Reporting and alerts', visual: 'DSP monitor', tone: 'orange',
    url: 'https://github.com/yohoo217/aotter_gas_dsp_detecter', linkText: 'View repository'
  }
};

const editions = {
  home: {
    label: 'Selected work', title: 'Engineering ideas into useful systems.',
    intro: 'I’m Jyun-Yan Chen, an AI graduate student at Arizona State University and a former Technical Solutions Engineer at Aotter. I build software, automation, and applied AI around real workflows.',
    workIntro: 'A selection of work across advertising technology, AI, and connected systems.',
    art: 'Build.<br>Test.<br>Make useful.', feature: 'ads', order: ['ads', 'crm', 'marketing', 'dsp', 'desk', 'maker', 'fab'],
    experienceIntro: 'Three and a half years translating product needs into tools, integrations, and reliable operations.'
  },
  adtech: {
    label: 'Advertising technology', title: 'Making digital advertising work better.',
    intro: 'I build the tools behind advertising workflows: creative operations, validation, publisher integrations, and the fixes that make production work smoother.',
    workIntro: 'Advertising operations first, with supporting work in data and product engineering.',
    art: 'Ideas<br>meet<br>delivery.', feature: 'ads', order: ['ads', 'dsp', 'ptt', 'marketing', 'maker'],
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
    art: 'Define.<br>Build.<br>Ship.', feature: 'maker', order: ['maker', 'crm', 'marketing', 'ads', 'ptt'],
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
const helperCharacters = {
  home: {name: 'Pip', label: 'Smiling pencil character', svg: '<path d="M27 68 53 12q5-9 14-4l9 5q8 5 4 13L54 82 27 95Z" fill="#f6c65b" stroke="#273136" stroke-width="3"/><path d="m27 68 27 14-27 13Z" fill="#e8bf96" stroke="#273136" stroke-width="3"/><path d="m27 95 7-13 6 7Z" fill="#273136"/><path d="m53 12 23 14" stroke="#fff2c5" stroke-width="4"/><circle cx="49" cy="54" r="2.5"/><circle cx="62" cy="59" r="2.5"/><path d="M49 66q5 7 12 2" fill="none" stroke="#273136" stroke-width="2" stroke-linecap="round"/>'},
  adtech: {name: 'Echo', label: 'Smiling megaphone character', svg: '<path d="M14 38h20l36-20v52L34 52H14q-5 0-5-5v-4q0-5 5-5Z" fill="#f05225" stroke="#273136" stroke-width="3" stroke-linejoin="round"/><path d="m20 52 8 28h15l-9-28" fill="#ffb593" stroke="#273136" stroke-width="3"/><path d="M71 30q12 14 0 28" fill="none" stroke="#f05225" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="40" r="2.5" fill="#273136"/><circle cx="49" cy="34" r="2.5" fill="#273136"/><path d="M39 47q6 5 12-1" fill="none" stroke="#273136" stroke-width="2" stroke-linecap="round"/>'},
  ai: {name: 'Byte', label: 'Smiling robot character', svg: '<path d="M44 10v12m0-12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" fill="#a9c6ff" stroke="#273136" stroke-width="3"/><rect x="10" y="22" width="68" height="58" rx="15" fill="#b9d2ff" stroke="#273136" stroke-width="3"/><rect x="18" y="33" width="52" height="35" rx="10" fill="#f6f9ff"/><circle cx="32" cy="49" r="4" fill="#315ec5"/><circle cx="56" cy="49" r="4" fill="#315ec5"/><path d="M37 59q7 6 14 0" fill="none" stroke="#315ec5" stroke-width="2" stroke-linecap="round"/><path d="M10 43H4m74 0h6" stroke="#273136" stroke-width="4" stroke-linecap="round"/>'},
  systems: {name: 'Pulse', label: 'Smiling microchip character', svg: '<rect x="16" y="19" width="56" height="62" rx="11" fill="#8fd0af" stroke="#173b31" stroke-width="3"/><path d="M27 12v7m17-7v7m17-7v7M27 81v7m17-7v7m17-7v7M9 34h7M9 51h7M9 67h7m56-33h7m-7 17h7m-7 16h7" stroke="#173b31" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="46" r="3" fill="#173b31"/><circle cx="54" cy="46" r="3" fill="#173b31"/><path d="M36 60q8 6 16 0" fill="none" stroke="#173b31" stroke-width="2.5" stroke-linecap="round"/><path d="M24 29h40" stroke="#c9efdb" stroke-width="2"/>'},
  software: {name: 'Clip', label: 'Smiling paperclip character', svg: '<path class="clip-shadow" d="M45 10c18 0 30 12 30 29v34c0 13-9 22-22 22s-22-9-22-22V34c0-8 5-13 12-13s12 5 12 13v37c0 4-2 6-5 6s-5-2-5-6V39"/><path class="clip-body" d="M45 10c18 0 30 12 30 29v34c0 13-9 22-22 22s-22-9-22-22V34c0-8 5-13 12-13s12 5 12 13v37c0 4-2 6-5 6s-5-2-5-6V39"/><ellipse cx="45" cy="48" rx="4" ry="6" fill="#fff"/><ellipse cx="59" cy="48" rx="4" ry="6" fill="#fff"/><circle class="clip-eye" cx="46" cy="49" r="2" fill="#172029"/><circle class="clip-eye" cx="60" cy="49" r="2" fill="#172029"/><path d="M47 59q7 7 14 0" fill="none" stroke="#172029" stroke-width="2.5" stroke-linecap="round"/>'}
};

function projectMarkup(id, index) {
  const p = projects[id];
  return `<article class="project ${index === 0 ? 'project-feature' : ''}">
    <div class="project-copy"><span class="project-category">${p.category}</span><h3>${p.title}</h3><p>${p.summary}</p><button class="project-open" type="button" data-project="${id}" aria-label="Read more about ${p.title}">Read project <span aria-hidden="true">↗</span></button></div>
  </article>`;
}

document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="${routeLink('home')}" aria-label="Jyun-Yan Chen, home">JY<span class="brand-dot">.</span></a>
    <nav class="main-nav" aria-label="Portfolio tabs"><a href="#home" data-tab="home">Home</a><a href="#work" data-tab="work">Work</a><a href="#experience" data-tab="experience">Experience</a><a href="#about" data-tab="about">About</a><a href="#contact" data-tab="contact">Contact</a></nav>
  </div></header>
  <main id="main">
    <section class="hero shell" id="home" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="edition-label">${edition.label} <span>— Jyun-Yan Chen</span></p><h1 id="hero-title">${edition.title}</h1><p class="hero-intro">${edition.intro}</p><img class="name-panorama" src="${new URL('name-panorama.svg', ROOT).href}" alt="Jyun-Yan Chen typographic illustration"><div class="hero-actions"><a class="button" href="#work">Explore work <span aria-hidden="true">↗</span></a><button class="theme-icon" type="button" aria-label="Animate ${edition.label} icon" aria-pressed="false" title="Tap to animate"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[editionKey]}</svg></button></div></div>
      <div class="hero-art" aria-hidden="true"><div class="art-rule"></div><span class="art-word">${edition.art}</span><span class="art-caption">JY / Selected work</span></div>
    </section>
    <div class="edition-bar"><div class="shell edition-inner"><span>Explore by focus</span><nav aria-label="Portfolio editions">${Object.entries(editions).map(([key, e]) => `<a href="${routeLink(key)}" ${key === editionKey ? 'aria-current="page"' : ''}>${e.label}</a>`).join('')}</nav></div></div>
    <section class="section shell" id="work" aria-labelledby="work-title"><div class="section-intro"><span class="section-number">01 / Work</span><div><h2 id="work-title">Selected work<span class="period">.</span></h2><p>${edition.workIntro}</p></div></div><div class="project-list">${edition.order.map(projectMarkup).join('')}</div><div class="project-pagination" aria-label="Project pages"><button class="page-prev" type="button" aria-label="Previous projects">← Previous</button><span class="page-status" aria-live="polite"></span><button class="page-next" type="button" aria-label="Next projects">Next →</button></div></section>
    <section class="experience-section" id="experience" aria-labelledby="experience-title"><div class="shell"><div class="section-intro"><span class="section-number">02 / Experience</span><div><h2 id="experience-title">Built in production<span class="period">.</span></h2><p>${edition.experienceIntro}</p></div></div><div class="experience-row"><span class="experience-date">2023 — 2026<br>Taipei, Taiwan</span><div><h3>Technical Solutions Engineer <span>at Aotter Inc.</span></h3><p>Built an operations platform MVP in eight weeks, reducing power-user effort by 50%. Automated workflows for seven advertising formats, reducing related manual QA by 40%. Diagnosed SDK integration issues for more than 20 publisher partners across Web, iOS, and Android.</p><img class="experience-image" src="${new URL('moptt-mobile.png', ROOT).href}" alt="Mo PTT mobile app screenshot"></div></div><div class="experience-row"><span class="experience-date">2021 — 2022<br>Taipei, Taiwan</span><div><h3>Bilingual STEM Curriculum Designer & Instructor <span>at Gymboree Education</span></h3><p>Designed and delivered more than ten bilingual STEM courses per week for young learners.</p></div></div></div></section>
    <section class="section shell about-section" id="about" aria-labelledby="about-title"><div class="section-intro"><span class="section-number">03 / About</span><div><h2 id="about-title">Curious by nature.<br>Practical by training.</h2></div></div><div class="about-columns"><p>I’m pursuing an M.S. in Artificial Intelligence at Arizona State University. My work connects software implementation with the people and systems using it.</p><div><h3>Education</h3><p>Arizona State University<br>M.S. Artificial Intelligence · Expected May 2028</p><p>Tzu Chi University<br>B.Ed. Child Development and Family Studies · 2017</p><h3>Working languages</h3><p>English and Mandarin</p></div></div></section>
    <section class="contact-section" id="contact"><div class="shell contact-inner"><span class="section-number">04 / Contact</span><div><h2>Let’s make something useful.</h2><a href="mailto:${email}" class="contact-email">${email} <span aria-hidden="true">↗</span></a><div class="socials">${external(github, 'GitHub')}${external(linkedin, 'LinkedIn')}</div></div></div></section>
  </main><footer class="shell footer"><span>© ${new Date().getFullYear()} Jyun-Yan Chen</span><a href="#home" data-tab="home">Back to home ↑</a></footer>
  <dialog class="project-dialog" aria-labelledby="project-dialog-title"><button class="dialog-close" type="button" aria-label="Close project details">×</button><div class="dialog-content"></div></dialog>
  <aside class="helper is-closed" aria-label="Portfolio guide">
    <div class="helper-bubble" id="helper-bubble" role="status" aria-live="polite">
      <button class="helper-close" type="button" aria-label="Close helper tip">×</button>
      <strong>Hi, I’m ${helperCharacters[editionKey].name}.</strong><p class="helper-message"></p>
      <button class="helper-action" type="button"></button>
    </div>
    <button class="helper-character" type="button" aria-label="Open ${helperCharacters[editionKey].name} portfolio helper" aria-expanded="false" aria-controls="helper-bubble" title="Ask ${helperCharacters[editionKey].name} for a tip">
      <svg viewBox="0 0 88 100" role="img" aria-label="${helperCharacters[editionKey].label}" xmlns="http://www.w3.org/2000/svg">${helperCharacters[editionKey].svg}</svg>
    </button>
  </aside>`;

const panels = ['home', 'work', 'experience', 'about', 'contact'];
function showTab(id, scroll = false) {
  const selected = panels.includes(id) ? id : 'home';
  panels.forEach(panel => { document.getElementById(panel).hidden = panel !== selected; });
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (typeof updateHelper === 'function') updateHelper(selected);
  if (scroll) document.getElementById(selected).scrollTop = 0;
}
document.querySelectorAll('[data-tab], .hero-actions .button').forEach(link => link.addEventListener('click', event => {
  const id = link.getAttribute('href').slice(1);
  if (!panels.includes(id)) return;
  event.preventDefault();
  history.pushState(null, '', `#${id}`);
  showTab(id, true);
}));
window.addEventListener('popstate', () => showTab(location.hash.slice(1)));
const pageSize = 4;
let projectPage = 0;
const projectCards = [...document.querySelectorAll('.project')];
const pageCount = Math.ceil(projectCards.length / pageSize);
const pagePrev = document.querySelector('.page-prev');
const pageNext = document.querySelector('.page-next');
document.querySelector('.project-pagination').hidden = pageCount === 1;
function showProjectPage(page) {
  projectPage = Math.min(Math.max(page, 0), pageCount - 1);
  projectCards.forEach((card, index) => { card.hidden = Math.floor(index / pageSize) !== projectPage; });
  pagePrev.disabled = projectPage === 0;
  pageNext.disabled = projectPage === pageCount - 1;
  document.querySelector('.page-status').textContent = `${projectPage + 1} / ${pageCount}`;
}
pagePrev.addEventListener('click', () => showProjectPage(projectPage - 1));
pageNext.addEventListener('click', () => showProjectPage(projectPage + 1));
showProjectPage(0);
const projectDialog = document.querySelector('.project-dialog');
let projectTrigger;
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
  const p = projects[button.dataset.project];
  projectTrigger = button;
  projectDialog.querySelector('.dialog-content').innerHTML = `<span class="project-category">${p.category}</span><h2 id="project-dialog-title">${p.title}</h2><p>${p.summary}</p><h3>What I built</h3><p>${p.contribution}</p>${p.url ? external(p.url, p.linkText, 'text-link') : ''}`;
  projectDialog.showModal();
}));
projectDialog.querySelector('.dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog.addEventListener('close', () => projectTrigger?.focus());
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
  home: {text: `Welcome to the ${edition.label.toLowerCase()} edition. Choose a tab to explore.`, action: 'Explore projects', target: 'work'},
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
updateHelper(panels.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home');
helperToggle.addEventListener('click', () => {
  const open = helper.classList.toggle('is-closed') === false;
  helperToggle.setAttribute('aria-expanded', String(open));
  helperToggle.setAttribute('aria-label', `${open ? 'Close' : 'Open'} ${helperCharacters[editionKey].name} portfolio helper`);
  helperToggle.classList.remove('is-waving');
  void helperToggle.offsetWidth;
  helperToggle.classList.add('is-waving');
});
helper.querySelector('.helper-close').addEventListener('click', () => {
  helper.classList.add('is-closed');
  helperToggle.setAttribute('aria-expanded', 'false');
  helperToggle.setAttribute('aria-label', `Open ${helperCharacters[editionKey].name} portfolio helper`);
  helperToggle.focus();
});
helperAction.addEventListener('click', () => {
  const target = helperAction.dataset.target;
  if (target === 'email') { location.href = `mailto:${email}`; return; }
  history.pushState(null, '', `#${target}`);
  showTab(target, true);
});
showTab(location.hash.slice(1));
