(() => {
 'use strict';
 const i18n = {
  en:{'brand.name':'Daniil Goncharov','projects.github':'All public repositories ↗','modal.repository':'View on GitHub ↗',skip:'Skip to content','nav.about':'About','nav.projects':'Projects','nav.toolkit':'Toolkit','nav.journey':'Journey','nav.contact':'Contact',
  'hero.eyebrow':'HELLO','hero.title':'I build systems.<br>I shape ideas.<br><span class="underline-blue">I solve real problems.</span>','hero.description':"I’m Daniil Goncharov, a 1C developer. I build integrations and data tools for business systems, ship independent software, and study how AI agents work together.",'hero.projects':'View projects','hero.about':'About me','hero.note':'A small step<br>can change<br>a lot.',
  'strip.hello':'HELLO','strip.about':'ABOUT','strip.projects':'PROJECTS','strip.toolkit':'TOOLKIT','strip.journey':'JOURNEY','strip.contact':'CONTACT',
  'about.eyebrow':'ABOUT','about.title':'Not just code.<br><span class="underline-blue">A working solution.</span>','about.p1':'I start by tracing how people work and where the data comes from. Then I clarify the rules, build a prototype, and check the output on a test copy before handing it over.','about.p2':'At work I develop 1C:Enterprise integrations, exports and extensions. Independently I build browser and desktop tools and study multi-agent orchestration, memory and evaluation.','about.focusLabel':'FOCUS','about.focus':'Business systems & integrations','about.approachLabel':'APPROACH','about.approach':'Requirements → prototype → verification','about.valuesLabel':'VALUES','about.values':'Readable logic and verifiable results','about.doodle':'Technology<br>with purpose.',
  'projects.eyebrow':'PROJECTS','projects.title':'From practice.<br><span class="underline-blue">From my own initiative.</span>','projects.note':'Real projects,<br>real impact. ↓','filter.all':'All','filter.work':'Applied systems','filter.web':'Web & design','filter.personal':'Personal projects',
  'toolkit.eyebrow':'TOOLKIT','toolkit.title':'Tools for ideas<br><span class="underline-blue">to become real.</span>','toolkit.description':'The stack behind my 1C cases, browser extensions and desktop tools.',
  'journey.eyebrow':'JOURNEY','journey.title':'A path of<br><span class="underline-blue">continuous growth.</span>','journey.description':'Work, experiments, and deliberate learning — all part of the same story.','journey.note':'Different projects.<br>The same direction —<br>growth.',
  'contact.eyebrow':'CONTACT','contact.title':"Let's create<br>something <em>meaningful.</em>",'contact.description':'For conversations about systems integration, independent software and applied AI.','contact.message':'Get in touch','contact.copy':'Copy profile link','contact.copied':'Link copied','footer.tagline':'— Developer & systems thinker','footer.top':'Back to top ↑',
  'modal.challenge':'01 / CHALLENGE','modal.solution':'02 / WHAT I BUILT','modal.result':'03 / OUTCOME','modal.status':'STATUS','modal.close':'Close case study','modal.open':'Open case study',title:'Daniil Goncharov — Developer & Systems Thinker',description:'Daniil Goncharov — software development, applied systems, AI experiments, and personal projects.'},
  ru:{'brand.name':'Даниил Гончаров','projects.github':'Все публичные репозитории ↗','modal.repository':'Открыть на GitHub ↗',skip:'К содержанию','nav.about':'Обо мне','nav.projects':'Проекты','nav.toolkit':'Инструменты','nav.journey':'Опыт','nav.contact':'Контакты',
  'hero.eyebrow':'ПРИВЕТ','hero.title':'Создаю системы.<br>Воплощаю идеи.<br><span class="underline-blue">Решаю реальные задачи.</span>','hero.description':'Я Даниил Гончаров, разработчик 1С. Делаю интеграции и инструменты работы с данными, выпускаю собственные приложения и изучаю, как взаимодействуют ИИ-агенты.','hero.projects':'Смотреть проекты','hero.about':'Обо мне','hero.note':'Маленький шаг<br>может изменить<br>многое.',
  'strip.hello':'ПРИВЕТ','strip.about':'ОБО МНЕ','strip.projects':'ПРОЕКТЫ','strip.toolkit':'СТЕК','strip.journey':'ОПЫТ','strip.contact':'КОНТАКТЫ',
  'about.eyebrow':'ОБО МНЕ','about.title':'Не просто код.<br><span class="underline-blue">Работающее решение.</span>','about.p1':'Сначала разбираюсь, как устроен процесс и откуда берутся данные. Затем уточняю правила, собираю прототип и проверяю результат на тестовой копии перед передачей.','about.p2':'В работе разрабатываю интеграции, выгрузки и расширения для 1С:Предприятия. В собственных проектах делаю браузерные и настольные инструменты, изучаю оркестрацию агентов, память и оценку ИИ-систем.','about.focusLabel':'ФОКУС','about.focus':'Бизнес-системы и интеграции','about.approachLabel':'ПОДХОД','about.approach':'Требования → прототип → проверка','about.valuesLabel':'ПРИНЦИПЫ','about.values':'Понятная логика и проверяемый результат','about.doodle':'Технологии<br>со смыслом.',
  'projects.eyebrow':'ПРОЕКТЫ','projects.title':'Из практики.<br><span class="underline-blue">И по собственной инициативе.</span>','projects.note':'Реальные задачи,<br>реальный результат. ↓','filter.all':'Все','filter.work':'Прикладные системы','filter.web':'Веб и дизайн','filter.personal':'Личные проекты',
  'toolkit.eyebrow':'ИНСТРУМЕНТЫ','toolkit.title':'Инструменты,<br><span class="underline-blue">воплощающие идеи.</span>','toolkit.description':'Стек моих кейсов на 1С, браузерных расширений и настольных приложений.',
  'journey.eyebrow':'ПУТЬ','journey.title':'В постоянном<br><span class="underline-blue">развитии.</span>','journey.description':'Работа, эксперименты и обучение — части одной истории.','journey.note':'Разные проекты.<br>Одно направление —<br>развитие.',
  'contact.eyebrow':'КОНТАКТЫ','contact.title':'Создадим<br>что-то <em>значимое.</em>','contact.description':'Для разговоров об интеграциях, собственных продуктах и прикладном ИИ.','contact.message':'Написать мне','contact.copy':'Скопировать GitHub','contact.copied':'Ссылка скопирована','footer.tagline':'— Разработчик и инженер систем','footer.top':'Наверх ↑',
  'modal.challenge':'01 / ЗАДАЧА','modal.solution':'02 / РЕАЛИЗАЦИЯ','modal.result':'03 / РЕЗУЛЬТАТ','modal.status':'СТАТУС','modal.close':'Закрыть проект','modal.open':'Открыть проект',title:'Даниил Гончаров — разработчик и инженер систем',description:'Даниил Гончаров — прикладная разработка, ИИ, исследования и личные проекты.'}
 };
 const safe = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let locale='en'; try{if(localStorage.getItem('dg-portfolio-language')==='ru') locale='ru'}catch{}
 let activeFilter='all';
 const trans = key => i18n[locale][key] || key;
 const grid = document.getElementById('project-grid');
 const cardArt = name => {
  const filenames = {exchange:'project-exchange',export:'project-export',mail:'project-mail',web:'project-web',jester:'project-jester',archive:'project-chatvault',lamp:'project-lampik'};
  return `<img src="./assets/${filenames[name] || 'project-web'}.svg" loading="lazy" decoding="async" alt="">`;
 };
 const renderCards = () => {
  const visible = projects.filter(p=>activeFilter==='all'||p.type===activeFilter);
  grid.innerHTML=visible.map(p=>{const d=p[locale];const tags=p.stack.slice(0,2);return `<button class="project-item" type="button" data-project-type="${safe(p.type)}" data-open="${safe(p.id)}" aria-label="${safe(trans('modal.open'))}: ${safe(d.name)}"><div class="project-media">${cardArt(p.art)}</div><div class="project-content"><span class="project-open" aria-hidden="true">↗</span><h3>${safe(d.name)}</h3><p>${safe(d.intro)}</p><div class="project-tags">${tags.map(t=>`<span>${safe(t)}</span>`).join('')}</div></div></button>`}).join('');
 };
 const renderStack = () => {document.getElementById('stack-list').innerHTML=stacks.map(x=>{const d=x[locale];return `<div class="stack-group"><span class="stack-icon" aria-hidden="true">${safe(x.icon)}</span><div><h3 class="stack-title">${safe(d.title)}</h3><div class="stack-tags">${d.items.map(i=>`<span>${safe(i)}</span>`).join('')}</div></div></div>`}).join('')};
 const renderTimeline = () => {document.getElementById('timeline').innerHTML=journey.map(x=>{const d=x[locale];return `<div class="timeline-item"><span class="timeline-date">${safe(d.date)}</span><h3>${safe(d.title)}</h3><p>${safe(d.body)}</p></div>`}).join('')};
 const renderTranslations = () => {
  document.documentElement.lang=locale;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=trans(el.dataset.i18n)});
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=trans(el.dataset.i18nHtml)});
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===locale)));
  document.title=trans('title');document.querySelector('meta[name=description]').content=trans('description');
  document.querySelector('meta[property="og:title"]').content=trans('title');document.querySelector('meta[property="og:description"]').content=trans('description');
  document.querySelector('#site-nav').setAttribute('aria-label',locale==='en'?'Main navigation':'Навигация');
  document.querySelectorAll('.language-switch').forEach(group=>group.setAttribute('aria-label',locale==='en'?'Language':'Язык'));
  document.querySelector('.footer-nav').setAttribute('aria-label',locale==='en'?'Footer navigation':'Навигация в подвале');
  document.querySelector('.footer-brand').setAttribute('aria-label',locale==='en'?'Back to top':'Наверх');
  document.querySelector('.index-strip').setAttribute('aria-label',locale==='en'?'Page sections':'Разделы страницы');
  document.querySelector('.brand').setAttribute('aria-label',locale==='en'?'Daniil Goncharov — home':'Даниил Гончаров — главная');
  syncHeaderLabels();
  document.querySelector('.hero-collage').setAttribute('aria-label', locale === 'en' ? 'Paper plane, blue butterfly and coastal photographs' : 'Бумажный самолётик, голубая бабочка и фотографии побережья');
  document.querySelector('.hero-print').alt = locale === 'en' ? 'Paper plane folded from printed code, gliding over a blue coastal landscape' : 'Бумажный самолётик из листинга кода парит над синим побережьем';
  document.querySelector('.project-filters').setAttribute('aria-label',locale==='en'?'Project filters':'Фильтры проектов');
  renderCards();renderStack();renderTimeline();
 };
 document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>{locale=btn.dataset.lang;try{localStorage.setItem('dg-portfolio-language',locale)}catch{}renderTranslations()}));
 document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{activeFilter=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));renderCards()}));
 let previousFocus=null;
 const modalRoot=document.getElementById('modal-root');
 const pageRegions=document.querySelectorAll('body > header, body > main, body > footer');
 const setModalState=open=>{
  pageRegions.forEach(region=>{region.inert=open});
  document.body.style.overflow=open?'hidden':'';
 };
 function closeModal(){modalRoot.innerHTML='';setModalState(false);previousFocus?.focus()}
 function openModal(id){const p=projects.find(x=>x.id===id);if(!p)return;previousFocus=document.activeElement;const d=p[locale];modalRoot.innerHTML=`<div class="modal-backdrop" id="modal-backdrop"><section class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><div class="modal-header"><span>${safe(p.year)}</span><button class="modal-close" type="button" aria-label="${safe(trans('modal.close'))}">×</button></div><h2 id="modal-title">${safe(d.name)}</h2><p class="modal-intro">${safe(d.intro)}</p><h3>${safe(trans('modal.challenge'))}</h3><p>${safe(d.challenge)}</p><h3>${safe(trans('modal.solution'))}</h3><ul>${d.solution.map(s=>`<li>${safe(s)}</li>`).join('')}</ul><h3>${safe(trans('modal.result'))}</h3><p>${safe(d.result)}</p>${d.note?`<p class="modal-note">${safe(d.note)}</p>`:''}<div class="modal-tags">${p.stack.map(s=>`<span>${safe(s)}</span>`).join('')}</div><p class="modal-status">${safe(trans('modal.status'))} — ${safe(d.status)}</p>${p.repo?`<a class="modal-repository" href="https://github.com/davins526/${safe(p.repo)}">${safe(trans('modal.repository'))}</a>`:''}</section></div>`;setModalState(true);modalRoot.querySelector('.modal-close').focus()}
 document.addEventListener('click',e=>{const trigger=e.target.closest('[data-open]');if(trigger)openModal(trigger.dataset.open);if(e.target.closest('.modal-close')||e.target.id==='modal-backdrop')closeModal()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modalRoot.firstChild)closeModal();if(e.key==='Tab'&&modalRoot.firstChild){const dialog=modalRoot.querySelector('.modal-dialog'),focusables=[...dialog.querySelectorAll('button, a[href], input, textarea, select')];if(!focusables.length)return;let first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
 const root = document.documentElement;
 const header = document.querySelector('.site-header');
 const nav = document.getElementById('site-nav');
 const menuBtn = document.getElementById('menu-toggle');
 const themeBtn = document.getElementById('theme-toggle');
 const brand = header.querySelector('.brand');
 const brandMark = brand.querySelector('.brand-mark');
 const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
 const menuIsOpen = () => menuBtn.getAttribute('aria-expanded') === 'true';

 // Each light follows a fixed route. Only its opacity and position animate.
 const lights = document.querySelector('.fireflies');
 const routes = [
  [6, 25, 29, 17, -4], [90, 57, -37, 19, -8],
  [17, 83, 42, 23, -13], [76, 17, -23, 21, -16],
  [35, 47, 18, 24, -8], [59, 78, -34, 22, -17],
  [96, 88, -25, 20, -3], [47, 12, 24, 26, -10],
  [3, 61, 32, 18, -12], [28, 19, -26, 22, -8],
  [81, 81, 18, 17, -11], [64, 40, 33, 21, -5],
  [12, 48, -23, 23, -14], [95, 22, -36, 19, -9],
  [72, 65, 30, 20, -6], [40, 93, -24, 26, -17],
  [22, 67, 31, 22, -9], [53, 32, -19, 17, -13],
  [7, 94, 25, 24, -6], [83, 36, -28, 18, -12],
  [32, 74, -22, 20, -4], [68, 9, 24, 25, -16],
  [44, 62, 20, 19, -10], [92, 73, -29, 23, -14],
  [15, 13, 21, 18, -5], [57, 56, -28, 21, -15],
  [74, 95, 24, 25, -10]
 ];
 const smallSky = matchMedia('(max-width: 640px)');
 const syncLights = () => {
  if (reduceMotion.matches) {
   lights.replaceChildren();
   return;
  }
  const count = smallSky.matches ? 12 : routes.length;
  if (lights.childElementCount === count) return;
  const dots = routes.slice(0, count).map(([x, y, dx, period, delay]) => {
   const dot = document.createElement('i');
   dot.style.cssText = `--x:${x}%; --y:${y}%; --dx:${dx}px; --period:${period}s; --delay:${delay}s`;
   return dot;
  });
  lights.replaceChildren(...dots);
 };
 syncLights();
 reduceMotion.addEventListener('change', syncLights);
 smallSky.addEventListener('change', syncLights);

 const movingArt = document.querySelectorAll('.blue-butterfly, .toolkit-butterfly, .sketch-lighthouse, .hello-console');
 if ('IntersectionObserver' in window) {
  const artObserver = new IntersectionObserver(entries => {
   for (const entry of entries) entry.target.toggleAttribute('data-in-view', entry.isIntersecting);
  });
  movingArt.forEach(art => artObserver.observe(art));
 } else {
  movingArt.forEach(art => art.setAttribute('data-in-view', ''));
 }
 const syncPageVisibility = () => root.toggleAttribute('data-page-idle', document.hidden);
 document.addEventListener('visibilitychange', syncPageVisibility);
 syncPageVisibility();

 const paperMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
 // Listen for movement only while a sheet is under the pointer. Its original
 // bounds stay fixed during the gesture so the tilt cannot feed back on itself.
 document.querySelectorAll('[data-paper]').forEach(paper => {
  paper.addEventListener('pointerenter', event => {
   if (event.pointerType === 'touch' || !paperMotion.matches) return;
   const bounds = paper.getBoundingClientRect();
   const midpoint = bounds.left + bounds.width / 2;
   let frame = 0;
   let pointerX = event.clientX;
   function paint() {
    frame = 0;
    const fraction = Math.max(-1, Math.min(1, (pointerX - midpoint) / (bounds.width / 2)));
    paper.style.setProperty('--paper-angle', (fraction * 3.8).toFixed(2) + 'deg');
    paper.style.setProperty('--paper-shift', (fraction * 3).toFixed(2) + 'px');
   }
   function track(move) {
    pointerX = move.clientX;
    if (!frame) frame = requestAnimationFrame(paint);
   }
   function release() {
    cancelAnimationFrame(frame);
    paper.removeEventListener('pointermove', track);
    paper.removeEventListener('pointerleave', release);
    paper.removeEventListener('pointercancel', release);
    paper.style.removeProperty('--paper-angle');
    paper.style.removeProperty('--paper-shift');
   }
   paint();
   paper.addEventListener('pointermove', track, { passive: true });
   paper.addEventListener('pointerleave', release);
   paper.addEventListener('pointercancel', release);
  });
 });

 function syncHeaderLabels() {
  const russian = locale === 'ru';
  const light = root.dataset.theme === 'light';
  themeBtn.setAttribute('aria-label', russian ? 'Светлая тема' : 'Light theme');
  themeBtn.setAttribute('aria-pressed', String(light));
  themeBtn.title = russian
   ? (light ? 'Включить тёмную тему' : 'Включить светлую тему')
   : (light ? 'Switch to dark theme' : 'Switch to light theme');
  menuBtn.setAttribute('aria-label', russian
   ? (menuIsOpen() ? 'Закрыть меню' : 'Открыть меню')
   : (menuIsOpen() ? 'Close navigation' : 'Open navigation'));
 }

 function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  syncHeaderLabels();
 }

 themeBtn.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f5f4f0' : '#1c1d20';
  try { localStorage.setItem('dg-portfolio-theme', theme); } catch {}
  syncHeaderLabels();
 });
 menuBtn.addEventListener('click', () => setMenu(!menuIsOpen()));
 document.addEventListener('click', event => {
  if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
 });
 document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !menuIsOpen()) return;
  setMenu(false);
  menuBtn.focus();
 });
 brand.addEventListener('click', () => {
  setMenu(false);
  if (!reduceMotion.matches) brandMark.classList.add('taking-flight');
 });
 brandMark.addEventListener('animationend', () => brandMark.classList.remove('taking-flight'));

 const sectionLinks = [...nav.querySelectorAll('a')].map(link => {
  link.addEventListener('click', () => setMenu(false));
  return { link, section: document.getElementById(link.hash.slice(1)) };
 });
 let scrollFrame = 0;
 function syncActiveSection() {
  scrollFrame = 0;
  header.toggleAttribute('data-scrolled', window.scrollY > 12);
  const sectionLine = header.offsetHeight + 56;
  const lastReached = sectionLinks.findLastIndex(({ section }) => section.getBoundingClientRect().top <= sectionLine);
  const atBottom = window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight;
  const active = atBottom ? sectionLinks.length - 1 : lastReached;
  sectionLinks.forEach(({ link }, index) => {
   if (index === active) link.setAttribute('aria-current', 'location');
   else link.removeAttribute('aria-current');
  });
 }
 function scheduleSectionSync() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(syncActiveSection);
 }
 window.addEventListener('scroll', scheduleSectionSync, { passive: true });
 window.addEventListener('resize', scheduleSectionSync);
 document.getElementById('copy-profile').addEventListener('click',async()=>{const url='https://github.com/davins526';try{await navigator.clipboard.writeText(url);const el=document.querySelector('#copy-profile span:nth-child(2)');el.textContent=trans('contact.copied');setTimeout(()=>el.textContent=trans('contact.copy'),1900)}catch{window.open(url,'_blank','noopener,noreferrer')}});
 document.getElementById('year').textContent=new Date().getFullYear();
 renderTranslations();
 syncActiveSection();
})();
