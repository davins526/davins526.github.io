'use strict';
// Public summaries only. No client datasets or proprietary source code.
const projects = [
 {id:'dbf',repo:'1c-uszn-dbf-case',no:'01',type:'work',art:'exchange',year:'2026',stack:['1C:Enterprise','BSL','DBF','Queries'],
  en:{name:'Data Exchange with Social Services',category:'Applied systems',status:'Implemented and submitted for internal review',intro:'A 1C tool for reconciling addresses, matching accounts and preparing structured data exchange.',challenge:'Automate DBF exchanges despite inconsistent addresses and reference data across client installations.',solution:['Account lookup and address normalization for exceptional cases.','Configurable service mappings for different databases.','Data validation, calculated amounts and selective export.','Handled client/server restrictions in managed forms.'],result:'An external processing tool developed and tested for the exchange workflow.',note:'The public Python demo uses synthetic records to illustrate the matching rules.'},
  ru:{name:'Обмен данными с УСЗН',category:'Прикладные системы',status:'Реализовано и передано на внутреннюю проверку',intro:'Обработка 1С для сверки адресов, поиска лицевых счетов и подготовки обмена данными.',challenge:'Автоматизировать DBF-обмен при различиях адресов и справочников клиентских баз.',solution:['Поиск лицевых счетов и нормализация адресов в нестандартных случаях.','Настраиваемые соответствия услуг для разных баз.','Проверка данных, расчёт сумм и выборочная выгрузка.','Учёт ограничений управляемых форм и клиент-серверного режима.'],result:'Разработана и протестирована внешняя обработка для обмена.',note:'Открытое демо на Python показывает правила сопоставления на вымышленных данных.'}},
 {id:'epd',repo:'1c-epd-ali-export-case',no:'02',type:'work',art:'export',year:'2026',stack:['1C:Enterprise','BSL','TXT','Windows-1251'],
  en:{name:'EPD File Export',category:'Applied systems',status:'Submitted for review',intro:'Structured files for subscribers, charges and messages in a strict A/L/I interchange format.',challenge:'Generate A, L and I file sets with precise field order and formatting rules.',solution:['Separate generation flows for A, L and I files.','Service mappings and message content configuration.','Normalization of dates, decimals, addresses and text encoding.','File structure checks against test fixtures.'],result:'Processing tool prepared and submitted for review.',note:'The public demo includes a file validator and synthetic examples.'},
  ru:{name:'Выгрузка файлов ЕПД',category:'Прикладные системы',status:'Передано на проверку',intro:'Формирование структурированных файлов абонентов, начислений и сообщений в формате A/L/I.',challenge:'Сформировать набор A/L/I с фиксированным порядком и форматом полей.',solution:['Раздельные сценарии генерации A, L и I.','Сопоставление услуг и настройка содержания сообщений.','Нормализация дат, чисел, адресов и кодировки.','Проверка структуры на тестовых файлах.'],result:'Обработка подготовлена и передана на проверку.',note:'В открытом демо есть валидатор структуры и вымышленные примеры.'}},
 {id:'mail',repo:'1c-receipt-html-mail-case',no:'03',type:'work',art:'mail',year:'2026',stack:['1C:Enterprise','HTML','Extensions','Testing'],
  en:{name:'Personalized EPD Mailing',category:'Applied systems',status:'Prototype tested in an isolated environment',intro:'Custom HTML receipt emails and PDF attachments without modifying the core 1C configuration.',challenge:'Introduce client-specific messaging while preserving the behavior of the standard configuration.',solution:['Investigated the standard mailing flow and document sources.','Developed an isolated configuration-extension and external-form approach.','Tested the HTML layout and receipt data mapping in a controlled environment.'],result:'Tested the prototype on a separate database copy. The public demo renders sample emails with fictional details.'},
  ru:{name:'Персонализация рассылки ЕПД',category:'Прикладные системы',status:'Прототип проверен на отдельном контуре',intro:'HTML-письма с квитанциями и PDF без изменения основной конфигурации 1С.',challenge:'Внедрить отдельное оформление для клиента, сохранив стандартное поведение системы.',solution:['Изучен штатный механизм рассылки и источники данных.','Разработана связка расширения и внешней формы.','Проверены HTML-шаблон и данные квитанции на тестовом контуре.'],result:'Прототип проверен на отдельной копии базы. Открытое демо формирует письмо на вымышленных реквизитах.'}},
 {id:'web',no:'04',type:'web',art:'web',year:'2026',stack:['HTML','CSS','JavaScript','UI / UX'],
  en:{name:'kv-plata.ru Redesign',category:'Web & design',status:'In progress',intro:'A clearer structure and contemporary visual language for a housing-services website.',challenge:'Make a complex information site easier to navigate while keeping it practical and accessible.',solution:['Reorganized navigation and content priorities.','Defined a consistent typographic and visual system.','Refined the landing pages and knowledge-base experience.'],result:'Redesign is being implemented incrementally.'},
  ru:{name:'Редизайн kv-plata.ru',category:'Веб и дизайн',status:'В работе',intro:'Новая структура и визуальный язык сайта жилищно-коммунального сервиса.',challenge:'Упростить сложный информационный сайт без потери функциональности.',solution:['Пересобрана навигация и структура материалов.','Выстроена система типографики и визуальных элементов.','Прорабатываются главная и внутренние страницы, база знаний.'],result:'Обновление внедряется поэтапно.'}},
 {
  id: 'chatvault', no: '05', type: 'personal', art: 'archive', year: '2026',
  repo: 'chatvault', stack: ['TypeScript', 'Chrome / Brave', 'Manifest V3', 'IndexedDB'],
  en: {
   name: 'ChatVault', status: 'Experimental preview',
   intro: 'Local ChatGPT conversation backups with version history and ZIP exports.',
   challenge: 'Keep a readable local copy of conversations and preserve changes over time.',
   solution: ['Store distinct conversation revisions in IndexedDB.', 'Package the source JSON and readable Markdown in a ZIP archive.', 'Report backup results and connection errors in the extension.'],
   result: 'A public Chrome and Brave extension. End-to-end backup reliability on a signed-in account still needs validation.'
  },
  ru: {
   name: 'ChatVault', status: 'Экспериментальная версия',
   intro: 'Локальные копии диалогов ChatGPT с историей версий и выгрузкой в ZIP.',
   challenge: 'Хранить читаемую копию переписок на компьютере и видеть изменения между выгрузками.',
   solution: ['Хранение уникальных версий диалогов в IndexedDB.', 'Экспорт исходного JSON и читаемого Markdown в ZIP.', 'Обратная связь об итогах выгрузки и ошибках соединения.'],
   result: 'Опубликовано расширение для Chrome и Brave. Надёжность выгрузки на авторизованном аккаунте ещё предстоит подтвердить.'
  }
 },
 {
  id: 'lampik', no: '06', type: 'personal', art: 'lamp', year: '2026',
  repo: 'lampik-shutdown-timer', stack: ['C#', 'WPF', '.NET 8', 'Windows'],
  en: {
   name: 'Lampik', status: 'Release candidate',
   intro: 'A Windows shutdown timer with a glowing desktop companion.',
   challenge: 'Make timed power actions quick to schedule and easy to cancel.',
   solution: ['Build a compact WPF timer with presets and English and Russian commands.', 'Add a draggable, animated desktop companion and global shortcuts.', 'Show a final reminder with cancellation and a ten-minute extension.'],
   result: 'A public release candidate for Windows 10 and 11.'
  },
  ru: {
   name: 'Lampik', status: 'Кандидат в релиз',
   intro: 'Таймер выключения Windows со светящейся лампочкой на рабочем столе.',
   challenge: 'Упростить запуск и отмену отложенного выключения компьютера.',
   solution: ['Компактный таймер на WPF с пресетами и командами на русском и английском.', 'Перетаскиваемая анимированная лампочка и глобальные горячие клавиши.', 'Последнее предупреждение с отменой и продлением на десять минут.'],
   result: 'Опубликован кандидат в релиз для Windows 10 и 11.'
  }
 },
 {id:'jester',no:'07',type:'personal',art:'jester',year:'2026',stack:['Unity','C#','Game Design','Narrative'],
  en:{name:'JESTER',category:'Personal project',status:'In development',intro:'An atmospheric game about a court jester, stealth, intrigue and the consequences of choices.',challenge:'Design a distinctive interactive experience where social roles and player choices shape the story.',solution:['Built initial stealth, patrol and interaction mechanics.','Developed a castle prototype and narrative direction.','Iterated on art direction, characters and environmental style.'],result:'An independent Unity project with ongoing prototyping.',note:'The game repository is currently private.'},
  ru:{name:'JESTER',category:'Личный проект',status:'В разработке',intro:'Атмосферная игра о придворном шуте, скрытности, интригах и последствиях решений.',challenge:'Создать игровой опыт, где социальные роли и решения влияют на историю.',solution:['Реализованы первые механики стелса, патрулей и взаимодействия.','Создаётся прототип замка и структура повествования.','Идёт поиск визуального стиля персонажей и окружения.'],result:'Независимый проект на Unity в стадии прототипирования.',note:'Репозиторий игры пока закрыт.'}}
];
const stacks = [
 {icon: '⌘',
  en: {title: 'Enterprise development', items: ['1C:Enterprise 8.3', 'BSL / 1C Queries', 'Configuration extensions', '1C:EDT', 'DBF']},
  ru: {title: 'Прикладная разработка', items: ['1С:Предприятие 8.3', 'BSL / запросы 1С', 'Расширения конфигураций', '1С:EDT', 'DBF']}
 },
 {icon: '◇',
  en: {title: 'Web & desktop tools', items: ['TypeScript', 'Chrome Extensions', 'C# / .NET 8', 'WPF', 'HTML / CSS']},
  ru: {title: 'Веб и настольные приложения', items: ['TypeScript', 'Расширения Chrome', 'C# / .NET 8', 'WPF', 'HTML / CSS']}
 },
 {icon: '✳',
  en: {title: 'Systems & experiments', items: ['Python', 'SQL', 'REST API', 'Git / GitHub', 'LLM agents', 'Unity']},
  ru: {title: 'Системы и эксперименты', items: ['Python', 'SQL', 'REST API', 'Git / GitHub', 'LLM-агенты', 'Unity']}
 }
];

