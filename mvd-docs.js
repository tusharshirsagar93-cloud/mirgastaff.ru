(function(){
  window.renderMvdDocsCard = function(dir, ru){
    let box = document.getElementById("dirMvdCard");
    if(!box){
      box = document.createElement("div");
      box.id = "dirMvdCard";
      box.dataset.dirGroup = "mvd";
      box.style.cssText = "background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;margin-top:12px;";
      dir.appendChild(box);
    }
    const langKey = ru ? "ru" : "en";
    if(box.dataset.lang === langKey) return box;
    box.dataset.lang = langKey;
    const prevOut = box.querySelector("#mvdOut") ? box.querySelector("#mvdOut").value : "";
    box.innerHTML = `
      <h3 style="margin:0 0 6px;color:#0b2545;">📄 ${ru ? "Документы РФ и бланки МВД" : "MVD & Official Document Generators"}</h3>
      <p style="margin:0 0 12px;font-size:12px;color:#64748b;">${ru ? "Доверенность, Гарантийное письмо, Заявка + предварительные шаблоны Квоты / РНИПР / РНР." : "PoA, Guarantee Letter, Demand Letter + ready templates for Quotas / RNIPR / Work Permit."}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-bottom:10px;">
        <select id="mvdType" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">
          <option value="poa">${ru ? "Доверенность" : "Power of Attorney"}</option>
          <option value="guar">${ru ? "Гарантийное письмо" : "Letter of Guarantee"}</option>
          <option value="dem">${ru ? "Заявка на подбор" : "Demand Letter"}</option>
          <option value="quota">${ru ? "Квоты (Шаблон РФ)" : "Quotas (RF Template)"}</option>
          <option value="rnipr">${ru ? "РНИПР (Привлечение ИРС)" : "RNIPR (Foreign Hire Permit)"}</option>
          <option value="rnr">${ru ? "РНР (Разрешение на работу)" : "RNR (Work Permit)"}</option>
        </select>
        <input id="mvdEmp" placeholder="${ru ? "Работодатель (напр. ООО Строй)" : "Employer (e.g. OOO Stroy)"}" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">
        <input id="mvdCand" placeholder="${ru ? "ФИО или кол-во (напр. 20 чел.)" : "Candidate / Count (e.g. 20)"}" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">
        <input id="mvdRole" placeholder="${ru ? "Профессия (напр. Сварщик)" : "Profession (e.g. Welder)"}" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <button type="button" id="mvdGenBtn" style="background:#0b2545;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">⚙ ${ru ? "Сформировать" : "Generate"}</button>
        <button type="button" id="mvdPrintBtn" style="background:#059669;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;">🖨 ${ru ? "Печать / PDF" : "Print / PDF"}</button>
      </div>
      <textarea id="mvdOut" rows="9" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-family:monospace;font-size:12px;" placeholder="${ru ? "Нажмите «Сформировать»..." : "Click Generate..."}"></textarea>
    `;
    if(prevOut) box.querySelector("#mvdOut").value = prevOut;
    box.querySelector("#mvdGenBtn").onclick = () => {
      const t = box.querySelector("#mvdType").value;
      const emp = box.querySelector("#mvdEmp").value.trim() || "ООО «ПАРТНЁР»";
      const cand = box.querySelector("#mvdCand").value.trim() || "Иванов И. / 10 чел.";
      const role = box.querySelector("#mvdRole").value.trim() || "Сварщик / Welder";
      const dt = new Date().toLocaleDateString("ru-RU");
      const map = {
        poa: `ДОВЕРЕННОСТЬ / POWER OF ATTORNEY\nДата: ${dt} | г. Москва, ул. Перерва, д. 16, пом. 16П\nООО «МИГРАСТАФФ» в лице директора А. Гарипова доверяет представление интересов по подбору персонала (${role}) для ${emp}.\nКандидат/группа: ${cand}.`,
        guar: `ГАРАНТИЙНОЕ ПИСЬМО / LETTER OF GUARANTEE\nДата: ${dt}\nРаботодатель: ${emp} совместно с ООО «МИГРАСТАФФ» гарантирует трудоустройство, жильё, ДМС и своевременную оплату труда для: ${cand} (${role}).`,
        dem: `ЗАЯВКА НА ПОДБОР ПЕРСОНАЛА / DEMAND LETTER\nДата: ${dt}\nЗаказчик: ${emp}\nТребуется: ${cand} по специальности «${role}».\nОформление через ООО «МИГРАСТАФФ» (workmigrapro.com).`,
        quota: `[ПРЕДВАРИТЕЛЬНЫЙ ШАБЛОН МВД — КВОТЫ РФ]\nДата: ${dt} | Организация: ${emp}\nЗапрашиваемая профессия: ${role} | Количество: ${cand}\nУполномоченный представитель: ООО «МИГРАСТАФФ» (Москва, ул. Перерва, д. 16, пом. 16П).`,
        rnipr: `[ПРЕДВАРИТЕЛЬНЫЙ ШАБЛОН МВД — РНИПР]\nЗаявление о выдаче разрешения на привлечение и использование иностранных работников.\nРаботодатель: ${emp} | Должность: ${role} | Кол-во: ${cand} | Дата: ${dt}.`,
        rnr: `[ПРЕДВАРИТЕЛЬНЫЙ ШАБЛОН МВД — РАЗРЕШЕНИЕ НА РАБОТУ (РНР)]\nЗаявление на оформление РНР для иностранного гражданина.\nРаботодатель: ${emp} | Сотрудник: ${cand} | Профессия: ${role} | Дата: ${dt}.`
      };
      box.querySelector("#mvdOut").value = map[t] || "";
    };
    box.querySelector("#mvdPrintBtn").onclick = () => {
      const txt = box.querySelector("#mvdOut").value;
      if(!txt) return;
      const w = window.open("", "_blank");
      if(w){ w.document.write(`<pre style="font-family:Arial,sans-serif;white-space:pre-wrap;padding:24px;line-height:1.5;">${txt.replace(/</g,"&lt;")}</pre>`); w.document.close(); w.print(); }
    };
    return box;
  };
})();
