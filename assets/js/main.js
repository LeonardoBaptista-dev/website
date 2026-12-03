(function () {
  'use strict';

  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
  }

  /* ---------- Textos em inglês (o português está no HTML) ---------- */
  var EN = {
    skip: 'Skip to content',
    homeLabel: 'Leonardo Baptista, home',
    navLabel: 'Sections',
    navAbout: 'About',
    navWork: 'Experience',
    navProjects: 'Projects',
    navEdu: 'Education',
    navContact: 'Contact',
    langShort: 'PT',
    langLabel: 'Ler em português',
    langAttr: 'pt-BR',
    badge: 'Associate degree in Systems Analysis and Development, IFPR, 2026',
    role: 'AI developer and full stack engineer',
    pitch: 'I build web products with applied AI: Python backends, full stack platforms, LLM agents and IoT. Before I wrote code, I spent ten years running my own company.',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    linksLabel: 'Profiles and contact',
    photoAlt: 'Portrait of Leonardo Baptista, smiling, wearing glasses and a grey shirt',
    place: 'Curitiba, Brazil',

    aboutTitle: 'An unusual road into software',
    aboutBody:
      '<p>I spent fifteen years treating patients in integrative health and ten years running a healthy food company I founded myself. I taught myself to code, started shipping websites and systems for clients, and at 36 I placed 9th in the entrance exam at IFPR, the Federal Institute of Paraná.</p>' +
      '<p>Today I build AI platforms for sales teams. I know what it takes to sell, negotiate and look after a customer, so I start every project with the business problem and pick the tools after that.</p>',
    pathLabel: 'Career path',
    p1t: 'Integrative health',
    p1d: 'Acupuncture and naturopathy, seeing patients until 2023.',
    p2t: 'Business owner',
    p2d: 'Founded Integrale Alimentos and ran operations, sales and accounts for ten years.',
    p3t: 'Self-taught developer',
    p3d: 'Websites, systems and automations for guesthouses, a surf school, a law firm and clinics.',
    p4t: 'IFPR and AI',
    p4d: 'Placed 9th in the entrance exam at 36. AI developer since October.',

    expTitle: 'Experience',
    j1when: 'Oct 2024 to present',
    j1role: 'AI Developer',
    j1lead: 'I provide development services to Sucesso em Vendas, a sales solutions company, building AI-powered sales intelligence platforms.',
    j1list:
      '<li>AI sales coaching assistant, on web and mobile.</li>' +
      '<li>Multi-tenant assessment platform for hiring salespeople, with automated reports.</li>' +
      '<li>Generative AI tool that drafts B2B and B2C sales methodologies.</li>' +
      '<li>Orchestration of SDR agents on WhatsApp, including lead reactivation.</li>' +
      '<li>Web platforms for sales management and training, dashboards and BI.</li>' +
      '<li>Automations and integrations with Google Drive, SharePoint, Power BI and e-learning platforms.</li>',
    j1note: 'Around 2,000 commits to the organization since 2024.',
    j2when: 'May to Oct 2024',
    j2role: 'Trainee, Operations, Technology and Innovation',
    j2d: 'Internship. Python automations with user-facing interfaces, Power BI analysis support, software adaptation and testing.',
    j3when: 'Jun 2021 to Apr 2024',
    j3role: 'Web developer',
    j3org: 'Freelance',
    j3d: 'Websites, web systems and automations for guesthouses, a surf school, a law firm and clinics.',
    j4when: 'Feb 2013 to Mar 2023',
    j4role: 'Owner',
    j4d: 'Founded and ran a healthy food company in Curitiba: operations, sales and client relationships.',
    j5when: '2008 to 2023',
    j5role: 'Integrative health',
    j5org: 'Acupuncture and naturopathy',
    j5d: 'Clinical practice with patients.',

    projTitle: 'Projects',
    projIntro: 'Products and systems I build through <a href="https://leonardobaptista-dev.github.io/lb-tecnologia/" target="_blank" rel="noopener">LB Tecnologia</a>, my software company. Most of the code is private; when there is a live version, the link is here.',
    cpTag: 'Main project, in production',
    cpDesc: 'IoT monitoring and certification for the storage of medicinal plants. Sensors track storage conditions, AI writes the report, and the result becomes a certificate anyone can verify.',
    cpLink: 'Open certphyto.com',
    private: 'Private code',
    cpF1t: 'Thesis',
    cpF1d: 'Graded 9.5 out of 10 at IFPR',
    cpF2t: 'Research',
    cpF2d: 'Basis for research and innovation projects at IFPR',
    cpF3t: 'Fairs',
    cpF3d: 'IFTech 2025 and IFTech 2026',
    glDesc: 'SaaS ERP for micro and small businesses: quotes, sales and work orders, inventory, finance and automatic invoicing. Screens adapt to each business segment.',
    cfDesc: 'Sales intelligence for sales reps: quoting, price comparison, contracts, and auditing of orders and commissions.',
    iarDesc: 'Social network for runners, on the web and as an iOS and Android app: live GPS run recording, who you crossed paths with, challenges, badges and rankings, events, groups and race photo sales.',
    iasDesc: 'Social network for surfers, on the web and as an iOS and Android app: feed, profiles, followers and messaging.',
    cbDesc: 'Trading bot with a market regime filter, volume analysis and risk management with stops, partial exits and trailing.',
    avDesc: 'Audiovisual production management system built for the production company: budgets, cast and crew contracts with e-signature, payments, withheld taxes and bank statement reconciliation.',
    maDesc: 'Real estate intelligence for Casagrande Imóveis: value calculator, showcase and panel. I was the technical lead, brought everything live and created the skills that let the client safely evolve the product with an AI agent.',
    plEscT: 'Plantê: online school',
    plEscD: 'Course platform built for a client: student area, store for e-books and products, Mercado Pago payments, lead capture and a sales metrics dashboard.',
    plCorpD: 'Management of workplace wellbeing services for companies: scheduling, role-based portals, anonymous QR code feedback, improvement reports that help renew contracts and an AI support assistant.',
    othersTitle: 'Other work, open source',
    oSites: 'Client website',
    oData: 'Data science',
    oData1: 'Sales forecasting with machine learning',
    oData2: 'Credit card churn analysis',
    oNaturo: 'Patient management with practitioner and client areas and chat',

    eduTitle: 'Education, research and outreach',
    degTitle: 'Associate degree in Systems Analysis and Development',
    degWhere: 'IFPR, Colombo campus, 2024 to 2026. Program rated 5 out of 5 by Brazil’s Ministry of Education.',
    degTcc: 'Thesis: <cite>CertPhyto: an IoT and artificial intelligence platform for monitoring and certifying medicinal plant crops</cite>.',
    sIra: 'Grade point average',
    sIraV: '88.97<small> of 100</small>',
    sTcc: 'Thesis grade',
    sTccV: '9.5',
    resTitle: 'Research and innovation',
    resList:
      '<li>Machine learning applied to the stability of herbal medicines. <span class="muted">Research project, ongoing.</span></li>' +
      '<li>CertPhyto: certifying herbal medicine storage with machine learning. <span class="muted">9th Technology Innovation Fair, IFTech 2025.</span></li>' +
      '<li>IoT platform with AI for certifying medicinal plant crops. <span class="muted">10th Technology Innovation Fair, IFTech 2026.</span></li>' +
      '<li>Presented at the 10th ME²PI, IFPR Colombo’s teaching, outreach, research and innovation showcase (2025), and at Colombo’s municipal Innovation Week.</li>',
    extTitle: 'Outreach and community',
    extList:
      '<li>Organized the short course <cite>Master digital: your business on Google</cite> (2025) for micro-entrepreneurs, as part of the Technology for Your Business program.</li>' +
      '<li>Organized a short course on artificial intelligence for teachers (2026), as part of the Connecting Knowledge program.</li>' +
      '<li>Took part in the first Pint of Science in Colombo (2026) and in IFPR’s Computing Seminars (2025 and 2026).</li>',

    skTitle: 'Skills',
    skAi: 'AI',
    skAiD: 'LLMs (Google Gemini, OpenAI), LangChain, agents, prompt engineering, RAG, machine learning with scikit-learn',
    skBeD: 'Python, FastAPI, Django, Flask, SQLAlchemy, REST APIs, WebSocket, JWT and RBAC authentication',
    skFe: 'Frontend and mobile',
    skData: 'Data',
    skInfraD: 'Docker, Docker Compose, Coolify, Vercel, push-to-deploy, Linux and VPS',
    skIotD: 'Cloud-to-cloud integration (Tuya OpenAPI, Pulsar messaging) and embedded systems',
    skSec: 'Security',
    skSecD: 'LGPD (Brazil’s data protection law), Marco Civil log retention, multi-tenant isolation',
    skBiz: 'Business',
    skBizD: 'Ten years as a business owner, sales, customer service and business planning',

    ctTitle: 'Have a product you want to get off the ground?',
    ctText: 'I am open to roles, projects and conversations about AI for business. I am based in Curitiba, Brazil, and work in a hybrid setup.',
    coLink: 'LB Tecnologia, my company',
    toTop: 'Back to top',

    docTitle: 'Leonardo Baptista | AI developer and full stack engineer',
    docDesc: 'AI developer and full stack engineer in Curitiba, Brazil. Python backends, web platforms, LLM agents and IoT.'
  };

  var PT = { langShort: 'EN', langLabel: 'Read in English', langAttr: 'en' };

  var textNodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');
  var meta = document.querySelector('meta[name="description"]');

  // Guarda o português original do HTML
  textNodes.forEach(function (el) { el._pt = el.innerHTML; });
  attrNodes.forEach(function (el) {
    el._ptAttr = {};
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var name = pair.split(':')[0];
      el._ptAttr[name] = el.getAttribute(name);
    });
  });
  PT.docTitle = document.title;
  PT.docDesc = meta ? meta.getAttribute('content') : '';

  function applyLang(lang) {
    var en = lang === 'en';
    root.setAttribute('lang', en ? 'en' : 'pt-BR');
    root.classList.toggle('is-en', en);

    textNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (en && EN[key] != null) el.innerHTML = EN[key];
      else if (!en && PT[key] != null) el.innerHTML = PT[key];
      else el.innerHTML = el._pt;
    });

    attrNodes.forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var name = parts[0], key = parts[1];
        var value = en ? EN[key] : (PT[key] != null ? PT[key] : el._ptAttr[name]);
        if (value != null) el.setAttribute(name, value);
      });
    });

    document.title = en ? EN.docTitle : PT.docTitle;
    if (meta) meta.setAttribute('content', en ? EN.docDesc : PT.docDesc);
    updateThemeLabel();
  }

  /* ---------- Tema ---------- */
  var themeBtn = document.getElementById('themeBtn');

  function updateThemeLabel() {
    var light = root.getAttribute('data-theme') === 'light';
    var en = root.classList.contains('is-en');
    var label = light
      ? (en ? 'Switch to dark theme' : 'Usar tema escuro')
      : (en ? 'Switch to light theme' : 'Usar tema claro');
    themeBtn.setAttribute('aria-label', label);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', light ? '#eef1ea' : '#0f1f1b');
  }

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    store('theme', next);
    updateThemeLabel();
  });

  /* ---------- Idioma ---------- */
  document.getElementById('langBtn').addEventListener('click', function () {
    var next = root.classList.contains('is-en') ? 'pt' : 'en';
    store('lang', next);
    applyLang(next);
  });

  /* ---------- Menu no celular ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Borda da barra ao rolar ---------- */
  var bar = document.querySelector('.bar');
  function onScroll() { bar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(root.classList.contains('is-en') ? 'en' : 'pt');
})();