const journey = [
 {
  en: {date: '2026 — PRESENT', title: '1C Developer', body: 'Build and test data exchanges, export tools and configuration extensions for business systems.'},
  ru: {date: '2026 — СЕЙЧАС', title: 'Разработчик 1С', body: 'Разрабатываю и проверяю обмены данными, выгрузки и расширения для прикладных систем.'}
 },
 {
  en: {date: '2026', title: '1C Franchise Internship', body: 'Worked with business workflows, platform objects, managed forms and registers.'},
  ru: {date: '2026', title: 'Практика у франчайзи 1С', body: 'Работал с бизнес-процессами, объектами платформы, управляемыми формами и регистрами.'}
 },
 {
  en: {date: 'CERTIFICATION', title: '1C:Professional', body: 'Certified in the 1C:Enterprise 8.3 platform.'},
  ru: {date: 'СЕРТИФИКАЦИЯ', title: '1С:Профессионал', body: 'Сертификат по платформе 1С:Предприятие 8.3.'}
 },
 {
  en: {date: 'ONGOING', title: 'Applied Informatics', body: 'Studying corporate information systems and exploring multi-agent orchestration, context and evaluation.'},
  ru: {date: 'СЕЙЧАС', title: 'Прикладная информатика', body: 'Изучаю корпоративные информационные системы, оркестрацию агентов, контекст и оценку ИИ-систем.'}
 }
];
