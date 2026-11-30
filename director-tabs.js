(function(){
  const isRu = () => /[А-Яа-яЁё]{3,}/.test((document.querySelector('h1, h2') || document.body).textContent);
  let activeTab = 'jobs';

  const RU_MAP = [
    ['+ Post New Job Vacancy', '+ Разместить вакансию'],
    ['Published Jobs', 'Опубликованные вакансии'],
    ['Job Applications (Live)', 'Отклики на вакансии (Живая лента)'],
    ['Registered Employers', 'Зарегистрированные работодатели'],
    ['Candidate Applications', 'Заявки кандидатов'],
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
    ['TITLE', 'ВАКАНСИЯ'],
    ['CITY', 'ГОРОД'],
    ['JOB', 'ВАКАНСИЯ'],
    ['pending', 'ожидает'],
    ['rejected', 'отклонён'],
    ['approved', 'одобрен'],
    ['hired', 'нанят']
  ];

  function translateDir(root){
    if(!root || !isRu()) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let n;
    while(n = walk.nextNode()){
      let t = n.nodeValue;
      if(!t || !t.trim()) continue;
      for(const [en, ru] of RU_MAP){
        if(t.includes(en)) t = t.split(en).join(ru);
      }
      if(t !== n.nodeValue) n.nodeValue = t;
    }
  }

  function setupDirectorTabs(){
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

    let bar = document.getElementById('dirTabBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'dirTabBar';
      bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;padding:10px;background:#fff;border-radius:12px;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(15,23,42,.05)';
      const firstCard = groups.jobs[0] || cards[1];
      if(firstCard && firstCard.parentElement) firstCard.parentElement.insertBefore(bar, firstCard);
    }

    const ru = isRu();
    const defs = [
      {id:'jobs',  lbl: ru ? '📢 Вакансии' : '📢 Jobs'},
      {id:'apps',  lbl: ru ? '📋 Отклики' : '📋 Job Applications'},
      {id:'emps',  lbl: ru ? '🏢 Работодатели' : '🏢 Employers'},
      {id:'bl',    lbl: ru ? '🚫 Чёрный список' : '🚫 Blacklist'},
      {id:'cands', lbl: ru ? '👥 Кандидаты' : '👥 Candidates'}
    ];

    bar.innerHTML = '';
    defs.forEach(d => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = d.lbl;
      const act = activeTab === d.id;
      b.style.cssText = `padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid ${act?'#1d4ed8':'#cbd5e1'};background:${act?'#1d4ed8':'#f8fafc'};color:${act?'#fff':'#334155'}`;
      b.onclick = () => { activeTab = d.id; setupDirectorTabs(); };
      bar.appendChild(b);
    });

    Object.entries(groups).forEach(([k, arr]) => {
      arr.forEach(el => { el.style.display = (k === activeTab) ? '' : 'none'; });
    });
    translateDir(dir);
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(setupDirectorTabs, 400);
    document.addEventListener('click', () => setTimeout(setupDirectorTabs, 120));
    new MutationObserver(() => setTimeout(setupDirectorTabs, 120)).observe(document.body, {childList:true, subtree:true});
  });
})();
