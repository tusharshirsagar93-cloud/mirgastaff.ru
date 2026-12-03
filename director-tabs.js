(function(){
  const isRu = () => {
    const navLinks = Array.from(document.querySelectorAll('header a, nav a')).slice(1, 5);
    return navLinks.some(a => /[А-Яа-яЁё]{3,}/.test(a.textContent));
  };
  let activeTab = 'jobs';

  function applyDirectorTabs(){
    const pubEl = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,b,strong')).find(el => el.children.length === 0 && /Published Jobs|Опубликованные вакансии/i.test(el.textContent));
    if(!pubEl) return;
    let dir = pubEl.parentElement, cards = [];
    while(dir && dir !== document.body){
      cards = Array.from(dir.children).filter(el => el.tagName === 'DIV' && el.id !== 'dirTabBar' && el.textContent.trim().length > 20 && !/Authorize Director Email|Company Email Routing|director@company\.com/i.test(el.textContent));
      if(cards.length >= 6 && /Blacklist|Чёрный список/i.test(dir.textContent)) break;
      dir = dir.parentElement;
    }
    if(!dir || cards.length < 6) return;

    if(!dir.dataset.tabsTagged){
      dir.dataset.tabsTagged = '1';
      const offset = /Director Control Panel|Панель управления директора/i.test(cards[0].textContent) ? 1 : 0;
      if(cards[offset])     cards[offset].dataset.dirGroup = 'jobs';
      if(cards[offset + 1]) cards[offset + 1].dataset.dirGroup = 'jobs';
      if(cards[offset + 2]) cards[offset + 2].dataset.dirGroup = 'apps';
      if(cards[offset + 3]) cards[offset + 3].dataset.dirGroup = 'emps';
      if(cards[offset + 4]) cards[offset + 4].dataset.dirGroup = 'bl';
      if(cards[offset + 5]) cards[offset + 5].dataset.dirGroup = 'cands';
    }

    const ru = isRu();
    if(window.renderMvdDocsCard) window.renderMvdDocsCard(dir, ru);
    if(window.renderAgenciesDirCard) window.renderAgenciesDirCard(dir, ru);
    cards = Array.from(dir.children).filter(el => el.tagName === 'DIV' && el.id !== 'dirTabBar' && el.textContent.trim().length > 20 && !/Authorize Director Email|Company Email Routing|director@company\.com/i.test(el.textContent));
    const defs = [
      {id:'jobs',     lbl: ru ? '📢 Вакансии' : '📢 Jobs'},
      {id:'apps',     lbl: ru ? '📋 Отклики' : '📋 Job Applications'},
      {id:'emps',     lbl: ru ? '🏢 Работодатели' : '🏢 Employers'},
      {id:'bl',       lbl: ru ? '🚫 Чёрный список' : '🚫 Blacklist'},
      {id:'cands',    lbl: ru ? '👥 Кандидаты' : '👥 Candidates'},
      {id:'mvd',      lbl: ru ? '📄 Документы РФ' : '📄 MVD Docs'},
      {id:'agencies', lbl: ru ? '🏢 Агентства' : '🏢 Agencies'}
    ];

    let bar = document.getElementById('dirTabBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'dirTabBar';
      bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;padding:10px;background:#fff;border-radius:12px;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(15,23,42,.05)';
      defs.forEach(d => {
        const b = document.createElement('button');
        b.type = 'button';
        b.onclick = () => { activeTab = d.id; applyDirectorTabs(); };
        bar.appendChild(b);
      });
      const firstBodyCard = cards.find(c => c.dataset.dirGroup === 'jobs');
      if(firstBodyCard) dir.insertBefore(bar, firstBodyCard);
    }

    Array.from(bar.children).forEach((b, idx) => {
      const d = defs[idx], act = activeTab === d.id;
      if(b.textContent !== d.lbl) b.textContent = d.lbl;
      b.style.cssText = `padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid ${act?'#1d4ed8':'#cbd5e1'};background:${act?'#1d4ed8':'#f8fafc'};color:${act?'#fff':'#334155'}`;
    });

    cards.forEach(c => {
      if(c.dataset.dirGroup) c.style.display = (c.dataset.dirGroup === activeTab) ? '' : 'none';
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(applyDirectorTabs, 450);
    setInterval(applyDirectorTabs, 900);
    document.addEventListener('click', e => { if(!e.target.closest('#dirTabBar')) setTimeout(applyDirectorTabs, 120); });
  });
})();
