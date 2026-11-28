'use strict';
// Public summaries only. No client datasets or proprietary source code.
const projects = [
 {id:'dbf',repo:'1c-uszn-dbf-case',no:'01',type:'work',art:'exchange',year:'2026',stack:['1C:Enterprise','BSL','DBF','Queries'],
  en:{name:'Data Exchange with Social Services',category:'Applied systems',status:'Implemented and submitted for internal review',intro:'A 1C tool for reconciling addresses, matching accounts and preparing structured data exchange.',challenge:'Automate DBF exchanges despite inconsistent addresses and reference data across client installations.',solution:['Account lookup and address normalization for exceptional cases.','Configurable service mappings for different databases.','Data validation, calculated amounts and selective export.','Handled client/server restrictions in managed forms.'],result:'An external processing tool developed and tested for the exchange workflow.',note:'The public Python demo uses synthetic records to illustrate the matching rules.'},
  ru:{name:'����� ����묨 � ����',category:'�ਪ����� ��⥬�',status:'����������� � ��।��� �� ����७��� �஢���',intro:'��ࠡ�⪠ 1� ��� ᢥન ���ᮢ, ���᪠ ��楢�� ��⮢ � �����⮢�� ������ ����묨.',challenge:'��⮬�⨧�஢��� DBF-����� �� ࠧ����� ���ᮢ � �ࠢ�筨��� ������᪨� ���.',solution:['���� ��楢�� ��⮢ � ��ଠ������ ���ᮢ � ���⠭������ �����.','����ࠨ����� ᮮ⢥��⢨� ��� ��� ࠧ��� ���.','�஢�ઠ ������, ����� �㬬 � �롮�筠� ���㧪�.','���� ��࠭�祭�� �ࠢ�塞�� �� � ������-�ࢥ୮�� ०���.'],result:'���ࠡ�⠭� � �����஢��� ������ ��ࠡ�⪠ ��� ������.',note:'����⮥ ���� �� Python �����뢠�� �ࠢ��� ᮯ��⠢����� �� ���諥���� ������.'}},
 {id:'epd',repo:'1c-epd-ali-export-case',no:'02',type:'work',art:'export',year:'2026',stack:['1C:Enterprise','BSL','TXT','Windows-1251'],
  en:{name:'EPD File Export',category:'Applied systems',status:'Submitted for review',intro:'Structured files for subscribers, charges and messages in a strict A/L/I interchange format.',challenge:'Generate A, L and I file sets with precise field order and formatting rules.',solution:['Separate generation flows for A, L and I files.','Service mappings and message content configuration.','Normalization of dates, decimals, addresses and text encoding.','File structure checks against test fixtures.'],result:'Processing tool prepared and submitted for review.',note:'The public demo includes a file validator and synthetic examples.'},
  ru:{name:'���㧪� 䠩��� ���',category:'�ਪ����� ��⥬�',status:'��।��� �� �஢���',intro:'��ନ஢���� �������஢����� 䠩��� ������⮢, ���᫥��� � ᮮ�饭�� � �ଠ� A/L/I.',challenge:'��ନ஢��� ����� A/L/I � 䨪�஢���� ���浪�� � �ଠ⮬ �����.',solution:['�������� �業�ਨ �����樨 A, L � I.','�����⠢����� ��� � ����ன�� ᮤ�ঠ��� ᮮ�饭��.','��ଠ������ ���, �ᥫ, ���ᮢ � ����஢��.','�஢�ઠ �������� �� ��⮢�� 䠩���.'],result:'��ࠡ�⪠ �����⮢���� � ��।��� �� �஢���.',note:'� ����⮬ ���� ���� �������� �������� � ���諥��� �ਬ���.'}},
 {id:'mail',repo:'1c-receipt-html-mail-case',no:'03',type:'work',art:'mail',year:'2026',stack:['1C:Enterprise','HTML','Extensions','Testing'],
  en:{name:'Personalized EPD Mailing',category:'Applied systems',status:'Prototype tested in an isolated environment',intro:'Custom HTML receipt emails and PDF attachments without modifying the core 1C configuration.',challenge:'Introduce client-specific messaging while preserving the behavior of the standard configuration.',solution:['Investigated the standard mailing flow and document sources.','Developed an isolated configuration-extension and external-form approach.','Tested the HTML layout and receipt data mapping in a controlled environment.'],result:'Tested the prototype on a separate database copy. The public demo renders sample emails with fictional details.'},
  ru:{name:'���ᮭ������� ���뫪� ���',category:'�ਪ����� ��⥬�',status:'���⨯ �஢�७ �� �⤥�쭮� ������',intro:'HTML-���쬠 � ���⠭�ﬨ � PDF ��� ��������� �᭮���� ���䨣��樨 1�.',challenge:'������� �⤥�쭮� ��ଫ���� ��� ������, ��࠭�� �⠭���⭮� ��������� ��⥬�.',solution:['���祭 ���� ��堭��� ���뫪� � ���筨�� ������.','���ࠡ�⠭� �離� ���७�� � ���譥� ���.','�஢�७� HTML-蠡��� � ����� ���⠭樨 �� ��⮢�� ������.'],result:'���⨯ �஢�७ �� �⤥�쭮� ����� ����. ����⮥ ���� �ନ��� ���쬮 �� ���諥���� ४������.'}},
 {id:'web',no:'04',type:'web',art:'web',year:'2026',stack:['HTML','CSS','JavaScript','UI / UX'],
  en:{name:'kv-plata.ru Redesign',category:'Web & design',status:'In progress',intro:'A clearer structure and contemporary visual language for a housing-services website.',challenge:'Make a complex information site easier to navigate while keeping it practical and accessible.',solution:['Reorganized navigation and content priorities.','Defined a consistent typographic and visual system.','Refined the landing pages and knowledge-base experience.'],result:'Redesign is being implemented incrementally.'},
  ru:{name:'�������� kv-plata.ru',category:'��� � ������',status:'� ࠡ��',intro:'����� ������� � ���㠫�� �� ᠩ� ����魮-����㭠�쭮�� �ࢨ�.',challenge:'������� ᫮��� ���ଠ樮��� ᠩ� ��� ���� �㭪樮���쭮��.',solution:['���ᮡ࠭� �������� � ������� ���ਠ���.','����஥�� ��⥬� ⨯���䨪� � ���㠫��� ������⮢.','��ࠡ��뢠���� ������� � ����७��� ��࠭���, ���� ������.'],result:'���������� ��������� ���⠯��.'}},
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
   name: 'ChatVault', status: '��ᯥਬ��⠫쭠� �����',
   intro: '������� ����� �������� ChatGPT � ���ਥ� ���ᨩ � ���㧪�� � ZIP.',
   challenge: '�࠭��� �⠥��� ����� ��९�᮪ �� �������� � ������ ��������� ����� ���㧪���.',
   solution: ['�࠭���� 㭨������ ���ᨩ �������� � IndexedDB.', '��ᯮ�� ��室���� JSON � �⠥���� Markdown � ZIP.', '���⭠� ��� �� �⮣�� ���㧪� � �訡��� ᮥ�������.'],
   result: '��㡫������� ���७�� ��� Chrome � Brave. ���񦭮��� ���㧪� �� ���ਧ������� ������ ��� �।�⮨� ���⢥न��.'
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
   name: 'Lampik', status: '�������� � ५��',
   intro: '������ �몫�祭�� Windows � ᢥ��饩�� �����窮� �� ࠡ�祬 �⮫�.',
   challenge: '������� ����� � �⬥�� �⫮������� �몫�祭�� ��������.',
   solution: ['�������� ⠩��� �� WPF � ���⠬� � ��������� �� ���᪮� � ������᪮�.', '����᪨������ �����஢����� �����窠 � �������� ����稥 ������.', '��᫥���� �।�०����� � �⬥��� � �த������ �� ������ �����.'],
   result: '��㡫������ �������� � ५�� ��� Windows 10 � 11.'
  }
 },
 {id:'jester',no:'07',type:'personal',art:'jester',year:'2026',stack:['Unity','C#','Game Design','Narrative'],
  en:{name:'JESTER',category:'Personal project',status:'In development',intro:'An atmospheric game about a court jester, stealth, intrigue and the consequences of choices.',challenge:'Design a distinctive interactive experience where social roles and player choices shape the story.',solution:['Built initial stealth, patrol and interaction mechanics.','Developed a castle prototype and narrative direction.','Iterated on art direction, characters and environmental style.'],result:'An independent Unity project with ongoing prototyping.',note:'The game repository is currently private.'},
  ru:{name:'JESTER',category:'���� �஥��',status:'� ࠧࠡ�⪥',intro:'�⬮��ୠ� ��� � �ਤ��୮� ���, ���⭮��, ���ਣ�� � ��᫥��⢨�� �襭��.',challenge:'������� ��஢�� ����, ��� �樠��� ஫� � �襭�� ������ �� �����.',solution:['����������� ���� ��堭��� �⥫�, ����㫥� � ����������⢨�.','��������� ���⨯ ����� � ������� �����⢮�����.','���� ���� ���㠫쭮�� �⨫� ���ᮭ���� � ���㦥���.'],result:'������ᨬ� �஥�� �� Unity � �⠤�� ���⨯�஢����.',note:'�������਩ ���� ���� ������.'}}
];
const stacks = [
 {icon: '?',
  en: {title: 'Enterprise development', items: ['1C:Enterprise 8.3', 'BSL / 1C Queries', 'Configuration extensions', '1C:EDT', 'DBF']},
  ru: {title: '�ਪ������ ࠧࠡ�⪠', items: ['1�:�।���⨥ 8.3', 'BSL / ������ 1�', '����७�� ���䨣��権', '1�:EDT', 'DBF']}
 },
 {icon: '?',
  en: {title: 'Web & desktop tools', items: ['TypeScript', 'Chrome Extensions', 'C# / .NET 8', 'WPF', 'HTML / CSS']},
  ru: {title: '��� � ���⮫�� �ਫ������', items: ['TypeScript', '����७�� Chrome', 'C# / .NET 8', 'WPF', 'HTML / CSS']}
 },
 {icon: '?',
  en: {title: 'Systems & experiments', items: ['Python', 'SQL', 'REST API', 'Git / GitHub', 'LLM agents', 'Unity']},
  ru: {title: '���⥬� � ��ᯥਬ����', items: ['Python', 'SQL', 'REST API', 'Git / GitHub', 'LLM-������', 'Unity']}
 }
];

