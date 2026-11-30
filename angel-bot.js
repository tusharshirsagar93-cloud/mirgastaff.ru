(function(){
  if(document.getElementById('angel-bot-root')) return;
  const isRu = () => /[А-Яа-яЁё]{3,}/.test((document.querySelector('h1, h2') || document.body).textContent);
  let lang = isRu() ? 'ru' : 'en';
  let open = false;

  const TXT = {
    en: {
      name: 'Angel',
      role: 'Reception Desk · WorkMigraPro',
      pill: 'Chat with Angel',
      bubble: "Hi! I'm Angel from Reception. Please create your profile first to apply for jobs!",
      welcome: "Welcome to WorkMigraPro! 👋 I'm <b>Angel</b>, your virtual receptionist.<br><br>To apply for jobs in Russia or contact employers, please <b>create your free profile first</b> (takes 2 mins — <b>3 Months Free</b> with no obligations). How may I assist you?",
      q1: '📝 Create Profile First',
      q2: '💼 Browse Jobs',
      q3: '🏢 I am an Employer',
      q4: '❓ Support / Contact',
      ph: 'Ask Angel a question...',
      goReg: 'Open Registration Form →',
      goJobs: 'View Job Listings →',
      goEmp: 'Open Employer Portal →',
      r1: "Great choice! Please fill out your <b>Surname, Name, Email, Skills & Work Photos</b> in the Worker Registration form. Once submitted, Russian employers can view your profile and message you directly!",
      r2: "You can explore live vacancies on our Job Listings page. <b>Tip:</b> Create your free profile first so the Director and employers can review your application right away.",
      r3: "Welcome! You can register your company for free, browse verified workers, and post vacancies directly in the <b>Employer Portal</b>.",
      r4: "I'm right here to help you! 😊 The fastest way to get noticed by Russian employers is through your <b>WorkMigraPro Profile</b> — once you create it (takes 2 minutes, 100% free), you unlock <b>direct EN ⇄ RU chat with the Director</b>. You can also write to us anytime at <b>migrapro@imap.mail.ru</b>.",
      phoneReply: "I'd love to help you connect quickly! 😊 To keep your passport safe and get faster replies, our reception handles everything inside your <b>WorkMigraPro Profile</b> with <b>direct EN ⇄ RU chat with the Director</b>. Please create your free profile first, or email us anytime at <b>migrapro@imap.mail.ru</b>.",
      fallback: "Thank you for messaging! To get started, please <b>create your free profile first</b> so our team and employers can review your details. Need technical help? Email <b>migrapro@imap.mail.ru</b>."
    },
    ru: {
      name: 'Анжел',
      role: 'Ресепшен · WorkMigraPro',
      pill: 'Чат с Анжел',
      bubble: 'Здравствуйте! Я Анжел (ресепшен). Пожалуйста, сначала создайте свой профиль!',
      welcome: 'Добро пожаловать в WorkMigraPro! 👋 Я <b>Анжел</b>, администратор ресепшена.<br><br>Чтобы откликаться на вакансии в России или связываться с работодателями, пожалуйста, <b>сначала создайте бесплатный профиль</b> (2 минуты — <b>3 месяца бесплатно</b> без обязательств). Чем помочь?',
      q1: '📝 Сначала создать профиль',
      q2: '💼 Смотреть вакансии',
      q3: '🏢 Я работодатель',
      q4: '❓ Поддержка / Контакты',
      ph: 'Напишите вопрос Анжел...',
      goReg: 'Перейти к анкете →',
      goJobs: 'Открыть вакансии →',
      goEmp: 'Кабинет работодателя →',
      r1: 'Отличный выбор! Заполните <b>Фамилию, Имя, Email, навыки и фото работ</b> в анкете соискателя. После этого работодатели смогут находить вас и писать напрямую!',
      r2: 'Вы можете посмотреть актуальные вакансии на странице объявлений. <b>Совет:</b> сначала создайте профиль, чтобы Директор и работодатели сразу увидели вашу анкету.',
      r3: 'Добро пожаловать! Зарегистрируйте компанию бесплатно, ищите проверенных работников и публикуйте вакансии в <b>Кабинете работодателя</b>.',
      r4: 'Я всегда рада вам помочь! 😊 Самый быстрый способ получить отклик от работодателей в России — создать <b>профиль WorkMigraPro</b> (это занимает 2 минуты и бесплатно), и у вас сразу откроется <b>прямой чат EN ⇄ RU с Директором</b>. Также вы всегда можете написать нам на <b>migrapro@imap.mail.ru</b>.',
      phoneReply: 'С радостью помогу! 😊 Для вашей безопасности и быстрого ответа наш ресепшен ведёт всё общение через <b>профиль WorkMigraPro</b> с <b>прямым чатом EN ⇄ RU с Директором</b>. Пожалуйста, сначала создайте бесплатный профиль или напишите нам на <b>migrapro@imap.mail.ru</b>.',
      fallback: 'Спасибо за обращение! Чтобы начать, пожалуйста, <b>сначала создайте бесплатный профиль</b>. По техническим вопросам пишите на <b>migrapro@imap.mail.ru</b>.'
    }
  };

  const avatarSvg = `<svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#ag)"/><circle cx="32" cy="24" r="11" fill="#fde68a"/><path d="M21 22c0-7 5-12 11-12s11 5 11 12c-2-3-6-5-11-5s-9 2-11 5z" fill="#3b2314"/><path d="M16 54c1-10 8-15 16-15s15 5 16 15" fill="#f8fafc"/><path d="M27 39l5 7 5-7" fill="#dc2626"/><circle cx="28" cy="24" r="1.3" fill="#1e293b"/><circle cx="36" cy="24" r="1.3" fill="#1e293b"/><path d="M29 28.5c2 1.8 4 1.8 6 0" stroke="#b45309" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M20 24c-2 0-2 5 0 5M44 24c2 0 2 5 0 5" stroke="#f59e0b" stroke-width="2" fill="none"/></svg>`;

  const css = `
  #angel-bot-root{position:fixed;right:18px;bottom:18px;z-index:99999;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  #angel-bubble{position:absolute;right:0;bottom:68px;width:255px;background:#fff;color:#0f172a;padding:11px 28px 11px 13px;border-radius:14px;box-shadow:0 10px 28px rgba(15,23,42,.22);border:1px solid #e2e8f0;font-size:12.5px;line-height:1.4;cursor:pointer;display:none;animation:abFade .3s ease}
  #angel-bubble-x{position:absolute;top:6px;right:8px;border:none;background:none;color:#64748b;font-size:15px;cursor:pointer;line-height:1}
  #angel-fab{display:flex;align-items:center;gap:9px;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border:2px solid #f59e0b;border-radius:999px;padding:7px 15px 7px 7px;cursor:pointer;box-shadow:0 8px 24px rgba(15,23,42,.32);font-weight:600;font-size:13.5px}
  #angel-fab .av{width:36px;height:36px;border-radius:50%;overflow:hidden;position:relative;flex-shrink:0}
  #angel-fab .dot{width:10px;height:10px;background:#22c55e;border:2px solid #0f172a;border-radius:50%;position:absolute;right:0;bottom:0}
  #angel-win{position:absolute;right:0;bottom:66px;width:340px;max-width:calc(100vw - 28px);height:460px;max-height:74vh;background:#fff;border-radius:16px;box-shadow:0 16px 44px rgba(15,23,42,.28);border:1px solid #cbd5e1;display:none;flex-direction:column;overflow:hidden}
  #angel-hdr{background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;border-bottom:2px solid #f59e0b}
  #angel-hdr .av{width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;border:1.5px solid #f59e0b}
  #angel-hdr .meta{flex:1;min-width:0}
  #angel-hdr .nm{font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:6px}
  #angel-hdr .rl{font-size:11.5px;color:#cbd5e1}
  #angel-hdr button{background:rgba(255,255,255,.14);border:none;color:#fff;border-radius:6px;padding:4px 8px;font-size:11.5px;cursor:pointer;font-weight:600}
  #angel-msgs{flex:1;overflow-y:auto;padding:12px;background:#f8fafc;display:flex;flex-direction:column;gap:9px;font-size:13px;line-height:1.45}
  .am-bot{align-self:flex-start;max-width:86%;background:#fff;color:#0f172a;padding:10px 12px;border-radius:12px 12px 12px 3px;border:1px solid #e2e8f0;box-shadow:0 1px 3px rgba(0,0,0,.05)}
  .am-usr{align-self:flex-end;max-width:82%;background:#1e3a8a;color:#fff;padding:9px 12px;border-radius:12px 12px 3px 12px}
  .am-cta{display:inline-block;margin-top:8px;background:#dc2626;color:#fff!important;text-decoration:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:600}
  #angel-qr{padding:8px 10px;background:#fff;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:6px}
  .aqr-btn{background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:600;cursor:pointer}
  .aqr-btn:hover{background:#dbeafe}
  #angel-inp-row{display:flex;padding:8px;background:#fff;border-top:1px solid #e2e8f0;gap:6px}
  #angel-inp{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font-size:13px;outline:none}
  #angel-send{background:#1e3a8a;color:#fff;border:none;border-radius:8px;padding:0 13px;font-weight:700;cursor:pointer}
  @keyframes abFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`;

  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'angel-bot-root';
  root.innerHTML = `
    <div id="angel-bubble"><span id="angel-btxt"></span><button id="angel-bubble-x" type="button">×</button></div>
    <div id="angel-win">
      <div id="angel-hdr">
        <div class="av">${avatarSvg}</div>
        <div class="meta"><div class="nm" id="angel-nm"></div><div class="rl" id="angel-rl"></div></div>
        <button id="angel-lang" type="button"></button>
        <button id="angel-close" type="button">✕</button>
      </div>
      <div id="angel-msgs"></div>
      <div id="angel-qr"></div>
      <form id="angel-inp-row"><input id="angel-inp" type="text" autocomplete="off"><button id="angel-send" type="submit">→</button></form>
    </div>
    <button id="angel-fab" type="button"><div class="av">${avatarSvg}<span class="dot"></span></div><span id="angel-fab-txt"></span></button>`;
  document.body.appendChild(root);

  const $ = id => document.getElementById(id);
  const goTarget = (hash) => {
    const el = document.querySelector(hash);
    if(el){ el.scrollIntoView({behavior:'smooth'}); if(window.innerWidth<640) toggle(false); }
    else { window.location.href = '/index.html' + hash; }
  };

  const addMsg = (html, user=false, cta=null) => {
    const d = document.createElement('div');
    d.className = user ? 'am-usr' : 'am-bot';
    d.innerHTML = html;
    if(cta){
      const a = document.createElement('a');
      a.className = 'am-cta';
      a.textContent = cta.label;
      a.href = cta.href;
      if(cta.hash){ a.onclick = (e) => { e.preventDefault(); goTarget(cta.hash); }; }
      d.appendChild(document.createElement('br'));
      d.appendChild(a);
    }
    $('angel-msgs').appendChild(d);
    $('angel-msgs').scrollTop = $('angel-msgs').scrollHeight;
  };

  const renderLang = (reset=false) => {
    const t = TXT[lang];
    $('angel-nm').innerHTML = `${t.name} <span style="width:8px;height:8px;background:#22c55e;border-radius:50%;display:inline-block"></span>`;
    $('angel-rl').textContent = t.role;
    $('angel-fab-txt').textContent = t.pill;
    $('angel-btxt').textContent = t.bubble;
    $('angel-lang').textContent = lang === 'en' ? 'RU' : 'EN';
    $('angel-inp').placeholder = t.ph;
    const qr = $('angel-qr'); qr.innerHTML = '';
    [
      {k:'q1', fn:()=>{ addMsg(t.q1,true); addMsg(t.r1,false,{label:t.goReg,href:'/index.html#register',hash:'#register'}); }},
      {k:'q2', fn:()=>{ addMsg(t.q2,true); addMsg(t.r2,false,{label:t.goJobs,href:'/jobs.html'}); }},
      {k:'q3', fn:()=>{ addMsg(t.q3,true); addMsg(t.r3,false,{label:t.goEmp,href:'/index.html#employers',hash:'#employers'}); }},
      {k:'q4', fn:()=>{ addMsg(t.q4,true); addMsg(t.r4,false,{label:t.goReg,href:'/index.html#register',hash:'#register'}); }}
    ].forEach(item => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'aqr-btn'; b.textContent = t[item.k]; b.onclick = item.fn;
      qr.appendChild(b);
    });
    if(reset){ $('angel-msgs').innerHTML = ''; addMsg(t.welcome, false, {label:t.goReg,href:'/index.html#register',hash:'#register'}); }
  };

  const toggle = (force) => {
    open = typeof force === 'boolean' ? force : !open;
    $('angel-win').style.display = open ? 'flex' : 'none';
    if(open) $('angel-bubble').style.display = 'none';
  };

  $('angel-fab').onclick = () => toggle();
  $('angel-close').onclick = () => toggle(false);
  $('angel-bubble').onclick = (e) => { if(e.target.id!=='angel-bubble-x') toggle(true); };
  $('angel-bubble-x').onclick = (e) => { e.stopPropagation(); $('angel-bubble').style.display='none'; sessionStorage.setItem('angel_b_off','1'); };
  $('angel-lang').onclick = () => { manualLang = true; lang = lang === 'en' ? 'ru' : 'en'; renderLang(true); };

  let manualLang = false;
  const syncSiteLang = () => {
    if(manualLang) return;
    const next = isRu() ? 'ru' : 'en';
    if(next !== lang){
      lang = next;
      const hasUsr = $('angel-msgs').querySelector('.am-usr');
      renderLang(!hasUsr);
    }
  };
  document.addEventListener('click', () => setTimeout(syncSiteLang, 80));
  document.addEventListener('change', () => setTimeout(syncSiteLang, 80));
  const hTarget = document.querySelector('h1, h2') || document.body;
  new MutationObserver(() => setTimeout(syncSiteLang, 50)).observe(hTarget, {childList:true, subtree:true, characterData:true});

  $('angel-inp-row').onsubmit = (e) => {
    e.preventDefault();
    const v = $('angel-inp').value.trim();
    if(!v) return;
    $('angel-inp').value = '';
    addMsg(v.replace(/</g,'&lt;'), true);
    const l = v.toLowerCase(), t = TXT[lang];
    setTimeout(() => {
      if(/phone|number|whatsapp|call|tel|номер|телефон|ватсап|звон/.test(l))
        addMsg(t.phoneReply, false, {label:t.goReg,href:'/index.html#register',hash:'#register'});
      else if(/job|work|apply|resume|profile|ваканс|работ|анкет|профил|резюме/.test(l))
        addMsg(t.r1, false, {label:t.goReg,href:'/index.html#register',hash:'#register'});
      else if(/employ|hire|company|работодат|компан|нанят/.test(l))
        addMsg(t.r3, false, {label:t.goEmp,href:'/index.html#employers',hash:'#employers'});
      else
        addMsg(t.fallback, false, {label:t.goReg,href:'/index.html#register',hash:'#register'});
    }, 260);
  };

  renderLang(true);
  if(!sessionStorage.getItem('angel_b_off')){
    setTimeout(() => { if(!open) $('angel-bubble').style.display = 'block'; }, 2200);
  }
})();
