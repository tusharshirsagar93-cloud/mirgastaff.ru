(function(){
  window.renderAgenciesDirCard = function(dir, ru){
    let box = document.getElementById("dirAgenciesCard");
    if(!box){
      box = document.createElement("div");
      box.id = "dirAgenciesCard";
      box.dataset.dirGroup = "agencies";
      box.style.cssText = "background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;margin-top:12px;";
      dir.appendChild(box);
    }
    if(box.dataset.built) return box;
    box.dataset.built = "1";
    function draw(){
      const list = window.WM_AGENCIES ? window.WM_AGENCIES.getAll() : [];
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;color:#0b2545;">🏢 ${ru ? "B2B Агентства (Статусы и статистика по странам)" : "B2B Agencies (Status & Country Stats)"}</h3>
            <div style="font-size:12px;color:#64748b;">${ru ? "Синхронизировано с /agencies — меняйте статус и разбивку по странам" : "Synced with /agencies"}</div>
          </div>
          <a href="/agencies" target="_blank" style="background:#1d4ed8;color:#fff;text-decoration:none;padding:7px 12px;border-radius:8px;font-size:12px;font-weight:700;">↗ /agencies</a>
        </div>
        ${list.map((a, idx) => {
          const isVer = a.status === "verified";
          const cStr = (a.countries||[]).map(c => `${c.nameRu}: ${c.count}`).join(", ");
          return `
            <div style="border:1px solid #e2e8f0;border-left:4px solid ${isVer ? "#059669" : "#d97706"};border-radius:10px;padding:12px;margin-bottom:10px;background:#f8fafc;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <strong>${a.name}</strong>
                <span style="padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;background:${isVer?"#ecfdf5":"#fffbeb"};color:${isVer?"#059669":"#d97706"};">${isVer?"✅ Проверено":"⏳ На проверке"}</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-bottom:8px;">
                <input data-f="placed" data-i="${idx}" value="${a.placed}" placeholder="Направлено всего" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">
                <input data-f="areaM2" data-i="${idx}" value="${a.areaM2}" placeholder="Площадь м²" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;">
                <input data-f="countries" data-i="${idx}" value="${cStr}" placeholder="Россия: 450, Катар: 380" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;grid-column:span 2;">
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" data-act="toggle" data-i="${idx}" style="background:${isVer?"#d97706":"#059669"};color:#fff;border:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;">${isVer?"⏳ Вернуть на проверку":"✅ Поставить Проверено"}</button>
                <button type="button" data-act="save" data-i="${idx}" style="background:#0b2545;color:#fff;border:none;padding:6px 11px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;">💾 Сохранить</button>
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
