/* MigraStaff Director Panel — Payments & Country Revenue Tab (Side-by-Side RUB/USDT + User Local Currency) */
(function () {
  if (window.__MS_PAYMENTS_PANEL_INIT__) return;
  window.__MS_PAYMENTS_PANEL_INIT__ = true;

  function isRu() {
    try {
      if (typeof curLang !== 'undefined') return curLang === 'ru';
    } catch (e) {}
    try {
      const l = localStorage.getItem('migrastaff_lang') || localStorage.getItem('ms_lang') || localStorage.getItem('lang');
      if (l === 'ru') return true;
      if (l === 'en') return false;
    } catch (e) {}
    return /[А-Яа-яЁё]{3,}/.test((document.querySelector('h1') || document.body).textContent);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectCss() {
    if (document.getElementById('msDirPayCss')) return;
    const st = document.createElement('style');
    st.id = 'msDirPayCss';
    st.textContent = `
      #msDirPayTabBtn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid #e2e8f0;background:#fff;color:#334155;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;line-height:1.2;transition:all .15s ease;white-space:nowrap}
      #msDirPayTabBtn:hover{border-color:#1a73e8;color:#1a73e8;background:#f8fafc}
      #msDirPayTabBtn.ms-pay-active{background:#1a73e8 !important;color:#fff !important;border-color:#1a73e8 !important;box-shadow:0 4px 12px rgba(26,115,232,.25)}
      #msDirPaymentsPanel .msp-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px}
      #msDirPaymentsPanel .msp-head h3{margin:0;font-size:17px;font-weight:800;color:#0f172a}
      #msDirPaymentsPanel .msp-sub{font-size:12.5px;color:#64748b;margin:3px 0 0}
      #msDirPaymentsPanel .msp-ref-btn{display:inline-flex;align-items:center;gap:5px;padding:7px 12px;font-size:12px;font-weight:700;color:#0f172a !important;background:#f8fafc !important;border:1px solid #cbd5e1;border-radius:8px;cursor:pointer;font-family:inherit}
      #msDirPaymentsPanel .msp-ref-btn:hover{background:#e2e8f0 !important;border-color:#94a3b8}
      #msDirPaymentsPanel .msp-qlink{display:inline-flex;align-items:center;gap:5px;padding:7px 12px;font-size:12px;font-weight:700;color:#1e40af !important;background:#eff6ff !important;border:1px solid #bfdbfe;border-radius:8px;text-decoration:none}
      #msDirPaymentsPanel .msp-qlink:hover{background:#dbeafe !important}
      #msDirPaymentsPanel .msp-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:16px}
      #msDirPaymentsPanel .msp-kpi{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px}
      #msDirPaymentsPanel .msp-kpi .k{font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:4px}
      #msDirPaymentsPanel .msp-kpi .v{font-size:18px;font-weight:800;color:#0f172a}
      #msDirPaymentsPanel .msp-kpi .s{font-size:11.5px;color:#475569;margin-top:2px}
      #msDirPaymentsPanel .msp-side-ru{display:inline-block;background:#eff6ff;color:#1e40af;border:1px solid #bfdbfe;border-radius:8px;padding:3px 8px;font-weight:800;font-size:12.5px;white-space:nowrap}
      #msDirPaymentsPanel .msp-side-loc{display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;border-radius:8px;padding:3px 8px;font-weight:800;font-size:12.5px;white-space:nowrap}
      #msDirPaymentsPanel .msp-badge{display:inline-block;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;white-space:nowrap}
      #msDirPaymentsPanel .msp-badge-ok{background:#dcfce7;color:#15803d}
      #msDirPaymentsPanel .msp-badge-pend{background:#fef3c7;color:#b45309}
      #msDirPaymentsPanel .msp-act-btn{background:#fff;border:1px solid #cbd5e1;border-radius:7px;padding:4px 9px;font-size:11.5px;font-weight:700;color:#1a73e8;cursor:pointer;white-space:nowrap}
      #msDirPaymentsPanel .msp-act-btn:hover{background:#eff6ff;border-color:#1a73e8}
      #msDirPaymentsPanel .msp-sec-title{font-size:14.5px;font-weight:800;color:#0f172a;margin:18px 0 8px}
      #msDirPaymentsPanel .msp-cfg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:10px 0 12px}
      #msDirPaymentsPanel .msp-cfg-grid label{display:block;font-size:11.5px;font-weight:700;color:#475569;margin-bottom:4px}
      #msDirPaymentsPanel .msp-cfg-grid input{width:100%;height:38px;border:1px solid #cbd5e1;border-radius:9px;padding:0 10px;font-size:13px;box-sizing:border-box}
      #msDirPaymentsPanel .msp-filter-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
      #msDirPaymentsPanel .msp-filter-row select{height:34px;border:1px solid #cbd5e1;border-radius:8px;padding:0 10px;font-size:12.5px;background:#fff;color:#0f172a}
    `;
    document.head.appendChild(st);
  }

  let cachedOrders = [];
  let statusFilter = 'all';

  function readLocalOrders() {
    try {
      const arr = JSON.parse(localStorage.getItem('ms_quota_orders_v1') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function readPayConfig() {
    try {
      const cfg = JSON.parse(localStorage.getItem('ms_quota_promo_v1') || '{}') || {};
      return cfg.payConfig || {};
    } catch (e) {
      return {};
    }
  }

  function renderPaymentsUI() {
    const panel = document.getElementById('msDirPaymentsPanel');
    if (!panel) return;
    const ru = isRu();
    const arr = cachedOrders.length ? cachedOrders : readLocalOrders();
    const pc = readPayConfig();

    const tabBtn = document.getElementById('msDirPayTabBtn');
    if (tabBtn) {
      tabBtn.innerHTML = ru ? '💳 Оплаты' : '💳 Payments';
    }

    let totRub = 0, totUsdt = 0, cntRub = 0, cntUsdt = 0, cntPending = 0;
    const byCountry = {};
    arr.forEach(function (o) {
      const cKey = (o.countryFlag ? o.countryFlag + ' ' : '') + (o.country || 'Unknown');
      if (!byCountry[cKey]) {
        byCountry[cKey] = { orders: 0, rub: 0, usdt: 0, pending: 0, localCur: o.localCurrency || '', localSum: 0 };
      }
      byCountry[cKey].orders += 1;
      const isUnlocked = o.status === 'Unlocked';
      const isRub = o.channel === 'rub_yookassa';
      const rAmt = Number(o.amountRub || 2500);
      const uAmt = Number(o.amountUsdt || 25);
      const lAmt = Number(o.localAmount || 0);
      if (isUnlocked) {
        if (isRub) {
          totRub += rAmt;
          cntRub += 1;
          byCountry[cKey].rub += rAmt;
        } else {
          totUsdt += uAmt;
          cntUsdt += 1;
          byCountry[cKey].usdt += uAmt;
        }
        if (lAmt > 0) byCountry[cKey].localSum += lAmt;
      } else {
        cntPending += 1;
        byCountry[cKey].pending += 1;
      }
    });

    const filtered = arr.filter(function (o) {
      if (statusFilter === 'unlocked') return o.status === 'Unlocked';
      if (statusFilter === 'pending') return o.status !== 'Unlocked';
      return true;
    });

    const chMap = {
      usdt_trc20: 'USDT (TRC-20)',
      usdt_ton: 'USDT (TON)',
      rub_yookassa: ru ? '₽ ЮKassa / СБП' : '₽ YooKassa / SBP'
    };

    const rowsHtml = !filtered.length
      ? `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:20px">${ru ? 'Заявок на оплату пока нет. Они появятся здесь автоматически после отправки оплаты с workmigrapro.com/quotas.' : 'No payment orders yet. Orders appear here automatically when a worker submits payment on workmigrapro.com/quotas.'}</td></tr>`
      : filtered.map(function (o) {
          const isUnlocked = o.status === 'Unlocked';
          const isRub = o.channel === 'rub_yookassa';
          const rAmt = Number(o.amountRub || 2500);
          const uAmt = Number(o.amountUsdt || 25);
          const compSide = isRub
            ? `${rAmt.toLocaleString('ru-RU')} ₽`
            : `${uAmt} USDT (${rAmt.toLocaleString('ru-RU')} ₽)`;
          const userSide = o.localFormatted
            ? `≈ ${o.localFormatted}`
            : (isRub ? `${rAmt.toLocaleString('ru-RU')} ₽` : `${uAmt} USDT`);
          const chLbl = chMap[o.channel] || o.channel || 'Standard';
          const contactLine = o.contact ? `<div style="font-size:11.5px;color:#475569;margin-top:2px">${esc(o.contact)}</div>` : '';
          const refLine = (o.txRef && o.txRef !== '—') ? `<div style="font-family:monospace;font-size:11px;color:#334155;margin-top:2px">Ref: ${esc(o.txRef)}</div>` : '';
          const statusBadge = isUnlocked
            ? `<span class="msp-badge msp-badge-ok">${ru ? '✓ Оплачен / Открыт' : '✓ Unlocked'}</span>`
            : `<span class="msp-badge msp-badge-pend">${ru ? '⏳ На проверке' : '⏳ Pending'}</span>`;
          const btnLbl = isUnlocked
            ? (ru ? 'В ожидание' : 'Set Pending')
            : (ru ? '✓ Подтвердить' : '✓ Approve');
          return `<tr>
            <td style="white-space:nowrap;font-size:12px">${esc(o.ts || '—')}</td>
            <td><b>${esc((o.countryFlag ? o.countryFlag + ' ' : '') + (o.country || '—'))}</b>${contactLine}</td>
            <td><b>${esc(o.spec || '—')}</b><div style="font-size:11px;color:#64748b">${esc(chLbl)}</div>${refLine}</td>
            <td><span class="msp-side-ru">${esc(compSide)}</span></td>
            <td><span class="msp-side-loc">${esc(userSide)}</span></td>
            <td>${statusBadge}</td>
            <td><button type="button" class="msp-act-btn" data-ord-id="${esc(o.id)}" data-next-st="${isUnlocked ? 'Pending Verification' : 'Unlocked'}" onclick="window.msDirTogglePayOrder(this)">${btnLbl}</button></td>
          </tr>`;
        }).join('');

    const cKeys = Object.keys(byCountry).sort(function (a, b) { return byCountry[b].orders - byCountry[a].orders; });
    const countryRowsHtml = !cKeys.length
      ? `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:14px">${ru ? 'Данных по странам пока нет.' : 'No country revenue data yet.'}</td></tr>`
      : cKeys.map(function (k) {
          const d = byCountry[k];
          const locStr = d.localSum > 0 && d.localCur ? `${Math.round(d.localSum).toLocaleString('en-US')} ${d.localCur}` : '—';
          return `<tr>
            <td><b>${esc(k)}</b></td>
            <td>${d.orders}</td>
            <td><b>${d.rub.toLocaleString('ru-RU')} ₽</b></td>
            <td><b>${d.usdt.toLocaleString('en-US')} USDT</b></td>
            <td><span style="color:#047857;font-weight:700">${esc(locStr)}</span></td>
            <td>${d.pending}</td>
          </tr>`;
        }).join('');

    panel.innerHTML = `
      <div class="msp-head">
        <div>
          <h3>${ru ? '💳 Поступления и оплаты (Рубли / USDT ⇄ Валюта работника)' : '💳 Incoming Payments (RUB / USDT ⇄ User Currency)'}</h3>
          <div class="msp-sub">${ru ? 'Слева — сумма в рублях / USDT, справа — сколько работник оплатил в своей национальной валюте.' : 'One side shows Ruble / USDT received; the other side shows what the worker paid in their own local currency.'}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" id="mspRefreshBtn" class="msp-ref-btn" onclick="window.msDirRefreshPayments(true)">🔄 ${ru ? 'Обновить' : 'Refresh Live'}</button>
          <a href="quotas.html#director" class="msp-qlink">${ru ? 'Менеджер квот →' : 'Quotas Manager →'}</a>
        </div>
      </div>

      <div class="msp-kpis">
        <div class="msp-kpi">
          <div class="k">${ru ? 'Подтверждено (₽ РФ)' : 'Confirmed RUB (Russia)'}</div>
          <div class="v">${totRub.toLocaleString('ru-RU')} ₽</div>
          <div class="s">${cntRub} ${ru ? 'оплат' : 'order(s)'}</div>
        </div>
        <div class="msp-kpi">
          <div class="k">${ru ? 'Подтверждено (USDT)' : 'Confirmed USDT (Intl)'}</div>
          <div class="v">${totUsdt.toLocaleString('en-US')} USDT</div>
          <div class="s">${cntUsdt} ${ru ? 'оплат' : 'order(s)'}</div>
        </div>
        <div class="msp-kpi">
          <div class="k">${ru ? 'Ожидают проверки' : 'Pending Verification'}</div>
          <div class="v">${cntPending}</div>
          <div class="s">${ru ? 'Нужно подтверждение директора' : 'Awaiting Director approval'}</div>
        </div>
        <div class="msp-kpi">
          <div class="k">${ru ? 'Активных стран' : 'Active Countries'}</div>
          <div class="v">${cKeys.length}</div>
          <div class="s">${ru ? 'из 106 стран ОКСМ' : 'out of 106 OKSM countries'}</div>
        </div>
      </div>

      <div class="msp-filter-row">
        <span style="font-size:12.5px;font-weight:700;color:#475569">${ru ? 'Фильтр:' : 'Filter:'}</span>
        <select onchange="window.msDirSetPayFilter(this.value)">
          <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>${ru ? 'Все оплаты (' + arr.length + ')' : 'All Payments (' + arr.length + ')'}</option>
          <option value="pending" ${statusFilter === 'pending' ? 'selected' : ''}>${ru ? 'На проверке (' + cntPending + ')' : 'Pending (' + cntPending + ')'}</option>
          <option value="unlocked" ${statusFilter === 'unlocked' ? 'selected' : ''}>${ru ? 'Подтверждённые (' + (cntRub + cntUsdt) + ')' : 'Confirmed (' + (cntRub + cntUsdt) + ')'}</option>
        </select>
      </div>

      <div class="dir-table-wrap">
        <table class="dir-table">
          <thead>
            <tr>
              <th>${ru ? 'Дата и время' : 'Date & Time'}</th>
              <th>${ru ? 'Страна и контакт' : 'Country & Contact'}</th>
              <th>${ru ? 'Специальность / Канал' : 'Specialty / Channel'}</th>
              <th>${ru ? 'В рублях / USDT' : 'Ruble / USDT'}</th>
              <th>${ru ? 'В валюте работника' : 'User Currency'}</th>
              <th>${ru ? 'Статус' : 'Status'}</th>
              <th>${ru ? 'Действие' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="msp-sec-title">📊 ${ru ? 'Расчёт поступлений по странам' : 'Country-wise Revenue Breakdown'}</div>
      <div class="dir-table-wrap">
        <table class="dir-table">
          <thead>
            <tr>
              <th>${ru ? 'Страна' : 'Country'}</th>
              <th>${ru ? 'Заказов' : 'Orders'}</th>
              <th>${ru ? 'Подтв. RUB (₽)' : 'Confirmed RUB (₽)'}</th>
              <th>${ru ? 'Подтв. USDT' : 'Confirmed USDT'}</th>
              <th>${ru ? 'В валюте страны' : 'Local Currency Total'}</th>
              <th>${ru ? 'В ожидании' : 'Pending'}</th>
            </tr>
          </thead>
          <tbody>${countryRowsHtml}</tbody>
        </table>
      </div>

      <div class="msp-sec-title">⚙️ ${ru ? 'Официальные кошельки и платёжные реквизиты (RUB + USDT)' : 'Official Wallets & Payment Channels (RUB + USDT)'}</div>
      <p style="font-size:12px;color:#64748b;margin:0 0 8px">${ru ? 'Синхронизируется с quotas.html. Вставьте официальный кошелёк USDT или ссылку ЮKassa и нажмите «Сохранить».' : 'Live-synced with quotas.html. Paste official company USDT wallet or YooKassa/SBP link when ready and click Save.'}</p>
      <div class="msp-cfg-grid">
        <div><label>USDT (TRC-20) Official Wallet</label><input id="mspCfgTrc20" type="text" value="${esc(pc.usdtTrc20 || '')}" placeholder="T..." /></div>
        <div><label>USDT (TON) Official Wallet</label><input id="mspCfgTon" type="text" value="${esc(pc.usdtTon || '')}" placeholder="UQ... / EQ..." /></div>
        <div><label>YooKassa / SBP Payment URL (Russia)</label><input id="mspCfgYoo" type="url" value="${esc(pc.yookassaUrl || '')}" placeholder="https://yookassa.ru/..." /></div>
        <div><label>SBP / Bank Note (Russia, optional)</label><input id="mspCfgSbp" type="text" value="${esc(pc.sbpNote || '')}" placeholder="${ru ? 'Инструкция СБП / Мир' : 'SBP / Mir instructions'}" /></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-p" style="padding:9px 18px;font-size:13px;border-radius:9px" onclick="window.msDirSavePaySettings()">${ru ? 'Сохранить платёжные реквизиты' : 'Save Payment Settings'}</button>
        <span id="mspCfgMsg" style="font-size:12.5px;font-weight:700;color:#16a34a"></span>
      </div>
    `;
  }

  window.msDirSetPayFilter = function (val) {
    statusFilter = val || 'all';
    renderPaymentsUI();
  };

  window.msDirRefreshPayments = async function (force) {
    const btn = document.getElementById('mspRefreshBtn');
    if (btn) btn.textContent = isRu() ? '⏳ Загрузка...' : '⏳ Syncing...';
    try {
      if (window.MS_AUTH && window.MS_AUTH.loadQuotaOrders) {
        const list = await window.MS_AUTH.loadQuotaOrders(!!force);
        if (Array.isArray(list)) cachedOrders = list;
      } else {
        cachedOrders = readLocalOrders();
      }
      if (window.MS_AUTH && window.MS_AUTH.loadQuotaPromo) {
        await window.MS_AUTH.loadQuotaPromo(!!force);
      }
    } catch (e) {}
    renderPaymentsUI();
  };

  window.msDirTogglePayOrder = async function (btn) {
    const id = btn.getAttribute('data-ord-id');
    const nextSt = btn.getAttribute('data-next-st') || 'Unlocked';
    if (!id) return;
    btn.disabled = true;
    try {
      const arr = cachedOrders.length ? cachedOrders : readLocalOrders();
      const target = arr.find(function (x) { return String(x.id) === String(id); });
      if (target) target.status = nextSt;
      cachedOrders = arr;
      try { localStorage.setItem('ms_quota_orders_v1', JSON.stringify(arr)); } catch (e) {}
      if (window.MS_AUTH && window.MS_AUTH.updateQuotaOrderStatus) {
        await window.MS_AUTH.updateQuotaOrderStatus(id, nextSt);
      }
    } catch (e) {}
    renderPaymentsUI();
  };

  window.msDirSavePaySettings = async function () {
    const msg = document.getElementById('mspCfgMsg');
    if (msg) msg.textContent = isRu() ? 'Сохранение...' : 'Saving...';
    let existing = {};
    try { existing = JSON.parse(localStorage.getItem('ms_quota_promo_v1') || '{}') || {}; } catch (e) {}
    const payConfig = {
      usdtTrc20: ((document.getElementById('mspCfgTrc20') || {}).value || '').trim(),
      usdtTon: ((document.getElementById('mspCfgTon') || {}).value || '').trim(),
      yookassaUrl: ((document.getElementById('mspCfgYoo') || {}).value || '').trim(),
      sbpNote: ((document.getElementById('mspCfgSbp') || {}).value || '').trim()
    };
    const cfg = Object.assign({ enabled: false, baseRub: 2500, baseUsdt: 25, promoRub: 1900, promoUsdt: 19, endsAt: 0 }, existing, { payConfig: payConfig });
    try { localStorage.setItem('ms_quota_promo_v1', JSON.stringify(cfg)); } catch (e) {}
    let ok = false;
    if (window.MS_AUTH && window.MS_AUTH.saveQuotaPromo) {
      const res = await window.MS_AUTH.saveQuotaPromo(cfg);
      ok = !!(res && res.ok);
    }
    if (msg) {
      msg.textContent = ok
        ? (isRu() ? '✓ Сохранено и синхронизировано по всему сайту!' : '✓ Saved & live-synced across the site!')
        : (isRu() ? '✓ Сохранено локально (проверьте вход директора)' : '✓ Saved locally (check Director login)');
      setTimeout(function () { msg.textContent = ''; }, 5000);
    }
  };

  function findAgenciesTabBtn() {
    const buttons = Array.from(document.querySelectorAll('#dirDash button, #directorView button, [id*="dir"] button'));
    return buttons.find(function (b) {
      if (b.id === 'msDirPayTabBtn') return false;
      const t = (b.textContent || '').trim().toLowerCase();
      return t === 'agencies' || t.indexOf('agencies') !== -1 || t.indexOf('агентства') !== -1;
    }) || null;
  }

  function getDirDashRoot(el) {
    return document.getElementById('dirDash') || (el && el.closest('#directorView')) || (el && el.parentElement && el.parentElement.parentElement);
  }

  function findDirectChild(root, descendant) {
    let cur = descendant;
    while (cur && cur.parentElement && cur.parentElement !== root) {
      cur = cur.parentElement;
    }
    return (cur && cur.parentElement === root) ? cur : descendant;
  }

  function mountPaymentsTab() {
    if (document.getElementById('msDirPayTabBtn')) return true;
    const agBtn = findAgenciesTabBtn();
    if (!agBtn || !agBtn.parentElement) return false;

    injectCss();
    const tabBar = agBtn.parentElement;
    const dirRoot = getDirDashRoot(tabBar);
    const tabBarTopNode = dirRoot ? findDirectChild(dirRoot, tabBar) : tabBar;

    // Create Payments button styled identically to Agencies pill
    const payBtn = document.createElement('button');
    payBtn.type = 'button';
    payBtn.id = 'msDirPayTabBtn';
    const agCls = (agBtn.className || '').replace(/\b(active|on|is-active|dt-active|dir-tab-active)\b/g, '').trim();
    if (agCls) payBtn.className = agCls;
    payBtn.innerHTML = isRu() ? '💳 Оплаты' : '💳 Payments';
    agBtn.insertAdjacentElement('afterend', payBtn);

    let panel = document.getElementById('msDirPaymentsPanel');
    if (!panel && dirRoot) {
      panel = document.createElement('div');
      panel.id = 'msDirPaymentsPanel';
      panel.className = 'dir-card';
      panel.style.display = 'none';
      if (tabBarTopNode && tabBarTopNode.parentElement === dirRoot) {
        tabBarTopNode.insertAdjacentElement('afterend', panel);
      } else {
        dirRoot.appendChild(panel);
      }
    }

    function hideOtherTabPanels() {
      if (!dirRoot || !tabBarTopNode) return;
      let sib = tabBarTopNode.nextElementSibling;
      while (sib) {
        if (sib.id !== 'msDirPaymentsPanel') {
          sib.dataset.mspHidden = '1';
          sib.style.setProperty('display', 'none', 'important');
        }
        sib = sib.nextElementSibling;
      }
    }

    function restoreOtherTabPanels() {
      if (!dirRoot || !tabBarTopNode) return;
      let sib = tabBarTopNode.nextElementSibling;
      while (sib) {
        if (sib.id !== 'msDirPaymentsPanel' && sib.dataset.mspHidden === '1') {
          sib.style.removeProperty('display');
          delete sib.dataset.mspHidden;
        }
        sib = sib.nextElementSibling;
      }
    }

    payBtn.addEventListener('click', function () {
      Array.from(tabBar.querySelectorAll('button')).forEach(function (b) {
        if (b.id !== 'msDirPayTabBtn') {
          b.classList.remove('active', 'on', 'is-active', 'dt-active', 'dir-tab-active');
          b.setAttribute('aria-selected', 'false');
          b.style.background = '';
          b.style.color = '';
          b.style.borderColor = '';
        }
      });
      payBtn.classList.add('ms-pay-active');
      payBtn.setAttribute('aria-selected', 'true');

      hideOtherTabPanels();
      if (panel) {
        panel.style.setProperty('display', 'block', 'important');
        renderPaymentsUI();
        window.msDirRefreshPayments(false);
      }
    });

    // Capture phase: when ANY other tab is clicked, hide Payments and clear our override before native tab handler runs
    tabBar.addEventListener('click', function (ev) {
      const clickedBtn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (clickedBtn && clickedBtn.id !== 'msDirPayTabBtn') {
        payBtn.classList.remove('ms-pay-active', 'active', 'on');
        payBtn.setAttribute('aria-selected', 'false');
        if (panel) panel.style.setProperty('display', 'none', 'important');
        restoreOtherTabPanels();
      }
    }, true);

    return true;
  }

  let tries = 0;
  const iv = setInterval(function () {
    tries += 1;
    if (mountPaymentsTab() || tries > 60) {
      clearInterval(iv);
    }
  }, 250);

  const obs = new MutationObserver(function () {
    if (document.getElementById('msDirPayTabBtn')) return;
    mountPaymentsTab();
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });

  let lastRu = isRu();
  setInterval(function () {
    const nowRu = isRu();
    if (nowRu !== lastRu) {
      lastRu = nowRu;
      const p = document.getElementById('msDirPaymentsPanel');
      if (p && p.style.display !== 'none') renderPaymentsUI();
      const b = document.getElementById('msDirPayTabBtn');
      if (b) b.innerHTML = nowRu ? '💳 Оплаты' : '💳 Payments';
    }
  }, 800);
})();
