(function(){
  function ruLabel(s){
    return String(s || "")
      .replace(/Partner Agency/g, "Партнёрское агентство")
      .replace(/New Delhi/g, "Нью-Дели")
      .replace(/Mumbai/g, "Мумбаи")
      .replace(/Gujarat/g, "Гуджарат");
  }
  window.renderAgenciesDirCard = function(dir, ru){
    let box = document.getElementById("dirAgenciesCard");
    if(!box){
      box = document.createElement("div");
      box.id = "dirAgenciesCard";
      box.dataset.dirGroup = "agencies";
      box.style.cssText = "background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;margin-top:12px;";
      dir.appendChild(box);
    }
    const langKey = ru ? "ru" : "en";
    if(box.dataset.lang === langKey) return box;
    box.dataset.lang = langKey;

    function draw(){
      const isRu = box.dataset.lang === "ru";
      const list = window.WM_AGENCIES ? window.WM_AGENCIES.getAll() : [];
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;color:#0b2545;">🏢 ${isRu ? "B2B Агентства (Статусы и статистика по странам)" : "B2B Agencies (Status & Country Stats)"}</h3>
            <div style="font-size:12px;color:#64748b;">${isRu ? "Синхронизировано со страницей /agencies — меняйте статус и разбивку по странам" : "Synced with /agencies — toggle Verified status & edit country breakdown"}</div>
          </div>
          <a href="/agencies" target="_blank" style="background:#1d4ed8;color:#fff;text-decoration:none;padding:7px 12px;border-radius:8px;font-size:12px;font-weight:700;">↗ ${isRu ? "Открыть /agencies" : "Open /agencies"}</a>
        </div>
        ${list.map((a, idx) => {
          const isVer = a.status === "verified";
          const cStr = (a.countries||[]).map(c => `${isRu ? c.nameRu : c.nameEn}: ${c.count}`).join(", ");
          const dispName = isRu ? ruLabel(a.name) : a.name;
          return `
            <div style="border:1px solid #e2e8f0;border-left:4px solid ${isVer ? "#059669" : "#d97706"};border-radius:10px;padding:12px;margin-bottom:10px;background:#f8fafc;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <strong>${dispName}</strong>
                <span style="padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;background:${isVer?"#ecfdf5":"#fffbeb"};color:${isVer?"#059669":"#d97706"};">${isVer ? (isRu?"✅ Проверено":"✅ Verified") : (isRu?"⏳ На проверке":"⏳ Under Verification")}</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:8px;">
                <div>
                  <label style="display:block;font-size:11px;color:#64748b;margin-bottom:2px;">${isRu ? "Направлено всего" : "Total Placed"}</label>
                  <input data-f="placed" data-i="${idx}" value="${a.placed}" style="width:100%;padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">
                </div>
                <div>
                  <label style="display:block;font-size:11px;color:#64748b;margin-bottom:2px;">${isRu ? "Площадь (м²)" : "Office Area (㎡)"}</label>
                  <input data-f="areaM2" data-i="${idx}" value="${a.areaM2}" style="width:100%;padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">
                </div>
                <div style="grid-column:span 2;">
                  <label style="display:block;font-size:11px;color:#64748b;margin-bottom:2px;">${isRu ? "Сколько и в какие страны" : "Workers & Countries"}</label>
                  <input data-f="countries" data-i="${idx}" value="${cStr}" style="width:100%;padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" data-act="toggle" data-i="${idx}" style="background:${isVer?"#d97706":"#059669"};color:#fff;border:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;">${isVer ? (isRu?"⏳ Вернуть на проверку":"⏳ Move to Pending") : (isRu?"✅ Поставить Проверено":"✅ Approve (Verified)")}</button>
                <button type="button" data-act="save" data-i="${idx}" style="background:#0b2545;color:#fff;border:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;">💾 ${isRu ? "Сохранить" : "Save"}</button>
              </div>
            </div>`;
        }).join("")}
      `;
      box.querySelectorAll("button[data-act]").forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          const cur = window.WM_AGENCIES.getAll();
          if(btn.dataset.act === "toggle"){
            cur[i].status = cur[i].status === "verified" ? "pending" : "verified";
          } else if(btn.dataset.act === "save"){
            cur[i].placed = box.querySelector(`input[data-f="placed"][data-i="${i}"]`).value.trim();
            cur[i].areaM2 = box.querySelector(`input[data-f="areaM2"][data-i="${i}"]`).value.trim();
            const rawC = box.querySelector(`input[data-f="countries"][data-i="${i}"]`).value.trim();
            cur[i].countries = rawC ? rawC.split(",").map(p => {
              const [k, v] = p.split(":").map(s => (s||"").trim());
              return { nameRu: k || "Страна", nameEn: k || "Country", count: parseInt(v,10) || 0 };
            }) : [];
          }
          window.WM_AGENCIES.saveAll(cur);
          draw();
        };
      });
    }
    draw();
    return box;
  };
})();
