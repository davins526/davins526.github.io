(() => {
 'use strict';
 const i18n = {
  en:{'brand.name':'Daniil Goncharov','projects.github':'All public repositories ?','modal.repository':'View on GitHub ?',skip:'Skip to content','nav.about':'About','nav.projects':'Projects','nav.toolkit':'Toolkit','nav.journey':'Journey','nav.contact':'Contact',
  'hero.eyebrow':'HELLO','hero.title':'I build systems.<br>I shape ideas.<br><span class="underline-blue">I solve real problems.</span>','hero.description':"I'm Daniil Goncharov, a 1C developer. I build integrations and data tools for business systems, ship independent software, and study how AI agents work together.",'hero.projects':'View projects','hero.about':'About me','hero.note':'A small step<br>can change<br>a lot.',
  'strip.hello':'HELLO','strip.about':'ABOUT','strip.projects':'PROJECTS','strip.toolkit':'TOOLKIT','strip.journey':'JOURNEY','strip.contact':'CONTACT',
  'about.eyebrow':'ABOUT','about.title':'Not just code.<br><span class="underline-blue">A working solution.</span>','about.p1':'I start by tracing how people work and where the data comes from. Then I clarify the rules, build a prototype, and check the output on a test copy before handing it over.','about.p2':'At work I develop 1C:Enterprise integrations, exports and extensions. Independently I build browser and desktop tools and study multi-agent orchestration, memory and evaluation.','about.focusLabel':'FOCUS','about.focus':'Business systems & integrations','about.approachLabel':'APPROACH','about.approach':'Requirements  prototype  verification','about.valuesLabel':'VALUES','about.values':'Readable logic and verifiable results','about.doodle':'Technology<br>with purpose.',
  'projects.eyebrow':'PROJECTS','projects.title':'From practice.<br><span class="underline-blue">From my own initiative.</span>','projects.note':'Real projects,<br>real impact. ','filter.all':'All','filter.work':'Applied systems','filter.web':'Web & design','filter.personal':'Personal projects',
  'toolkit.eyebrow':'TOOLKIT','toolkit.title':'Tools for ideas<br><span class="underline-blue">to become real.</span>','toolkit.description':'The stack behind my 1C cases, browser extensions and desktop tools.',
  'journey.eyebrow':'JOURNEY','journey.title':'A path of<br><span class="underline-blue">continuous growth.</span>','journey.description':'Work, experiments, and deliberate learning - all part of the same story.','journey.note':'Different projects.<br>The same direction -<br>growth.',
  'contact.eyebrow':'CONTACT','contact.title':"Let's create<br>something <em>meaningful.</em>",'contact.description':'For conversations about systems integration, independent software and applied AI.','contact.message':'Get in touch','contact.copy':'Copy profile link','contact.copied':'Link copied','footer.tagline':'- Developer & systems thinker','footer.top':'Back to top ',
  'modal.challenge':'01 / CHALLENGE','modal.solution':'02 / WHAT I BUILT','modal.result':'03 / OUTCOME','modal.status':'STATUS','modal.close':'Close case study','modal.open':'Open case study',title:'Daniil Goncharov - Developer & Systems Thinker',description:'Daniil Goncharov - software development, applied systems, AI experiments, and personal projects.'},
  ru:{'brand.name':'������ ����஢','projects.github':'�� �㡫��� ९����ਨ ?','modal.repository':'������ �� GitHub ?',skip:'� ᮤ�ঠ���','nav.about':'��� ���','nav.projects':'�஥���','nav.toolkit':'�����㬥���','nav.journey':'����','nav.contact':'���⠪��',
  'hero.eyebrow':'������','hero.title':'������ ��⥬�.<br>������� ����.<br><span class="underline-blue">���� ॠ��� �����.</span>','hero.description':'� ������ ����஢, ࠧࠡ��稪 1�. ����� ��⥣�樨 � �����㬥��� ࠡ��� � ����묨, ���᪠� ᮡ�⢥��� �ਫ������ � �����, ��� �������������� ��-������.','hero.projects':'������� �஥���','hero.about':'��� ���','hero.note':'�����쪨� 蠣<br>����� ��������<br>������.',
  'strip.hello':'������','strip.about':'��� ���','strip.projects':'�������','strip.toolkit':'����','strip.journey':'����','strip.contact':'��������',
  'about.eyebrow':'��� ���','about.title':'�� ���� ���.<br><span class="underline-blue">������饥 �襭��.</span>','about.p1':'���砫� ࠧ������, ��� ���஥� ����� � ��㤠 ������� �����. ��⥬ ����� �ࠢ���, ᮡ��� ���⨯ � �஢���� १���� �� ��⮢�� ����� ��। ��।�祩.','about.p2':'� ࠡ�� ࠧࠡ��뢠� ��⥣�樨, ���㧪� � ���७�� ��� 1�:�।�����. � ᮡ�⢥���� �஥��� ����� ��㧥�� � ���⮫�� �����㬥���, ����� �થ����� ����⮢, ������ � �業�� ��-��⥬.','about.focusLabel':'�����','about.focus':'������-��⥬� � ��⥣�樨','about.approachLabel':'������','about.approach':'�ॡ������  ���⨯  �஢�ઠ','about.valuesLabel':'��������','about.values':'����⭠� ������ � �஢��塞� १����','about.doodle':'��孮�����<br>� ��᫮�.',
  'projects.eyebrow':'�������','projects.title':'�� �ࠪ⨪�.<br><span class="underline-blue">� �� ᮡ�⢥���� ���樠⨢�.</span>','projects.note':'������ �����,<br>ॠ��� १����. ','filter.all':'��','filter.work':'�ਪ����� ��⥬�','filter.web':'��� � ������','filter.personal':'���� �஥���',
  'toolkit.eyebrow':'�����������','toolkit.title':'�����㬥���,<br><span class="underline-blue">�������騥 ����.</span>','toolkit.description':'�⥪ ���� ���ᮢ �� 1�, ��㧥��� ���७�� � ���⮫��� �ਫ������.',
  'journey.eyebrow':'����','journey.title':'� ����ﭭ��<br><span class="underline-blue">ࠧ��⨨.</span>','journey.description':'�����, ��ᯥਬ���� � ���祭�� - ��� ����� ���ਨ.','journey.note':'����� �஥���.<br>���� ���ࠢ����� -<br>ࠧ��⨥.',
  'contact.eyebrow':'��������','contact.title':'��������<br>��-� <em>���稬��.</em>','contact.description':'��� ࠧ����஢ �� ��⥣����, ᮡ�⢥���� �த��� � �ਪ������ ��.','contact.message':'������� ���','contact.copy':'�����஢��� GitHub','contact.copied':'��뫪� ᪮��஢���','footer.tagline':'- ���ࠡ��稪 � ������� ��⥬','footer.top':'������ ',
  'modal.challenge':'01 / ������','modal.solution':'02 / ����������','modal.result':'03 / ���������','modal.status':'������','modal.close':'������� �஥��','modal.open':'������ �஥��',title:'������ ����஢ - ࠧࠡ��稪 � ������� ��⥬',description:'������ ����஢ - �ਪ������ ࠧࠡ�⪠, ��, ��᫥������� � ���� �஥���.'}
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
  grid.innerHTML=visible.map(p=>{const d=p[locale];const tags=p.stack.slice(0,2);return `<button class="project-item" type="button" data-project-type="${safe(p.type)}" data-open="${safe(p.id)}" aria-label="${safe(trans('modal.open'))}: ${safe(d.name)}"><div class="project-media">${cardArt(p.art)}</div><div class="project-content"><span class="project-open" aria-hidden="true">?</span><h3>${safe(d.name)}</h3><p>${safe(d.intro)}</p><div class="project-tags">${tags.map(t=>`<span>${safe(t)}</span>`).join('')}</div></div></button>`}).join('');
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
  document.querySelector('#site-nav').setAttribute('aria-label',locale==='en'?'Main navigation':'��������');
  document.querySelectorAll('.language-switch').forEach(group=>group.setAttribute('aria-label',locale==='en'?'Language':'���'));
  document.querySelector('.footer-nav').setAttribute('aria-label',locale==='en'?'Footer navigation':'�������� � �������');
  document.querySelector('.footer-brand').setAttribute('aria-label',locale==='en'?'Back to top':'������');
  document.querySelector('.index-strip').setAttribute('aria-label',locale==='en'?'Page sections':'������� ��࠭���');
  document.querySelector('.brand').setAttribute('aria-label',locale==='en'?'Daniil Goncharov - home':'������ ����஢ - �������');
  document.querySelector('#menu-toggle').setAttribute('aria-label',locale==='en'?'Open navigation':'������ ����');
  document.querySelector('.hero-collage').setAttribute('aria-label',locale==='en'?'Butterfly, torn paper and travel photographs':'����窠, �㬠��� ������ � �⮣�䨨');
  document.querySelector('.hero-butterfly').alt=locale==='en'?'A white paper butterfly against a blue sky':'����� �㬠���� ����窠 �� 䮭� ᨭ��� ����';
  document.querySelector('.project-filters').setAttribute('aria-label',locale==='en'?'Project filters':'������� �஥�⮢');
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
 function openModal(id){const p=projects.find(x=>x.id===id);if(!p)return;previousFocus=document.activeElement;const d=p[locale];modalRoot.innerHTML=`<div class="modal-backdrop" id="modal-backdrop"><section class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><div class="modal-header"><span>${safe(p.year)}</span><button class="modal-close" type="button" aria-label="${safe(trans('modal.close'))}">?</button></div><h2 id="modal-title">${safe(d.name)}</h2><p class="modal-intro">${safe(d.intro)}</p><h3>${safe(trans('modal.challenge'))}</h3><p>${safe(d.challenge)}</p><h3>${safe(trans('modal.solution'))}</h3><ul>${d.solution.map(s=>`<li>${safe(s)}</li>`).join('')}</ul><h3>${safe(trans('modal.result'))}</h3><p>${safe(d.result)}</p>${d.note?`<p class="modal-note">${safe(d.note)}</p>`:''}<div class="modal-tags">${p.stack.map(s=>`<span>${safe(s)}</span>`).join('')}</div><p class="modal-status">${safe(trans('modal.status'))} - ${safe(d.status)}</p>${p.repo?`<a class="modal-repository" href="https://github.com/davins526/${safe(p.repo)}">${safe(trans('modal.repository'))}</a>`:''}</section></div>`;setModalState(true);modalRoot.querySelector('.modal-close').focus()}
 document.addEventListener('click',e=>{const trigger=e.target.closest('[data-open]');if(trigger)openModal(trigger.dataset.open);if(e.target.closest('.modal-close')||e.target.id==='modal-backdrop')closeModal()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modalRoot.firstChild)closeModal();if(e.key==='Tab'&&modalRoot.firstChild){const dialog=modalRoot.querySelector('.modal-dialog'),focusables=[...dialog.querySelectorAll('button, a[href], input, textarea, select')];if(!focusables.length)return;let first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
 const nav=document.getElementById('site-nav'),menuBtn=document.getElementById('menu-toggle');
 menuBtn.addEventListener('click',()=>{const open=menuBtn.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',locale==='en'?(open?'Close navigation':'Open navigation'):(open?'������� ����':'������ ����'))});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(menuBtn.getAttribute('aria-expanded')==='true')menuBtn.click()}));
 document.getElementById('copy-profile').addEventListener('click',async()=>{const url='https://github.com/davins526';try{await navigator.clipboard.writeText(url);const el=document.querySelector('#copy-profile span:nth-child(2)');el.textContent=trans('contact.copied');setTimeout(()=>el.textContent=trans('contact.copy'),1900)}catch{window.open(url,'_blank','noopener,noreferrer')}});
 document.getElementById('year').textContent=new Date().getFullYear();
 renderTranslations();
})();
