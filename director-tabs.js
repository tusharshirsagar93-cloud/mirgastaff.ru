(function(){
  const isRu = () => {
    const sel = document.getElementById('langSelect');
    if(sel && (sel.value === 'ru' || sel.value === 'en')) return sel.value === 'ru';
    const navLinks = Array.from(document.querySelectorAll('header a, nav a')).slice(1, 5);
    return navLinks.some(a => /[А-Яа-яЁё]{3,}/.test(a.textContent));
  };
  let activeTab = 'jobs';

  function tagGroup(el){
    if(!el || el.tagName !== 'DIV' || el.id === 'dirTabBar') return '';
    if(el.id === 'dirMvdCard') return 'mvd';
    if(el.id === 'dirAgenciesCard') return 'agencies';
    if(el.id === 'dirPaymentsCard') return 'payments';
    if(/Authorize Director Email|Company Email Routing|director@company\.com/i.test(el.textContent)) return '';
    if(/Director Control Panel|Панель управления директора/i.test(el.textContent) && !el.querySelector('#dirAppsTitle')) return '';
    if(el.querySelector('[data-i18n="dir_job_post_t"], [data-i18n="dir_job_list_t"]')) return 'jobs';
    if(el.querySelector('[data-i18n="dir_apps_live_t"]')) return 'apps';
    if(el.querySelector('[data-i18n="dir_emps_t"]')) return 'emps';
    if(el.querySelector('#dirAppsTitle')) return 'cands';
    if(/Blacklist|Чёрный список/i.test(el.textContent)) return 'bl';
    return '';
  }

  function applyDirectorTabs(){
    const pubEl = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,b,strong')).find(el => el.children.length === 0 && /Published Jobs|Опубликованные вакансии/i.test(el.textContent));
    if(!pubEl) return;
    let dir = pubEl.parentElement;
    while(dir && dir !== document.body){
      if(dir.querySelector('#dirAppsTitle') && dir.querySelector('[data-i18n="dir_emps_t"]')) break;
      dir = dir.parentElement;
    }
    if(!dir || dir === document.body) return;

    const ru = isRu();
    if(window.renderMvdDocsCard) window.renderMvdDocsCard(dir, ru);
    if(window.renderAgenciesDirCard) window.renderAgenciesDirCard(dir, ru);
    if(window.renderPaymentsDirCard) window.renderPaymentsDirCard(dir, ru);

    const cards = [];
    Array.from(dir.children).forEach(el => {
      const grp = tagGroup(el);
      if(grp){
        el.dataset.dirGroup = grp;
        cards.push(el);
      }
    });
    if(!cards.length) return;

    const defs = [
      {id:'jobs',     lbl: ru ? '💼 Вакансии' : '💼 Jobs'},
      {id:'apps',     lbl: ru ? '📋 Отклики' : '📋 Job Applications'},
      {id:'emps',     lbl: ru ? '🏢 Работодатели' : '🏢 Employers'},
      {id:'bl',       lbl: ru ? '🚫 Чёрный список' : '🚫 Blacklist'},
      {id:'cands',    lbl: ru ? '👥 Кандидаты' : '👥 Candidates'},
      {id:'mvd',      lbl: ru ? '📄 Документы РФ' : '📄 MVD Docs'},
      {id:'agencies', lbl: ru ? '🏢 Агентства' : '🏢 Agencies'},
      {id:'payments', lbl: ru ? '💳 Оплаты' : '💳 Payments'}
    ];

    let bar = document.getElementById('dirTabBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'dirTabBar';
      bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;padding:10px;background:#fff;border-radius:12px;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(15,23,42,.05)';
      defs.forEach(d => {
        const b = document.createElement('button');
        b.type = 'button';
        b.onclick = () => {
          activeTab = d.id;
          applyDirectorTabs();
          if(d.id === 'payments' && window.msDirRefreshPayments) window.msDirRefreshPayments(false);
        };
        bar.appendChild(b);
      });
      const firstBodyCard = cards.find(c => c.dataset.dirGroup === 'jobs');
      if(firstBodyCard) dir.insertBefore(bar, firstBodyCard);
    }

    Array.from(bar.children).forEach((b, idx) => {
      const d = defs[idx];
      if(!d) return;
      const act = activeTab === d.id;
      if(b.textContent !== d.lbl) b.textContent = d.lbl;
      b.style.cssText = `padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid ${act?'#1d4ed8':'#cbd5e1'};background:${act?'#1d4ed8':'#f8fafc'};color:${act?'#fff':'#334155'}`;
    });

    cards.forEach(c => {
      c.style.display = (c.dataset.dirGroup === activeTab) ? '' : 'none';
    });

    const sel = document.getElementById('langSelect');
    if(sel && !sel.dataset.dirTabLang){
      sel.dataset.dirTabLang = '1';
      sel.addEventListener('change', () => setTimeout(applyDirectorTabs, 50));
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(applyDirectorTabs, 450);
    setInterval(applyDirectorTabs, 900);
    document.addEventListener('click', e => { if(!e.target.closest('#dirTabBar')) setTimeout(applyDirectorTabs, 120); });
  });
})();
