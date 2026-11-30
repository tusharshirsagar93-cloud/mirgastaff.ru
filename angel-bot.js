(function(){
  if(document.getElementById('angel-bot-root')) return;
  const isRu = () => /[А-Яа-яЁё]{3,}/.test((document.querySelector('h1, h2') || document.body).textContent);
  let lang = isRu() ? 'ru' : 'en', open = false, manualLang = false;

  const TXT = {
    en: {
      name:'Angel', role:'AI Receptionist · WorkMigraPro', pill:'Chat with Angel',
      typing:'Angel is typing...', ph:'Ask Angel anything (visa, salary, profile)...',
      bubble:"Hi! I'm Angel, your AI Receptionist. Ask me anything or create your free profile!",
      welcome:"Welcome to WorkMigraPro! 👋 I'm <b>Angel</b>, your AI Receptionist.<br><br>To get hired in Russia faster, please <b>create your free profile first</b> (takes 2 mins — <b>3 Months Free</b> with zero agency fees). Ask me anything about jobs, visas, salary, or documents!",
      q1:'📝 Create Profile', q2:'📘 Visa & Docs', q3:'💰 Salary & Fees', q4:'🏢 For Employers',
      goReg:'Open Registration Form →', goJobs:'View Job Listings →', goEmp:'Open Employer Portal →', goCrypto:'Open Crypto Pay →',
      kb: [
        { re:/^(hi|hello|hey|hii|namaste|salam|good morning|good evening)/i, r:"Hello! 😊 Welcome to WorkMigraPro Reception! I'm <b>Angel</b>. Are you looking for a job in Russia or hiring workers? Let's start by creating your free profile!", cta:'reg' },
        { re:/who are you|are you (ai|bot|human|real)|artificial/i, r:"I'm <b>Angel</b>, WorkMigraPro's smart AI Receptionist! 😊 I can answer your questions about Russian jobs, visas, documents, and salaries, and guide you directly to the Director.", cta:'reg' },
        { re:/free|price|cost|fee|money|charge|pay|pro|3 month|promo/i, r:"<b>Worker registration is 100% FREE</b> with zero agency fees! 🎁 Right now we also have a <b>3 Months Free</b> promo with no obligations. (Optional Worker Pro is ₽499/mo for priority placement.)", cta:'reg' },
        { re:/visa|permit|invitation|patent|mvd|legal|quota|sponsor/i, r:"<b>ООО «МИГРАСТАФФ»</b> (Moscow) supports lawful work invitations, patents, and MVD-compliant contracts. Check <b>Visa Sponsorship</b> on jobs, and submit your verified profile first so our team can review your eligibility!", cta:'reg' },
        { re:/doc|passport|id|paper|certif|photo|portfolio|pic/i, r:"You just need your basic details, a clear face photo, and <b>work portfolio photos</b> (workers with work photos get <b>4x more employer messages!</b>). Passport/ID upload is optional for the <b>✅ Verified</b> badge.", cta:'reg' },
        { re:/salary|wage|ruble|rub|inr|pay|earn|income|currency/i, r:"Typical monthly salaries on WorkMigraPro range from <b>₽45,000 to ₽100,000+</b> depending on your trade and experience. You can check exact INR/BDT/PKR rates using our live <b>Currency Converter</b> on the homepage!", cta:'jobs' },
        { re:/welder|cook|driver|nurse|construct|electri|mechanic|mason|warehouse|farmer|housekeep|it |trade|job|work|vacan/i, r:"Yes! Russian employers actively hire <b>Welders, Cooks, Drivers, Construction workers, Electricians, Mechanics, Nurses, Warehouse staff</b> & more. Create your free profile first so employers can contact you directly!", cta:'reg' },
        { re:/countr|india|bangla|pakistan|nepal|africa|nigeria|egypt|uzbek|tajik|eligible|who can/i, r:"Workers from <b>40+ countries</b> (12,400+ verified profiles) use WorkMigraPro! Anyone with valid trade skills can register free in 2 minutes.", cta:'reg' },
        { re:/safe|privacy|scam|fraud|trust|protect|lock/i, r:"Your safety comes first! 🔒 Your passport & contact details stay <b>locked & private</b> — other candidates cannot see them. Only verified employers and the Director can review your profile.", cta:'reg' },
        { re:/director|albert|chat|translat|message|language/i, r:"Once you create & lock your profile, you unlock <b>private EN ⇄ RU auto-translated chat directly with the Director</b> inside your Profile section!", cta:'reg' },
        { re:/login|password|unlock|forgot|account|sign in/i, r:"Scroll to <b>Private Candidate Profile</b> (or tap <b>Profile Login</b> in the top menu) to sign in with your Email & Password. If you forgot it, tap <b>Forgot Password?</b> there.", cta:'reg' },
        { re:/employ|company|hire|post job|recruiter|agency|business/i, r:"Employers can register free in the <b>Employer Portal</b>, browse 12,400+ verified workers, and post vacancies (approved live by the Director) — 3 Months Free!", cta:'emp' },
        { re:/crypto|usdt|ton|btc|eth|wallet/i, r:"We support <b>Crypto Pay (USDT / TON / BTC / ETH)</b> for Worker Pro upgrades, employer contact packs (₽150/contact), and corporate invoices.", cta:'crypto' },
        { re:/ticket|flight|hous|accommod|room|food|stay|travel/i, r:"Accommodation, meals, and travel/visa terms are specified on each job listing and confirmed directly in your official offer from the employer/Director.", cta:'jobs' },
        { re:/phone|whatsapp|call|number|contact|email|address|office|moscow|support/i, r:"I'm right here to help you! 😊 Our Moscow office is at <b>Pererva Street, House 16, Room 16P</b>. For fast replies, please create your free profile first (unlocks direct Director chat), or email <b>migrapro@imap.mail.ru</b>.", cta:'reg' },
        { re:/thank|thanks|ok|okay|bye|great|good|nice/i, r:"You're very welcome! 😊 Please let me know anytime if you need help with your profile or job search. Wishing you success in Russia!", cta:null }
      ],
      fallback:"Great question! 😊 To give you exact job, visa, and employer responses, please <b>create your free profile first</b> (takes 2 minutes) or pick a topic below — you can also email <b>migrapro@imap.mail.ru</b>."
    },
    ru: {
      name:'Анжел', role:'ИИ-Ресепшен · WorkMigraPro', pill:'Чат с Анжел',
      typing:'Анжел печатает...', ph:'Спросите Анжел (виза, зарплата, анкета)...',
      bubble:'Здравствуйте! Я Анжел, ИИ-ресепшен. Задайте любой вопрос или создайте бесплатный профиль!',
      welcome:'Добро пожаловать в WorkMigraPro! 👋 Я <b>Анжел</b>, ваш ИИ-администратор.<br><br>Чтобы быстрее устроиться в России, пожалуйста, <b>сначала создайте бесплатный профиль</b> (2 минуты — <b>3 месяца бесплатно</b>, без комиссий). Спрашивайте о вакансиях, визах, документах и зарплате!',
      q1:'📝 Создать профиль', q2:'📘 Виза и документы', q3:'💰 Зарплата и цены', q4:'🏢 Работодателям',
      goReg:'Перейти к анкете →', goJobs:'Смотреть вакансии →', goEmp:'Кабинет работодателя →', goCrypto:'Криптооплата →',
      kb: [
        { re:/^(привет|здравствуй|добрый|здрасте|салам|хай)/i, r:'Здравствуйте! 😊 Добро пожаловать на ресепшен WorkMigraPro! Я <b>Анжел</b>. Вы ищете работу в России или подбираете персонал? Начните с бесплатного профиля!', cta:'reg' },
        { re:/кто ты|ты (ии|бот|робот|человек)|искусствен/i, r:'Я <b>Анжел</b>, умный ИИ-ресепшен WorkMigraPro! 😊 Отвечу на все вопросы о работе в РФ, визах, патентах и помогу заполнить анкету для связи с Директором.', cta:'reg' },
        { re:/бесплат|цен|стои|деньг|оплат|комисс|плат|3 месяц|тариф/i, r:'<b>Регистрация для работников 100% БЕСПЛАТНА</b>, без комиссий агентств! 🎁 Сейчас также действует акция <b>3 месяца бесплатно</b> без обязательств. (Pro-статус по желанию — ₽499/мес.)', cta:'reg' },
        { re:/виз|патент|приглаш|мвд|разреш|квот|легаль|оформ/i, r:'<b>ООО «МИГРАСТАФФ»</b> (Москва) сопровождает оформление рабочих приглашений, патентов и договоров по требованиям МВД РФ. Создайте проверенный профиль, чтобы мы рассмотрели вашу заявку!', cta:'reg' },
        { re:/документ|паспорт|удостов|справк|фото|портфол|сним/i, r:'Нужны базовые данные, чёткое фото лица и <b>фото ваших работ</b> (с ними работодатели отвечают в <b>4 раза чаще!</b>). Паспорт/ID загружается по желанию для значка <b>✅ Проверен</b>.', cta:'reg' },
        { re:/зарплат|оклад|рубл|доход|платят|курс|сколько/i, r:'Зарплаты на WorkMigraPro обычно составляют <b>от ₽45,000 до ₽100,000+ в месяц</b> в зависимости от профессии и опыта. На главной странице есть онлайн-конвертер валют!', cta:'jobs' },
        { re:/сварщик|повар|водител|медсестр|строй|электр|механик|каменщ|склад|фермер|горнич|ваканс|работ|професс/i, r:'Да! Работодатели в России активно ищут <b>сварщиков, поваров, водителей, строителей, электриков, механиков, сотрудников склада</b> и др. Создайте профиль, чтобы получать предложения напрямую!', cta:'reg' },
        { re:/стран|инди|бангладеш|пакистан|непал|африк|нигери|егип|узбек|таджик|граждан/i, r:'На платформе работают специалисты из <b>40+ стран</b> (более 12,400 проверенных анкет). Зарегистрироваться бесплатно может любой квалифицированный кандидат!', cta:'reg' },
        { re:/безопас|приват|обман|мошен|защит|данн|скрыв/i, r:'Ваши данные надёжно защищены! 🔒 Паспорт и контакты <b>заблокированы и приватны</b> — другие кандидаты их не видят. Доступ есть только у Директора и проверенных работодателей.', cta:'reg' },
        { re:/директор|альберт|чат|перевод|сообщ|язык/i, r:'Сразу после заполнения анкеты вам откроется <b>личный чат с Директором с автопереводом EN ⇄ RU</b> прямо в вашем Профиле!', cta:'reg' },
        { re:/войти|логин|парол|забыл|аккаунт|разблок/i, r:'Перейдите в раздел <b>Личный профиль кандидата</b> (или «Вход в профиль» в меню), чтобы войти по Email и паролю. Там же есть кнопка восстановления пароля.', cta:'reg' },
        { re:/работодат|компан|нанят|размест|персонал|агентст/i, r:'Работодатели могут бесплатно зарегистрироваться в <b>Кабинете работодателя</b>, искать работников и публиковать вакансии (после одобрения Директора) — сейчас 3 месяца бесплатно!', cta:'emp' },
        { re:/крипт|usdt|ton|btc|eth/i, r:'Мы принимаем <b>Криптооплату (USDT / TON / BTC / ETH)</b> за Pro-тарифы, открытие контактов (₽150/контакт) и корпоративные счета.', cta:'crypto' },
        { re:/билет|перелет|жиль|общежит|прожив|питан/i, r:'Условия проживания, питания и оформления визы указываются в каждой вакансии и подтверждаются напрямую в предложении от работодателя или Директора.', cta:'jobs' },
        { re:/телефон|ватсап|whatsapp|звон|номер|контакт|почт|email|адрес|офис|москв|поддерж/i, r:'Я всегда рада помочь! 😊 Наш офис: <b>Москва, ул. Перерва, д. 16, пом. 16П</b>. Для быстрого ответа создайте бесплатный профиль (откроется чат с Директором), либо напишите на <b>migrapro@imap.mail.ru</b>.', cta:'reg' },
        { re:/спасиб|благодар|хорош|пока|ладно|понят/i, r:'Пожалуйста! 😊 Если появятся вопросы по анкете или работе в России — я всегда здесь. Удачи!', cta:null }
      ],
      fallback:'Отличный вопрос! 😊 Чтобы получить точный ответ по вакансии или визе, пожалуйста, <b>сначала создайте бесплатный профиль</b> (2 минуты) или выберите тему ниже. По тех. вопросам: <b>migrapro@imap.mail.ru</b>.'
    }
  };
  const avatarSvg = `<svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#ag)"/><circle cx="32" cy="24" r="11" fill="#fde68a"/><path d="M21 22c0-7 5-12 11-12s11 5 11 12c-2-3-6-5-11-5s-9 2-11 5z" fill="#3b2314"/><path d="M16 54c1-10 8-15 16-15s15 5 16 15" fill="#f8fafc"/><path d="M27 39l5 7 5-7" fill="#dc2626"/><circle cx="28" cy="24" r="1.3" fill="#1e293b"/><circle cx="36" cy="24" r="1.3" fill="#1e293b"/><path d="M29 28.5c2 1.8 4 1.8 6 0" stroke="#b45309" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M20 24c-2 0-2 5 0 5M44 24c2 0 2 5 0 5" stroke="#f59e0b" stroke-width="2" fill="none"/></svg>`;
  const css = `#angel-bot-root{position:fixed;right:18px;bottom:18px;z-index:99999;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#angel-bubble{position:absolute;right:0;bottom:68px;width:255px;background:#fff;color:#0f172a;padding:11px 28px 11px 13px;border-radius:14px;box-shadow:0 10px 28px rgba(15,23,42,.22);border:1px solid #e2e8f0;font-size:12.5px;line-height:1.4;cursor:pointer;display:none}#angel-bubble-x{position:absolute;top:6px;right:8px;border:none;background:none;color:#64748b;font-size:15px;cursor:pointer}@keyframes abFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes abWave{0%,100%{transform:rotate(0deg)}50%{transform:rotate(22deg)}}@keyframes abBlink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(0.1)}}@keyframes abPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(1.15)}}#angel-fab{display:flex;align-items:center;gap:9px;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border:2px solid #f59e0b;border-radius:999px;padding:4px 12px 4px 6px;background:linear-gradient(135deg,#0f172a,#1e3a8a);cursor:pointer;box-shadow:0 8px 24px rgba(15,23,42,.32);font-weight:600;font-size:13.5px}#angel-fab .av{width:36px;height:36px;border-radius:50%;overflow:hidden;position:relative;flex-shrink:0}#angel-fab .dot{width:10px;height:10px;background:#22c55e;border:2px solid #0f172a;border-radius:50%;position:absolute;right:0;bottom:0}#angel-win{position:absolute;right:0;bottom:66px;width:345px;max-width:calc(100vw - 28px);height:470px;max-height:74vh;background:#fff;border-radius:16px;box-shadow:0 16px 44px rgba(15,23,42,.28);border:1px solid #cbd5e1;display:none;flex-direction:column;overflow:hidden}#angel-hdr{background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;border-bottom:2px solid #f59e0b}#angel-hdr .av{width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;border:1.5px solid #f59e0b}#angel-hdr .meta{flex:1}#angel-hdr .nm{font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:6px}#angel-hdr .rl{font-size:11.5px;color:#cbd5e1}#angel-hdr button{background:rgba(255,255,255,.14);border:none;color:#fff;border-radius:6px;padding:4px 8px;font-size:11.5px;cursor:pointer;font-weight:600}#angel-msgs{flex:1;overflow-y:auto;padding:12px;background:#f8fafc;display:flex;flex-direction:column;gap:9px;font-size:13px;line-height:1.45}.am-bot{align-self:flex-start;max-width:86%;background:#fff;color:#0f172a;padding:10px 12px;border-radius:12px 12px 12px 3px;border:1px solid #e2e8f0;box-shadow:0 1px 3px rgba(0,0,0,.05)}.am-usr{align-self:flex-end;max-width:82%;background:#1e3a8a;color:#fff;padding:9px 12px;border-radius:12px 12px 3px 12px}.am-cta{display:inline-block;margin-top:8px;background:#dc2626;color:#fff!important;text-decoration:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:600}#angel-qr{padding:8px 10px;background:#fff;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:6px}.aqr-btn{background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:600;cursor:pointer}#angel-inp-row{display:flex;padding:8px;background:#fff;border-top:1px solid #e2e8f0;gap:6px}#angel-inp{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font-size:13px;outline:none}#angel-send{background:#1e3a8a;color:#fff;border:none;border-radius:8px;padding:0 13px;font-weight:700;cursor:pointer}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'angel-bot-root';
  root.innerHTML = `<div id="angel-bubble"><span id="angel-btxt"></span><button id="angel-bubble-x" type="button">×</button></div><div id="angel-win"><div id="angel-hdr"><div class="av"><img src="/angel-avatar.jpg" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block"></div><div class="meta"><div class="nm" id="angel-nm"></div><div class="rl" id="angel-rl"></div></div><button id="angel-lang" type="button"></button><button id="angel-close" type="button">✕</button></div><div id="angel-msgs"></div><div id="angel-qr"></div><form id="angel-inp-row"><input id="angel-inp" type="text" autocomplete="off"><button id="angel-send" type="submit">→</button></form></div><button id="angel-fab" type="button"><svg viewBox="0 0 80 88" width="56" height="62" style="overflow:visible;filter:drop-shadow(0 6px 14px rgba(34,211,238,.45))">
  <g style="animation:abFloat 2.8s ease-in-out infinite">
    <path d="M22 28c0-11 8-19 18-19s18 8 18 19c-4-5-10-8-18-8s-14 3-18 8z" fill="#e2e8f0"/>
    <rect x="19" y="16" width="42" height="28" rx="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <path d="M20 26c-4 0-4 10 0 10M60 26c4 0 4 10 0 10" stroke="#22d3ee" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M22 18c4-9 32-9 36 0" stroke="#cbd5e1" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g style="animation:abBlink 4s infinite;transform-origin:40px 29px">
      <circle cx="32" cy="29" r="3.2" fill="#0284c7"/><circle cx="33" cy="28" r="1" fill="#fff"/>
      <circle cx="48" cy="29" r="3.2" fill="#0284c7"/><circle cx="49" cy="28" r="1" fill="#fff"/>
    </g>
    <path d="M35 36c3 2.5 7 2.5 10 0" stroke="#f43f5e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="25" y="46" width="30" height="26" rx="11" fill="#0f172a" stroke="#94a3b8" stroke-width="1.8"/>
    <circle cx="40" cy="58" r="5.5" fill="#22d3ee" style="animation:abPulse 1.6s ease-in-out infinite"/>
    <g style="animation:abWave 1.8s ease-in-out infinite;transform-origin:56px 52px">
      <path d="M55 52 L68 39" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
      <circle cx="69" cy="38" r="4" fill="#22d3ee"/>
    </g>
    <path d="M25 52 L14 62" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
  </g>
</svg><span id="angel-fab-txt"></span></button>`;
  document.body.appendChild(root);

  const $ = id => document.getElementById(id);
  const ctaMap = t => ({ reg:{label:t.goReg,href:'/index.html#register',hash:'#register'}, jobs:{label:t.goJobs,href:'/jobs.html'}, emp:{label:t.goEmp,href:'/index.html#employers',hash:'#employers'}, crypto:{label:t.goCrypto,href:'/crypto.html'} });
  const goTarget = h => { const el=document.querySelector(h); if(el){el.scrollIntoView({behavior:'smooth'});if(window.innerWidth<640)toggle(false);} else window.location.href='/index.html'+h; };
  const addMsg = (html, user=false, ctaKey=null) => {
    const d=document.createElement('div'); d.className=user?'am-usr':'am-bot'; d.innerHTML=html;
    if(ctaKey){ const c=ctaMap(TXT[lang])[ctaKey]; if(c){ const a=document.createElement('a'); a.className='am-cta'; a.textContent=c.label; a.href=c.href; if(c.hash)a.onclick=e=>{e.preventDefault();goTarget(c.hash);}; d.appendChild(document.createElement('br')); d.appendChild(a); } }
    $('angel-msgs').appendChild(d); $('angel-msgs').scrollTop=$('angel-msgs').scrollHeight; return d;
  };
  const answer = (q) => {
    const t = TXT[lang], typ = addMsg(`<i style="color:#64748b">${t.typing}</i>`);
    setTimeout(() => {
      typ.remove();
      const hit = t.kb.find(item => item.re.test(q));
      if(hit) addMsg(hit.r, false, hit.cta);
      else addMsg(t.fallback, false, 'reg');
    }, 380);
  };
  const renderLang = (reset=false) => {
    const t = TXT[lang];
    $('angel-nm').innerHTML = `${t.name} <span style="width:8px;height:8px;background:#22c55e;border-radius:50%;display:inline-block"></span>`;
    $('angel-rl').textContent = t.role; $('angel-fab-txt').textContent = t.pill; $('angel-btxt').textContent = t.bubble;
    $('angel-lang').textContent = lang==='en'?'RU':'EN'; $('angel-inp').placeholder = t.ph;
    const qr=$('angel-qr'); qr.innerHTML='';
    [{k:'q1',q:'register'},{k:'q2',q:'visa'},{k:'q3',q:'salary'},{k:'q4',q:'employer'}].forEach(it=>{
      const b=document.createElement('button'); b.type='button'; b.className='aqr-btn'; b.textContent=t[it.k];
      b.onclick=()=>{ addMsg(t[it.k],true); answer(it.q); }; qr.appendChild(b);
    });
    if(reset){ $('angel-msgs').innerHTML=''; addMsg(t.welcome, false, 'reg'); }
  };
  const toggle = f => { open=typeof f==='boolean'?f:!open; $('angel-win').style.display=open?'flex':'none'; if(open)$('angel-bubble').style.display='none'; };
  $('angel-fab').onclick=()=>toggle(); $('angel-close').onclick=()=>toggle(false);
  $('angel-bubble').onclick=e=>{if(e.target.id!=='angel-bubble-x')toggle(true);};
  $('angel-bubble-x').onclick=e=>{e.stopPropagation();$('angel-bubble').style.display='none';sessionStorage.setItem('angel_b_off','1');};
  $('angel-lang').onclick=()=>{manualLang=true;lang=lang==='en'?'ru':'en';renderLang(true);};
  const syncSite=()=>{ if(manualLang)return; const n=isRu()?'ru':'en'; if(n!==lang){lang=n;renderLang(!$('angel-msgs').querySelector('.am-usr'));} };
  document.addEventListener('click',()=>setTimeout(syncSite,80));
  document.addEventListener('change',()=>setTimeout(syncSite,80));
  new MutationObserver(()=>setTimeout(syncSite,50)).observe(document.querySelector('h1, h2')||document.body,{childList:true,subtree:true,characterData:true});
  $('angel-inp-row').onsubmit = e => { e.preventDefault(); const v=$('angel-inp').value.trim(); if(!v)return; $('angel-inp').value=''; addMsg(v.replace(/</g,'&lt;'),true); answer(v); };
  renderLang(true);
  if(!sessionStorage.getItem('angel_b_off')) setTimeout(()=>{if(!open)$('angel-bubble').style.display='block';},2200);
})();
