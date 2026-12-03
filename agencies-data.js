(function(){
  const KEY = "wm_agencies_v1";
  const DEFAULTS = [
    {
      id: 1,
      code: "IND-01",
      name: "Partner Agency #IND-01 (New Delhi)",
      location: "New Delhi, India",
      regDate: "2014-05-12",
      status: "verified",
      license: "MEA Verified (#B-0664/MUM/.../2014)",
      areaM2: "340",
      langs: "English, Hindi, Russian",
      yearsExp: "10",
      tradesRu: "Сварщики, Строительство, Электрики, Механики, Водители",
      tradesEn: "Welders, Construction, Electricians, Mechanics, Drivers",
      tradeTags: ["Welders", "Construction"],
      placed: "1240",
      passRate: "94%",
      activeOrders: "18",
      countries: [
        { nameRu: "Россия", nameEn: "Russia", count: 450 },
        { nameRu: "Катар", nameEn: "Qatar", count: 380 },
        { nameRu: "Саудовская Аравия", nameEn: "Saudi Arabia", count: 290 },
        { nameRu: "Малайзия", nameEn: "Malaysia", count: 120 }
      ],
      officeProofRu: "Фото офиса (12) · Видео учебного центра (3) — проверено МИГРАСТАФФ",
      officeProofEn: "Office Photos (12) · Trade-Test Center Videos (3) — Verified"
    },
    {
      id: 2,
      code: "IND-02",
      name: "Partner Agency #IND-02 (Mumbai)",
      location: "Mumbai, India",
      regDate: "2019-05-08",
      status: "verified",
      license: "MEA Verified (#B-1182/MUM/.../2019)",
      areaM2: "210",
      langs: "English, Hindi",
      yearsExp: "7",
      tradesRu: "Сварщики TIG/MIG, Арматурщики, Бетонщики",
      tradesEn: "TIG/MIG Welders, Steel Fixers, Masons",
      tradeTags: ["Welders", "Construction"],
      placed: "680",
      passRate: "91%",
      activeOrders: "9",
      countries: [
        { nameRu: "Россия", nameEn: "Russia", count: 190 },
        { nameRu: "ОАЭ", nameEn: "UAE", count: 260 },
        { nameRu: "Катар", nameEn: "Qatar", count: 230 }
      ],
      officeProofRu: "Фото офиса (8) · Видео сварочного цеха (2) — проверено МИГРАСТАФФ",
      officeProofEn: "Office Photos (8) · Welding Lab Videos (2) — Verified"
    },
    {
      id: 3,
      code: "IND-03",
      name: "Partner Agency #IND-03 (Gujarat)",
      location: "Gujarat, India",
      regDate: "2026-12-02",
      status: "pending",
      license: "На проверке МИГРАСТАФФ",
      areaM2: "Ожидается",
      langs: "English, Hindi",
      yearsExp: "5",
      tradesRu: "Сварщики (опыт Saudi Aramco, Катар, Сингапур)",
      tradesEn: "Welders (Saudi Aramco, Qatar, Singapore exp.)",
      tradeTags: ["Welders"],
      placed: "0",
      passRate: "—",
      activeOrders: "1",
      countries: [
        { nameRu: "Саудовская Аравия", nameEn: "Saudi Arabia", count: 85 },
        { nameRu: "Катар", nameEn: "Qatar", count: 40 }
      ],
      officeProofRu: "⏳ Запрошено: фото и видео офиса и учебного центра",
      officeProofEn: "⏳ Requested: Office & Training Center photos/videos"
    }
  ];

  window.WM_AGENCIES = {
    getAll() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      } catch (_) {}
      return JSON.parse(JSON.stringify(DEFAULTS));
    },
    saveAll(list) {
      try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (_) {}
    }
  };
})();