const journey = [
 {
  en: {date: '2026 - PRESENT', title: '1C Developer', body: 'Build and test data exchanges, export tools and configuration extensions for business systems.'},
  ru: {date: '2026 - ������', title: '���ࠡ��稪 1�', body: '���ࠡ��뢠� � �஢���� ������ ����묨, ���㧪� � ���७�� ��� �ਪ������ ��⥬.'}
 },
 {
  en: {date: '2026', title: '1C Franchise Internship', body: 'Worked with business workflows, platform objects, managed forms and registers.'},
  ru: {date: '2026', title: '�ࠪ⨪� � �࠭砩�� 1�', body: '����⠫ � ������-����ᠬ�, ��ꥪ⠬� �������, �ࠢ�塞묨 �ଠ�� � ॣ���ࠬ�.'}
 },
 {
  en: {date: 'CERTIFICATION', title: '1C:Professional', body: 'Certified in the 1C:Enterprise 8.3 platform.'},
  ru: {date: '������������', title: '1�:����ᨮ���', body: '����䨪�� �� �����ଥ 1�:�।���⨥ 8.3.'}
 },
 {
  en: {date: 'ONGOING', title: 'Applied Informatics', body: 'Studying corporate information systems and exploring multi-agent orchestration, context and evaluation.'},
  ru: {date: '������', title: '�ਪ������ ���ଠ⨪�', body: '����� ��௮�⨢�� ���ଠ樮��� ��⥬�, �થ����� ����⮢, ���⥪�� � �業�� ��-��⥬.'}
 }
];
