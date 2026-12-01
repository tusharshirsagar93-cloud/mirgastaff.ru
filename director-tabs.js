(function(){
  const isRu = () => {
    const sel = Array.from(document.querySelectorAll('select')).find(x => /Русский/i.test(x.textContent) && /English/i.test(x.textContent));
    if(sel) return /ru|рус/i.test((sel.value||'') + ' ' + (sel.options[sel.selectedIndex]?.text||''));
    const lnk = document.querySelector('header a, nav a');
    return lnk ? /[А-Яа-яЁё]{3,}/.test(lnk.textContent) : false;
  };
  let activeTab = 'jobs', busy = false;

  const RU_MAP = [
    ['+ Post New Job Vacancy', '+ Разместить вакансию'],
    ['Published Jobs', 'Опубликованные вакансии'],
    ['Job Applications (Live)', 'Отклики на вакансии (Живая лента)'],
    ['Registered Employers', 'Зарегистрированные работодатели'],
    ['Candidate Applications', 'Заявки кандидатов'],
    ['Director Control Panel', 'Панель управления Директора'],
    ['Job Title', 'Должность'],
    ['City / Location (Russia)', 'Город / Регион (РФ)'],
    ['Monthly Salary', 'Зарплата в месяц'],
    ['Publish Job', 'Опубликовать вакансию'],
    ['Mark Pending', 'В ожидание'],
    ['Suspend', 'Приостановить'],
    ['Restore', 'Восстановить'],
    ['Delete', 'Удалить'],
    ['Ban', 'Заблокировать'],
    ['Close', 'Закрыть'],
    ['CANDIDATE', 'КАНДИДАТ'],
    ['COMPANY', 'КОМПАНИЯ'],
    ['LOCATION', 'ГОРОД'],
    ['SALARY', 'ЗАРПЛАТА'],
    ['STATUS', 'СТАТУС'],
    ['ACTION', 'ДЕЙСТВИЕ'],
    ['TITLE', 'ВАКАНСИЯ'],['Title', 'Вакансия'],['Location', 'Город'],['Salary', 'Зарплата'],['Action', 'Действие'],['Candidate', 'Кандидат'],['Company', 'Компания'],['Status', 'Статус'],['City', 'Город'],
    ['CITY', 'ГОРОД'],
    ['JOB', 'ВАКАНСИЯ'],
    ['pending', 'ожидает'],
    ['rejected', 'отклонён'],
    ['approved', 'одобрен'],
    ['hired', 'нанят'],
    ['Blacklist is empty', 'Чёрный список пуст'],
    ['Select a candidate from the list to review', 'Выберите кандидата из списка для проверки']
  ];

  function translateDir(root){
    if(!root) return;
    const ruMode = isRu();
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let n;
    while(n = walk.nextNode()){
      if(n.parentElement && n.parentElement.closest('#dirTabBar')) continue;
      let t = n.nodeValue;
      if(!t || !t.trim()) continue;
      for(const [en, ru] of RU_MAP){
        const from = ruMode ? en : ru, to = ruMode ? ru : en;
        if(t.includes(from)) t = t.split(from).join(to);
      }
      if(t !== n.nodeValue) n.nodeValue = t;
    }
  }

  function applyDirectorTabs(){
    if(busy) return;
    busy = true;
    try{
      const pubEl = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,b,strong')).find(el => el.children.length === 0 && /Published Jobs|Опубликованные вакансии/i.test(el.textContent));
      if(!pubEl) return;
      let dir = pubEl.parentElement, cards = [];
      while(dir && dir !== document.body){
        cards = Array.from(dir.children).filter(el => el.tagName === 'DIV' && el.id !== 'dirTabBar' && el.textContent.trim().length > 20);
        if(cards.length >= 5 && /Candidate Applications|Заявки кандидатов/i.test(dir.textContent)) break;
        dir = dir.parentElement;
      }
      if(!dir || cards.length < 5) return;

      const groups = {
        jobs:  cards.filter(c => /Post New Job|Published Jobs|Разместить вакансию|Опубликованные вакансии/i.test(c.textContent)),
        apps:  cards.filter(c => /Job Applications|Отклики на вакансии/i.test(c.textContent)),
        emps:  cards.filter(c => /Registered Employers|Зарегистрированные работодатели/i.test(c.textContent)),
        bl:    cards.filter(c => /Blacklist|Чёрный список/i.test(c.textContent)),
        cands: cards.filter(c => /Candidate Applications|Заявки кандидатов/i.test(c.textContent))
      };

      const ru = isRu();
      const defs = [
        {id:'jobs',  lbl: ru ? '📢 Вакансии' : '📢 Jobs'},
        {id:'apps',  lbl: ru ? '📋 Отклики' : '📋 Job Applications'},
        {id:'emps',  lbl: ru ? '🏢 Работодатели' : '🏢 Employers'},
        {id:'bl',    lbl: ru ? '🚫 Чёрный список' : '🚫 Blacklist'},
        {id:'cands', lbl: ru ? '👥 Кандидаты' : '👥 Candidates'}
      ];

      let bar = document.getElementById('dirTabBar');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'dirTabBar';
        bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;padding:10px;background:#fff;border-radius:12px;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(15,23,42,.05)';
        defs.forEach(d => {
          const b = document.createElement('button');
          b.type = 'button';
          b.dataset.tab = d.id;
          b.onclick = () => { activeTab = d.id; applyDirectorTabs(); };
          bar.appendChild(b);
        });
        const firstCard = groups.jobs[0] || cards[1];
        if(firstCard && firstCard.parentElement) firstCard.parentElement.insertBefore(bar, firstCard);
      }

      Array.from(bar.children).forEach((b, idx) => {
        const d = defs[idx], act = activeTab === d.id;
        if(b.textContent !== d.lbl) b.textContent = d.lbl;
        b.style.cssText = `padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid ${act?'#1d4ed8':'#cbd5e1'};background:${act?'#1d4ed8':'#f8fafc'};color:${act?'#fff':'#334155'}`;
      });

      Object.entries(groups).forEach(([k, arr]) => {
        arr.forEach(el => { el.style.display = (k === activeTab) ? '' : 'none'; });
      });
      translateDir(dir);
    } finally { busy = false; }
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(applyDirectorTabs, 500);
    setInterval(applyDirectorTabs, 1200);
    document.addEventListener('click', e => { if(!e.target.closest('#dirTabBar')) setTimeout(applyDirectorTabs, 150); });
  });
})();
