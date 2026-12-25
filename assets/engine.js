/* Receipt Ledger — deterministic local engine
 * Rule version: 1.0.0 · 100% client-side, zero network calls.
 * Pure functions only: usable from the browser (window.ReceiptEngine) and unit tests.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.ReceiptEngine = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULE_VERSION = '1.0.0';
  var SCHEMA_VERSION = 'receipt-ledger/v1';
  var TAX_PACKET_SCHEMA = 'receipt-ledger/tax-packet/v1';
  var TAS_STATE_VERSION = 1;
  var DAY_MS = 86400000;
  var DUPLICATE_WINDOW_DAYS = 3;       // 72 hours
  var SOON_RETURN_DAYS = 7;
  var SOON_WARRANTY_DAYS = 30;
  var SUBSCRIPTION_AMOUNT_TOLERANCE = 1.35;

  // ---------------------------------------------------------------------------
  // Constants & labels
  // ---------------------------------------------------------------------------
  var CATEGORIES = ['software', 'shopping', 'travel', 'bills', 'refund', 'other'];
  var TAX_CATEGORIES = [
    'office_supplies', 'software', 'equipment', 'travel', 'utilities_phone',
    'fees_services', 'refund_return', 'personal_exclude', 'needs_review'
  ];
  var EVIDENCE_STATUSES = ['complete', 'missing', 'duplicate_excluded', 'personal_excluded'];
  var CURRENCY_SYMBOLS = { USD: '$', EUR: '€', GBP: '£', KRW: '₩' };

  var LABELS = {
  "category": {
    "en": {
      "software": "Software / Subscriptions",
      "shopping": "Shopping / Hardware",
      "travel": "Travel / Transit",
      "bills": "Bills / Utilities",
      "refund": "Refunds / Returns",
      "other": "Uncategorized"
    },
    "ko": {
      "software": "구독 / 소프트웨어",
      "shopping": "쇼핑 / 하드웨어",
      "travel": "여행 / 교통",
      "bills": "생활 / 공과금",
      "refund": "환불 / 반품",
      "other": "미분류"
    },
    "zh": {
      "software": "软件 / 订阅",
      "shopping": "购物 / 硬件",
      "travel": "旅行 / 交通",
      "bills": "生活 / 水电煤",
      "refund": "退款 / 退货",
      "other": "未分类"
    },
    "hi": {
      "software": "सॉफ़्टवेयर / सदस्यताएँ",
      "shopping": "खरीदारी / हार्डवेयर",
      "travel": "यात्रा / परिवहन",
      "bills": "बिल / उपयोगिताएँ",
      "refund": "रिफ़ंड / वापसी",
      "other": "बिना श्रेणी"
    },
    "fr": {
      "software": "Logiciels / Abonnements",
      "shopping": "Achats / Matériel",
      "travel": "Voyage / Transports",
      "bills": "Factures / Services",
      "refund": "Remboursements / Retours",
      "other": "Non classé"
    },
    "es": {
      "software": "Software / Suscripciones",
      "shopping": "Compras / Hardware",
      "travel": "Viaje / Transporte",
      "bills": "Facturas / Servicios",
      "refund": "Reembolsos / Devoluciones",
      "other": "Sin categoría"
    }
  },
  "tax": {
    "en": {
      "office_supplies": "Office / Supplies",
      "software": "Software / Subscriptions",
      "equipment": "Equipment / Tools",
      "travel": "Travel / Mileage",
      "utilities_phone": "Utilities / Phone",
      "fees_services": "Fees / Services",
      "refund_return": "Refund / Return",
      "personal_exclude": "Personal / Exclude",
      "needs_review": "Needs Review"
    },
    "ko": {
      "office_supplies": "사무용품 / 소모품",
      "software": "소프트웨어 / 구독",
      "equipment": "장비 / 공구",
      "travel": "여행 / 이동",
      "utilities_phone": "공과금 / 통신",
      "fees_services": "수수료 / 용역",
      "refund_return": "환불 / 반품",
      "personal_exclude": "개인 지출 / 제외",
      "needs_review": "확인 필요"
    },
    "zh": {
      "office_supplies": "办公 / 耗材",
      "software": "软件 / 订阅",
      "equipment": "设备 / 工具",
      "travel": "旅行 / 里程",
      "utilities_phone": "水电煤 / 电话",
      "fees_services": "手续费 / 服务费",
      "refund_return": "退款 / 退货",
      "personal_exclude": "个人支出 / 排除",
      "needs_review": "需要核对"
    },
    "hi": {
      "office_supplies": "कार्यालय / सामग्री",
      "software": "सॉफ़्टवेयर / सदस्यताएँ",
      "equipment": "उपकरण / औज़ार",
      "travel": "यात्रा / माइलेज",
      "utilities_phone": "उपयोगिताएँ / फ़ोन",
      "fees_services": "शुल्क / सेवाएँ",
      "refund_return": "रिफ़ंड / वापसी",
      "personal_exclude": "व्यक्तिगत / शामिल नहीं",
      "needs_review": "समीक्षा आवश्यक"
    },
    "fr": {
      "office_supplies": "Bureau / Fournitures",
      "software": "Logiciels / Abonnements",
      "equipment": "Équipement / Outils",
      "travel": "Voyage / Kilométrage",
      "utilities_phone": "Services / Téléphone",
      "fees_services": "Frais / Services",
      "refund_return": "Remboursement / Retour",
      "personal_exclude": "Personnel / Exclu",
      "needs_review": "À vérifier"
    },
    "es": {
      "office_supplies": "Oficina / Suministros",
      "software": "Software / Suscripciones",
      "equipment": "Equipo / Herramientas",
      "travel": "Viaje / Millaje",
      "utilities_phone": "Servicios / Teléfono",
      "fees_services": "Tarifas / Servicios",
      "refund_return": "Reembolso / Devolución",
      "personal_exclude": "Personal / Excluir",
      "needs_review": "Por revisar"
    }
  },
  "status": {
    "en": {
      "complete": "Complete",
      "missing": "Missing / Needs more",
      "duplicate_excluded": "Duplicate — excluded",
      "personal_excluded": "Personal — excluded"
    },
    "ko": {
      "complete": "완비",
      "missing": "누락 · 추가 필요",
      "duplicate_excluded": "중복 제외",
      "personal_excluded": "개인 지출 제외"
    },
    "zh": {
      "complete": "齐全",
      "missing": "缺失 · 需补充",
      "duplicate_excluded": "重复 — 已排除",
      "personal_excluded": "个人 — 已排除"
    },
    "hi": {
      "complete": "पूर्ण",
      "missing": "अधूरा · और चाहिए",
      "duplicate_excluded": "डुप्लिकेट — शामिल नहीं",
      "personal_excluded": "व्यक्तिगत — शामिल नहीं"
    },
    "fr": {
      "complete": "Complet",
      "missing": "Manquant / À compléter",
      "duplicate_excluded": "Doublon — exclu",
      "personal_excluded": "Personnel — exclu"
    },
    "es": {
      "complete": "Completo",
      "missing": "Falta / Incompleto",
      "duplicate_excluded": "Duplicado — excluido",
      "personal_excluded": "Personal — excluido"
    }
  },
  "cadence": {
    "en": {
      "weekly": "Weekly",
      "monthly": "Monthly",
      "quarterly": "Quarterly",
      "semiannual": "Every 6 months",
      "annual": "Annual"
    },
    "ko": {
      "weekly": "매주",
      "monthly": "매월",
      "quarterly": "분기",
      "semiannual": "반기",
      "annual": "매년"
    },
    "zh": {
      "weekly": "每周",
      "monthly": "每月",
      "quarterly": "每季度",
      "semiannual": "每半年",
      "annual": "每年"
    },
    "hi": {
      "weekly": "साप्ताहिक",
      "monthly": "मासिक",
      "quarterly": "त्रैमासिक",
      "semiannual": "हर 6 महीने",
      "annual": "वार्षिक"
    },
    "fr": {
      "weekly": "Hebdomadaire",
      "monthly": "Mensuel",
      "quarterly": "Trimestriel",
      "semiannual": "Semestriel",
      "annual": "Annuel"
    },
    "es": {
      "weekly": "Semanal",
      "monthly": "Mensual",
      "quarterly": "Trimestral",
      "semiannual": "Semestral",
      "annual": "Anual"
    }
  },
  "deadline": {
    "en": {
      "soon": "Due soon",
      "expired": "Expired",
      "active": "Open",
      "unknown": "Not stated"
    },
    "ko": {
      "soon": "기한 임박",
      "expired": "기한 만료",
      "active": "진행 중",
      "unknown": "미확인"
    },
    "zh": {
      "soon": "即将到期",
      "expired": "已过期",
      "active": "进行中",
      "unknown": "未说明"
    },
    "hi": {
      "soon": "जल्द देय",
      "expired": "समाप्त",
      "active": "खुला",
      "unknown": "उल्लेख नहीं"
    },
    "fr": {
      "soon": "Bientôt dû",
      "expired": "Expiré",
      "active": "En cours",
      "unknown": "Non indiqué"
    },
    "es": {
      "soon": "Por vencer",
      "expired": "Vencido",
      "active": "Abierto",
      "unknown": "No indicado"
    }
  },
  "flag": {
    "en": {
      "subscription": "Subscription",
      "duplicate": "Duplicate charge",
      "math_mismatch": "Total mismatch",
      "price_increase": "Price increase",
      "refund": "Refund",
      "unverified": "Unverified",
      "deadline_soon": "Deadline soon",
      "deadline_expired": "Deadline expired"
    },
    "ko": {
      "subscription": "구독",
      "duplicate": "중복 청구",
      "math_mismatch": "합계 불일치",
      "price_increase": "가격 인상",
      "refund": "환불",
      "unverified": "확인 불가",
      "deadline_soon": "기한 임박",
      "deadline_expired": "기한 만료"
    },
    "zh": {
      "subscription": "订阅",
      "duplicate": "重复扣款",
      "math_mismatch": "总额不符",
      "price_increase": "价格上涨",
      "refund": "退款",
      "unverified": "无法核实",
      "deadline_soon": "即将到期",
      "deadline_expired": "期限已过"
    },
    "hi": {
      "subscription": "सदस्यता",
      "duplicate": "डुप्लिकेट शुल्क",
      "math_mismatch": "कुल मेल नहीं",
      "price_increase": "मूल्य वृद्धि",
      "refund": "रिफ़ंड",
      "unverified": "असत्यापित",
      "deadline_soon": "समय-सीमा निकट",
      "deadline_expired": "समय-सीमा बीती"
    },
    "fr": {
      "subscription": "Abonnement",
      "duplicate": "Doublon",
      "math_mismatch": "Total incohérent",
      "price_increase": "Hausse de prix",
      "refund": "Remboursement",
      "unverified": "Non vérifié",
      "deadline_soon": "Délai proche",
      "deadline_expired": "Délai dépassé"
    },
    "es": {
      "subscription": "Suscripción",
      "duplicate": "Cargo duplicado",
      "math_mismatch": "Total no coincide",
      "price_increase": "Subida de precio",
      "refund": "Reembolso",
      "unverified": "Sin verificar",
      "deadline_soon": "Plazo próximo",
      "deadline_expired": "Plazo vencido"
    }
  }
};

  // ---------------------------------------------------------------------------
  // Hashing (sync SHA-256) and canonical JSON
  // ---------------------------------------------------------------------------
  var SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return new Uint8Array(out);
  }

  function sha256Hex(input) {
    var bytes = typeof input === 'string' ? utf8Bytes(input) : input;
    var len = bytes.length;
    var bitLen = len * 8;
    var padded = new Uint8Array(((len + 9 + 63) & ~63));
    padded.set(bytes);
    padded[len] = 0x80;
    var dv = new DataView(padded.buffer);
    dv.setUint32(padded.length - 8, Math.floor(bitLen / 4294967296), false);
    dv.setUint32(padded.length - 4, bitLen >>> 0, false);
    var h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    var w = new Uint32Array(64);
    for (var off = 0; off < padded.length; off += 64) {
      var i;
      for (i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (i = 16; i < 64; i++) {
        var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
      h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
    }
    var hex = '';
    for (var j = 0; j < 8; j++) hex += ('00000000' + h[j].toString(16)).slice(-8);
    return hex;
  }

  function canonicalize(value) {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(canonicalize);
    var out = {};
    Object.keys(value).sort().forEach(function (k) { out[k] = canonicalize(value[k]); });
    return out;
  }

  function canonicalJSON(value) { return JSON.stringify(canonicalize(value)); }

  // ---------------------------------------------------------------------------
  // Date helpers
  // ---------------------------------------------------------------------------
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function validYMD(y, m, d) {
    if (y < 1900 || y > 2200 || m < 1 || m > 12 || d < 1 || d > 31) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function toISO(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }

  function todayISO(now) {
    var d = now ? new Date(now) : new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function addDays(iso, days) {
    var p = iso.split('-').map(Number);
    var dt = new Date(Date.UTC(p[0], p[1] - 1, p[2]) + days * DAY_MS);
    return dt.getUTCFullYear() + '-' + pad2(dt.getUTCMonth() + 1) + '-' + pad2(dt.getUTCDate());
  }

  function addMonths(iso, months) {
    var p = iso.split('-').map(Number);
    var y = p[0], m = p[1] - 1 + months, d = p[2];
    var dt = new Date(Date.UTC(y, m, 1));
    var lastDay = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
    if (d > lastDay) d = lastDay;
    dt.setUTCDate(d);
    return dt.getUTCFullYear() + '-' + pad2(dt.getUTCMonth() + 1) + '-' + pad2(dt.getUTCDate());
  }

  function diffDays(fromIso, toIso) {
    var a = fromIso.split('-').map(Number);
    var b = toIso.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / DAY_MS);
  }

  var MONTHS = { jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12 };

  function parseDate(input) {
    if (!input) return null;
    var s = String(input || '').trim();
    if (!s) return null;
    // strip leading weekday ("Tue, ", "Wednesday ")
    s = s.replace(/^(?:mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)[a-z]*\.?,?\s+/i, '');
    // strip trailing time & zone
    s = s.replace(/\s+\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm)?\s*(?:[+-]\d{2}:?\d{2}|[A-Z]{2,5})?\s*$/i, '');
    // ordinal suffixes
    s = s.replace(/(\d)(st|nd|rd|th)\b/gi, '$1');
    var m;

    // 1) ISO / dot: 2024-09-03, 2024.09.03
    m = s.match(/\b(\d{4})\s*[-\/.]\s*(\d{1,2})\s*[-\/.]\s*(\d{1,2})\b/);
    if (m) {
      var y1 = +m[1], mo1 = +m[2], d1 = +m[3];
      if (validYMD(y1, mo1, d1)) return toISO(y1, mo1, d1);
    }
    // 2) Korean: 2024년 9월 3일
    m = s.match(/(\d{4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일/);
    if (m) {
      var y2 = +m[1], mo2 = +m[2], d2 = +m[3];
      if (validYMD(y2, mo2, d2)) return toISO(y2, mo2, d2);
    }
    // 3) US numeric: 03/14/2025, 3-14-2025
    m = s.match(/\b(\d{1,2})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{4})\b/);
    if (m) {
      var mo3 = +m[1], d3 = +m[2], y3 = +m[3];
      if (validYMD(y3, mo3, d3)) return toISO(y3, mo3, d3);
      if (validYMD(y3, d3, mo3)) return toISO(y3, d3, mo3);
    }
    // 4) Month name first: Sep 3, 2024 / September 3 2024
    m = s.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:,|\s)\s*(\d{4})\b/);
    if (m && MONTHS[m[1].toLowerCase()]) {
      var mo4 = MONTHS[m[1].toLowerCase()], d4 = +m[2], y4 = +m[3];
      if (validYMD(y4, mo4, d4)) return toISO(y4, mo4, d4);
    }
    // 5) Day first: 3 Sep 2024 / 3 September 2024
    m = s.match(/\b(\d{1,2})\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})\b/);
    if (m && MONTHS[m[2].toLowerCase()]) {
      var d5 = +m[1], mo5 = MONTHS[m[2].toLowerCase()], y5 = +m[3];
      if (validYMD(y5, mo5, d5)) return toISO(y5, mo5, d5);
    }
    // 6) Short year: 03/14/25
    m = s.match(/\b(\d{1,2})\s*[\/\-]\s*(\d{1,2})\s*[\/\-]\s*(\d{2})\b/);
    if (m) {
      var mo6 = +m[1], d6 = +m[2], y6 = 2000 + (+m[3]);
      if (validYMD(y6, mo6, d6)) return toISO(y6, mo6, d6);
    }
    return null;
  }

  var DEADLINE_LINE_RE = /return\b|returns\b|반품|교환|expire|warranty|보증|due\s+date|valid\s+(?:through|until)|유효|until\b|기한/i;

  function findDate(text) {
    var lines = String(text || '').split('\n');
    var i, line, dt;
    var LABEL_RE = /\b(?:order\s*date|purchase\s*date|transaction\s*date|invoice\s*date|statement\s*date|receipt\s*date|bill\s*date|date)\b\s*[:：]?|주문일|거래일|결제일|구매일|날짜\s*[:：]?/i;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (!line || DEADLINE_LINE_RE.test(line)) continue;
      if (LABEL_RE.test(line)) {
        dt = parseDate(line);
        if (dt) return dt;
      }
    }
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (!line || DEADLINE_LINE_RE.test(line)) continue;
      dt = parseDate(line);
      if (dt) return dt;
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Text cleaning & HTML / EML / CSV helpers
  // ---------------------------------------------------------------------------
  function sanitizeText(s) {
    return String(s == null ? '' : s)
      .replace(/\r\n?/g, '\n')
      .replace(/\u00a0/g, ' ')
      .replace(/[\u200b-\u200d\ufeff]/g, '');
  }

  var ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', copy: '©', reg: '®', trade: '™', euro: '€', pound: '£', yen: '¥' };

  function decodeEntities(s) {
    return String(s || '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, code) {
      if (code[0] === '#') {
        var num = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        if (!isNaN(num) && num >= 0 && num <= 0x10ffff) { try { return String.fromCodePoint(num); } catch (e) { return m; } }
        return m;
      }
      var key = code.toLowerCase();
      return Object.prototype.hasOwnProperty.call(ENTITIES, key) ? ENTITIES[key] : m;
    });
  }

  function stripHtml(html) {
    var s = String(html || '');
    s = s.replace(/<!--[\s\S]*?-->/g, ' ');
    s = s.replace(/<(script|style|head|noscript|template)[^>]*>[\s\S]*?<\/\1>/gi, ' ');
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(/<\/(p|div|tr|li|h[1-6]|table|section|article|header|footer|blockquote)>/gi, '\n');
    s = s.replace(/<\/(td|th)>/gi, '  ');
    s = s.replace(/<[^>]+>/g, ' ');
    s = decodeEntities(s);
    s = s.split('\n').map(function (l) { return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n');
    return s.replace(/\n{3,}/g, '\n\n').trim();
  }

  function b64ToUtf8(b64) {
    try {
      var bin = atob(String(b64).replace(/\s+/g, ''));
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      if (typeof TextDecoder !== 'undefined') return new TextDecoder('utf-8').decode(arr);
      return decodeURIComponent(escape(bin));
    } catch (e) { return ''; }
  }

  function decodeQuotedPrintable(s) {
    return String(s || '')
      .replace(/=\n/g, '')
      .replace(/=([0-9A-Fa-f]{2})/g, function (m, hex) { return String.fromCharCode(parseInt(hex, 16)); });
  }

  function decodeMimeWords(s) {
    return String(s || '').replace(/=\?([^?]+)\?([bBqQ])\?([^?]*)\?=/g, function (m, charset, enc, data) {
      try {
        if (enc.toUpperCase() === 'B') {
          var bin = atob(data);
          var arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          if (typeof TextDecoder !== 'undefined') return new TextDecoder((charset || 'utf-8').toLowerCase()).decode(arr);
          return bin;
        }
        var qp = data.replace(/_/g, ' ').replace(/=([0-9A-Fa-f]{2})/g, function (mm, h) { return String.fromCharCode(parseInt(h, 16)); });
        return qp;
      } catch (e) { return m; }
    });
  }

  function parseEml(raw) {
    var text = sanitizeText(raw);
    var split = text.search(/\n\s*\n/);
    var head, body;
    if (split === -1) { head = text; body = ''; }
    else { head = text.slice(0, split); body = text.slice(split).replace(/^\n\s*\n/, ''); }
    // unfold headers
    var unfolded = head.replace(/\n[ \t]+/g, ' ');
    var headers = {};
    unfolded.split('\n').forEach(function (line) {
      var idx = line.indexOf(':');
      if (idx > 0) {
        var k = line.slice(0, idx).trim().toLowerCase();
        var v = line.slice(idx + 1).trim();
        if (!headers[k]) headers[k] = decodeMimeWords(v);
      }
    });
    var enc = (headers['content-transfer-encoding'] || '').toLowerCase();
    if (enc.indexOf('base64') !== -1) body = b64ToUtf8(body);
    else if (enc.indexOf('quoted-printable') !== -1) body = decodeQuotedPrintable(body);
    var ctype = (headers['content-type'] || '').toLowerCase();
    if (ctype.indexOf('text/html') !== -1 || (!ctype && /<html|<body|<table|<div/i.test(body))) body = stripHtml(body);
    // cut quoted reply chains & signature blocks
    body = body.split('\n').filter(function (l) { return !/^\s*>/.test(l); }).join('\n');
    body = body.replace(/\n--\s*\n[\s\S]*$/, '');
    return { headers: headers, text: body };
  }

  function parseCsvRows(text) {
    var s = sanitizeText(text);
    var rows = [], row = [], field = '', inQ = false;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (inQ) {
        if (c === '"') {
          if (s[i + 1] === '"') { field += '"'; i++; }
          else inQ = false;
        } else field += c;
      } else if (c === '"') inQ = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else if (c !== '\r') field += c;
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
  }

  var CSV_ALIASES = {
    date: ['date', 'order date', 'order_date', 'purchase date', 'transaction date', 'statement date', '주문일', '날짜', '거래일', '구매일'],
    merchant: ['merchant', 'vendor', 'seller', 'store', 'payee', 'from', '판매처', '상호', '가맹점'],
    description: ['description', 'item', 'product', 'details', '상품', '품목', '내역'],
    amount: ['amount', 'total', 'total amount', 'price', '금액', '합계', '총액'],
    currency: ['currency', '통화'],
    orderId: ['order id', 'order_id', 'order number', 'order no', 'order #', 'invoice', 'invoice id', 'invoice #', '주문번호', '주문 번호'],
    returnDays: ['return days', 'return_days', 'return window'],
    returnBy: ['return by', 'return_by', 'return deadline', '반품기한'],
    warrantyMonths: ['warranty months', 'warranty_months'],
    tax: ['tax', 'sales tax', '세금', '부가세'],
    subtotal: ['subtotal', 'sub total', '소계'],
    subscription: ['subscription', 'recurring', '구독'],
    memo: ['memo', 'note', '메모']
  };

  function normHeader(h) {
    return String(h || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function mapCsvHeader(headerRow) {
    var map = {};
    var known = 0;
    headerRow.forEach(function (cell, idx) {
      var h = normHeader(cell);
      Object.keys(CSV_ALIASES).some(function (key) {
        if (CSV_ALIASES[key].indexOf(h) !== -1) { map[key] = idx; known++; return true; }
        return false;
      });
    });
    if (known >= 2 && map.amount != null && (map.date != null || map.merchant != null)) return map;
    return null;
  }

  // ---------------------------------------------------------------------------
  // Money parsing
  // ---------------------------------------------------------------------------
  function detectCurrency(s) {
    var t = String(s || '');
    if (/₩|KRW|\b원\b/.test(t)) return 'KRW';
    if (/€|EUR/.test(t)) return 'EUR';
    if (/£|GBP/.test(t)) return 'GBP';
    if (/\$|USD/.test(t)) return 'USD';
    return null;
  }

  function parseMoney(str) {
    if (str == null) return null;
    var s = String(str);
    var currency = detectCurrency(s);
    var m = s.match(/\(?\s*[-−–]?\s*(?:US\$|USD\s*|CAD\s*|\$|₩|€|£)?\s*\d[\d,.\s]*/);
    if (!m) return null;
    var raw = m[0].trim();
    var negative = /[-−–]/.test(raw) || /\(\s*[\$₩€£]?\s*\d/.test(raw) === false && /^\s*\(.*\)\s*$/.test(raw);
    // parentheses negative: "(49.99)"
    if (/^\s*\(/.test(raw) && /\)\s*$/.test(s.slice(s.indexOf(raw), s.indexOf(raw) + raw.length + 2))) negative = true;
    var numStr = raw.replace(/[^\d.,]/g, '');
    if (!numStr) return null;
    var value;
    if (numStr.indexOf(',') !== -1 && numStr.indexOf('.') !== -1) {
      value = parseFloat(numStr.replace(/,/g, ''));
    } else if (numStr.indexOf(',') !== -1) {
      var lastComma = numStr.lastIndexOf(',');
      var tail = numStr.slice(lastComma + 1);
      if (tail.length === 1 || tail.length === 2) value = parseFloat(numStr.replace(/\./g, '').replace(',', '.'));
      else value = parseFloat(numStr.replace(/,/g, ''));
    } else value = parseFloat(numStr);
    if (isNaN(value)) return null;
    if (negative) value = -value;
    return { amount: Math.round(value * 100) / 100, currency: currency || null };
  }

  function parseMoneyValue(str) {
    var r = parseMoney(str);
    return r ? r.amount : null;
  }

  var AMOUNT_LABEL_RE = /(?:^|[^a-z])(?:grand\s+total|total(?:\s+(?:charged|paid|due|amount))?|amount(?:\s+(?:charged|paid|due|refunded))?|합계|총액|결제\s*금액|청구\s*금액)(?:\s*\([^)]*\))?\s*[:：]?\s*(.*)$/i;
  var SUBTOTAL_RE = /^\s*(?:sub[\s-]?total|소계|공급가액)\s*[:：]?\s*(.*)$/i;
  var TAX_RE = /^\s*(?:(?:sales|state|local|use)\s+)?tax(?:\s+\([^)]*\))?\s*[:：]?\s*(.*)$|^\s*(?:부가세|세금)\s*[:：]?\s*(.*)$/i;
  var EXCLUDE_AMOUNT_RE = /saved|savings|you\s+paid|remaining|balance|reward|points|credit\s+limit|limit\b/i;

  function parseAmountBlock(text, isRefundHint) {
    var lines = String(text || '').split('\n');
    var i, line, m, money;
    var found = null;

    // pass 1: labeled total / amount
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (!line || /^sub[\s-]?total/i.test(line)) continue;
      if (SUBTOTAL_RE.test(line) || TAX_RE.test(line)) continue;
      if (EXCLUDE_AMOUNT_RE.test(line)) continue;
      m = line.match(AMOUNT_LABEL_RE);
      if (m) {
        money = parseMoney(m[1] || line.replace(AMOUNT_LABEL_RE, ''));
        if (money) { found = money; break; }
      }
    }
    // pass 2: any currency-looking line → largest absolute value
    if (!found) {
      var best = null;
      for (i = 0; i < lines.length; i++) {
        line = lines[i].trim();
        if (!line) continue;
        if (SUBTOTAL_RE.test(line) || TAX_RE.test(line)) continue;
        if (EXCLUDE_AMOUNT_RE.test(line)) continue;
        if (!/[$₩€£]|USD|EUR|GBP|KRW/.test(line)) continue;
        money = parseMoney(line);
        if (!money) continue;
        if (!best || Math.abs(money.amount) > Math.abs(best.amount)) best = money;
      }
      found = best;
    }
    if (!found) return { amount: null, currency: detectCurrency(text), subtotal: null, tax: null };

    var subtotal = null, tax = null;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (subtotal === null) {
        m = line.match(SUBTOTAL_RE);
        if (m) { var sv = parseMoneyValue(m[1]); if (sv !== null) subtotal = sv; }
      }
      if (tax === null) {
        var tm = line.match(TAX_RE);
        if (tm && !/tax\s*(?:id|no|number|exempt|invoice)/i.test(line)) {
          var tv = parseMoneyValue(tm[1] != null ? tm[1] : tm[2]);
          if (tv !== null) tax = tv;
        }
      }
    }
    var amount = found.amount;
    if (isRefundHint && amount > 0 && found.amount > 0 && !/[-−–]/.test(lines.join('\n').slice(0, 0) + '') ) {
      // sign handled by caller if the label said "refund" but no explicit minus
    }
    return { amount: amount, currency: found.currency || detectCurrency(text), subtotal: subtotal, tax: tax };
  }

  // ---------------------------------------------------------------------------
  // Field extraction
  // ---------------------------------------------------------------------------
  var SUBSCRIPTION_RE = /\b(subscription|recurring|renews?\s+(?:automatically|monthly|annually|yearly|quarterly)|auto[-\s]?renew\w*|billed\s+(?:monthly|annually|yearly|quarterly)|membership\b|monthly\s+plan|annual\s+plan)\b|구독|정기\s*결제|자동\s*결제|매월|매년/i;
  var REFUND_RE = /\brefund\b|\brefunded\b|\brefund\s+confirmation\b|\breversal\b|\bcredit\s+memo\b|환불|반품\s*확인/i;

  function firstLabeled(text, re) {
    var m = String(text || '').match(re);
    return m ? m[1].trim().replace(/\s+/g, ' ') : null;
  }

  function extractMerchant(text, headers) {
    var labeled = firstLabeled(text, /(?:^|\n)\s*(?:merchant|seller|vendor|sold\s+by|billed\s+by|paid\s+to|판매처|상호|가맹점|상점)\s*[:：]\s*(.+)/i);
    if (labeled) return cleanMerchant(labeled);
    if (headers && headers.from) {
      var from = headers.from;
      var nameMatch = from.match(/^\s*"?([^"<]+?)"?\s*<([^>]+)>/);
      if (nameMatch && nameMatch[1].trim()) return cleanMerchant(nameMatch[1]);
      var emailMatch = from.match(/<?([A-Za-z0-9._%+-]+@([A-Za-z0-9.-]+))>?/);
      if (emailMatch) {
        var domain = emailMatch[2].split('.').slice(-2, -1)[0] || emailMatch[2].split('.')[0];
        return domain.charAt(0).toUpperCase() + domain.slice(1);
      }
      if (from.trim()) return cleanMerchant(from);
    }
    var lines = String(text || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    for (var i = 0; i < lines.length && i < 5; i++) {
      var l = lines[i];
      if (/^(receipt|invoice|thank|your |payment|order|date|merchant|total|amount|item|plan|subtotal|tax|sales|qty|refund|e-ticket|statement|monthly|account|billing|sign in|the amount)/i.test(l)) continue;
      if (/[:：]/.test(l) && !/^[A-Z][A-Za-z0-9&.\- ]{2,40}$/.test(l)) continue;
      if (/[$₩€£]/.test(l) || /\d{4}[-\/.]\d{1,2}/.test(l)) continue;
      if (l.length >= 2 && l.length <= 60) return cleanMerchant(l);
    }
    return null;
  }

  function cleanMerchant(s) {
    return String(s || '').replace(/\s+/g, ' ').replace(/[|,;]+$/g, '').trim();
  }

  var MERCHANT_STOPWORDS = { inc: 1, llc: 1, ltd: 1, corp: 1, corporation: 1, co: 1, company: 1, the: 1, official: 1, store: 1, online: 1, billing: 1, payments: 1, payment: 1, subscription: 1, subscriptions: 1, monthly: 1, annual: 1, com: 1, www: 1, support: 1, orders: 1, mail: 1, hello: 1 };
  var MERCHANT_ALIASES = {
    quickbooks: 'quickbooks', intuit: 'quickbooks', adobe: 'adobe', cloudvault: 'cloudvault',
    techgear: 'techgear', megahost: 'megahost', harbor: 'harbor', northwest: 'northwest',
    cascade: 'cascade', blueridge: 'blueridge', corner: 'corner', pacific: 'pacific'
  };

  function normalizeMerchantKey(name) {
    var base = String(name || '').toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9가-힣]+/g, ' ').trim();
    if (!base) return 'unknown';
    var words = base.split(/\s+/).filter(function (w) { return w && !MERCHANT_STOPWORDS[w]; });
    var first = words[0] || base.split(/\s+/)[0];
    return MERCHANT_ALIASES[first] || first;
  }

  function extractOrderId(text) {
    var re = /(?:order\s*(?:#|no\.?|number)|invoice\s*(?:#|no\.?|number)|receipt\s*(?:#|no\.?|number)|confirmation\s*(?:#|no\.?|number)|주문\s*번호|영수증\s*번호)\s*[:：#]?\s*([A-Za-z0-9][A-Za-z0-9\-]{2,})/i;
    var m = String(text || '').match(re);
    return m ? m[1].replace(/[.,;]+$/, '') : null;
  }

  function extractReturnInfo(text) {
    var t = String(text || '');
    var out = { returnDays: null, returnBy: null, warrantyMonths: null };

    // explicit return-by date
    var byRe = /(?:return(?:s)?\s+(?:accepted\s+|eligible\s+)?(?:by|until|before)|return\s+(?:deadline|window\s+ends?)|반품\s*(?:기한|마감일?))\s*[:：]?\s*([^\n]+)/i;
    var bm = t.match(byRe);
    if (bm) {
      var dt = parseDate(bm[1]);
      if (dt) out.returnBy = dt;
    }
    // "30-day return" / "returns within 30 days"
    var daysRe = /(\d{1,3})[\s-]?day\s+(?:return|returns|return\s+window|money[-\s]?back)|return(?:s)?\s+within\s+(\d{1,3})\s+days?|(\d{1,3})\s*일\s*(?:이내\s*)?(?:반품|교환)/i;
    var dm = t.match(daysRe);
    if (dm) {
      var d = +(dm[1] || dm[2] || dm[3]);
      if (d > 0 && d <= 365) out.returnDays = d;
    }
    if (!out.returnDays && out.returnBy) out.returnDays = null;

    // warranty
    var wm = t.match(/(\d{1,2})[\s-]?(?:year|yr)s?\s+(?:limited\s+|manufacturer'?s?\s+)?warranty|warranty\s*(?:period)?\s*[:：]?\s*(\d{1,2})\s*(year|yr|month|mo)s?|(\d{1,2})\s*(년|개월)\s*(?:무상\s*)?(?:보증|품질\s*보증)/i);
    if (wm) {
      if (wm[1]) out.warrantyMonths = +wm[1] * 12;
      else if (wm[2]) out.warrantyMonths = /^m/i.test(wm[3]) ? +wm[2] : +wm[2] * 12;
      else if (wm[4]) out.warrantyMonths = wm[5] === '년' ? +wm[4] * 12 : +wm[4];
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // Categorisation
  // ---------------------------------------------------------------------------
  var CATEGORY_PATTERNS = [
    ['software', /\b(subscription|saas|software|cloud|hosting|web\s+hosting|domain(\s+name)?|quickbooks|adobe|creative\s+cloud|microsoft|office\s*365|google\s+workspace|dropbox|notion|canva|zoom|slack|spotify|netflix|membership|icloud|openai|chatgpt|api\s+plan|app\s+store)\b/i],
    ['bills', /\b(electric(?:ity)?|utility|utilities|water\s+(?:bill|utility)|internet|broadband|fiber|wireless|mobile|phone\s+(?:bill|plan|service)|telecom|cell\s+plan|verizon|at&t|t-mobile|comcast|xfinity|insurance|rent\s+payment)\b/i],
    ['travel', /\b(airline|airways|\bair\b|flight|airfare|hotel|motel|airbnb|lodging|uber|lyft|taxi|transit|subway|metro|rail|amtrak|parking|rental\s+car|hertz|avis|fuel|gas\s+station)\b/i],
    ['shopping', /\b(amazon|walmart|target|best\s+buy|home\s+depot|lowe'?s|ikea|costco|staples|office\s+depot|techgear|tools?|hardware|supply|outlet|store|shop|market|gear|electronics|clothing|apparel|furniture|equipment|depot)\b/i]
  ];

  function matchCategory(text) {
    for (var i = 0; i < CATEGORY_PATTERNS.length; i++) {
      if (CATEGORY_PATTERNS[i][1].test(text)) return CATEGORY_PATTERNS[i][0];
    }
    return null;
  }

  function detectCategory(merchant, description, text, opts) {
    opts = opts || {};
    if (opts.isRefund || (typeof opts.amount === 'number' && opts.amount < 0)) return 'refund';
    var m = matchCategory(merchant || '');
    if (m) return m;
    var d = matchCategory(description || '');
    if (d) return d;
    var tx = matchCategory(text || '');
    if (tx) return tx;
    return 'other';
  }

  var TAX_RULES = [
    ['refund_return', /^\s*(refund|refunded|return|reversal|credit\s+memo|환불)/i],
    ['office_supplies', /\b(office\s+supplies|supplies|stationery|paper|ink|toner|packing|packaging|shipping\s+labels?|mailers?|bubble\s+mailer|shipping\s+supplies|envelopes?|소모품|사무용품|포장|라벨)\b/i],
    ['equipment', /\b(equipment|hardware|tools?|drill|cordless|laptop|computer|monitor|docking\s+station|dock\b|desk\s+chair|chair\b|desk\b|furniture|machine|device|printer|scanner|camera|tablet|bit\s+set|장비|공구)\b/i],
    ['travel', /\b(flight|airfare|airline|airways|\bair\b|hotel|lodging|airbnb|uber|lyft|taxi|train|transit|parking|mileage|rental\s+car|fuel|e-ticket)\b/i],
    ['utilities_phone', /\b(internet|wireless|mobile|phone\s+(?:bill|plan|service)|electric|utility|utilities|water\s+bill|telecom|broadband|fiber|공과금|통신)\b/i],
    ['software', /\b(subscription|software|saas|cloud|hosting|domain|license|quickbooks|adobe|creative\s+cloud|workspace|membership|app\b)\b/i],
    ['fees_services', /\b(fee|fees|service|tax\s+prep|bookkeeping|legal|consulting|professional|commission|accounting|printing|print\s+shop|marketing|advertising|수수료|용역)\b/i]
  ];

  function mapTaxCategory(receipt) {
    if (!receipt) return 'needs_review';
    var isRefund = !!receipt.isRefund || (typeof receipt.amount === 'number' && receipt.amount < 0) || receipt.category === 'refund';
    if (isRefund) return 'refund_return';
    var body = [receipt.description || '', receipt.merchant || '', receipt.merchant ? '' : ''].join(' ');
    for (var i = 0; i < TAX_RULES.length; i++) {
      if (i === 0) continue;
      if (TAX_RULES[i][0] === 'office_supplies' || TAX_RULES[i][0] === 'equipment' || TAX_RULES[i][0] === 'travel' || TAX_RULES[i][0] === 'utilities_phone' || TAX_RULES[i][0] === 'software' || TAX_RULES[i][0] === 'fees_services') {
        // merchant-only rules should not misfire on generic words; evaluate description first, then merchant for strong tokens
        if (TAX_RULES[i][1].test(receipt.description || '')) return TAX_RULES[i][0];
      }
    }
    var byCat = { software: 'software', travel: 'travel', bills: 'utilities_phone', refund: 'refund_return', shopping: 'needs_review', other: 'needs_review' };
    var cat = receipt.category || 'other';
    if (cat === 'shopping' || cat === 'other') {
      var body2 = [receipt.description || '', receipt.merchant || ''].join(' ');
      for (var j = 1; j < TAX_RULES.length; j++) {
        if (TAX_RULES[j][1].test(body2)) return TAX_RULES[j][0];
      }
    }
    return byCat[cat] || 'needs_review';
  }

  // ---------------------------------------------------------------------------
  // Document parsing → receipt
  // ---------------------------------------------------------------------------
  function guessFormat(raw, name) {
    var n = String(name || '').toLowerCase();
    if (/\.eml$/.test(n)) return 'eml';
    if (/\.html?$/.test(n)) return 'html';
    if (/\.csv$/.test(n)) return 'csv';
    var s = String(raw || '');
    if (/^(from|subject|date|to|mime-version|received|content-type)\s*:/im.test(s.slice(0, 1200))) return 'eml';
    if (/<html|<body|<table|<div/i.test(s)) return 'html';
    return 'txt';
  }

  function makeReceipt(fields) {
    var r = {
      id: fields.id,
      source: fields.source || 'file',
      sourceName: fields.sourceName || '',
      merchant: fields.merchant || null,
      merchantKey: normalizeMerchantKey(fields.merchant || ''),
      date: fields.date || null,
      year: fields.date ? +fields.date.slice(0, 4) : null,
      amount: typeof fields.amount === 'number' && !isNaN(fields.amount) ? Math.round(fields.amount * 100) / 100 : null,
      currency: fields.currency || 'USD',
      subtotal: typeof fields.subtotal === 'number' ? fields.subtotal : null,
      tax: typeof fields.tax === 'number' ? fields.tax : null,
      description: fields.description || '',
      orderId: fields.orderId || null,
      isRefund: !!fields.isRefund,
      subscriptionSignal: !!fields.subscriptionSignal,
      returnDays: fields.returnDays != null ? fields.returnDays : null,
      returnBy: fields.returnBy || null,
      warrantyMonths: fields.warrantyMonths != null ? fields.warrantyMonths : null,
      category: fields.category || 'other',
      taxCategory: fields.taxCategory || null,
      rawText: fields.rawText || ''
    };
    if (!r.taxCategory) r.taxCategory = mapTaxCategory(r);
    var unverified = [];
    if (!r.date) unverified.push('date');
    if (r.amount == null) unverified.push('amount');
    if (!r.merchant) unverified.push('merchant');
    r.unverified = unverified;
    return r;
  }

  function parseDocument(raw, meta) {
    meta = meta || {};
    var format = meta.format || guessFormat(raw, meta.name);
    var original = sanitizeText(raw == null ? '' : raw);
    var text = original;
    var headers = null;
    if (format === 'eml') {
      var eml = parseEml(original);
      headers = eml.headers;
      text = eml.text;
    } else if (format === 'html') {
      text = stripHtml(original);
    }
    if (!text || !text.trim()) text = original;

    var date = (headers && headers.date ? parseDate(headers.date) : null) || findDate(text);
    var refundHint = REFUND_RE.test(text) || (headers && REFUND_RE.test(headers.subject || ''));
    var labeledRefund = /amount\s+refunded|refund\s+(?:amount|total)/i.test(text);
    var money = parseAmountBlock(text, refundHint || labeledRefund);
    var amount = money.amount;
    if (amount != null && amount > 0 && (labeledRefund || (refundHint && /total\s+refund|refunded\s+to/i.test(text)))) amount = -amount;
    var isRefund = refundHint || (amount != null && amount < 0);

    var merchant = extractMerchant(text, headers);
    var subject = (headers && headers.subject) ? headers.subject : (firstLabeled(text, /(?:^|\n)\s*subject\s*[:：]\s*(.+)/i) || null);
    var descLabeled = firstLabeled(text, /(?:^|\n)\s*(?:item|description|plan|product|service|상품|품목|내역)\s*[:：]\s*(.+)/i);
    var description = descLabeled || (subject ? subject.replace(/^(?:receipt\s+(?:for\s+)?|your\s+)/i, '').trim() : '') || (merchant ? '' : '');

    var orderId = extractOrderId(text);
    var ret = extractReturnInfo(text);
    var subscriptionSignal = SUBSCRIPTION_RE.test(text) || (subject ? SUBSCRIPTION_RE.test(subject) : false);
    var category = detectCategory(merchant, description, text, { isRefund: isRefund, amount: amount });

    var id = meta.id || ((meta.source || 'doc') + '-' + sha256Hex((meta.name || '') + '|' + original).slice(0, 10));

    return makeReceipt({
      id: id,
      source: meta.source || 'file',
      sourceName: meta.name || '',
      merchant: merchant,
      date: date,
      amount: amount,
      currency: money.currency || 'USD',
      subtotal: money.subtotal,
      tax: money.tax,
      description: description,
      orderId: orderId,
      isRefund: isRefund,
      subscriptionSignal: subscriptionSignal,
      returnDays: ret.returnDays,
      returnBy: ret.returnBy,
      warrantyMonths: ret.warrantyMonths,
      category: category,
      rawText: original.slice(0, 4000)
    });
  }

  function parseCSV(raw, meta) {
    meta = meta || {};
    var rows = parseCsvRows(raw);
    if (!rows.length) return [];
    var headerMap = mapCsvHeader(rows[0]);
    var out = [];
    var dataRows, cols;
    if (headerMap) {
      dataRows = rows.slice(1);
      cols = headerMap;
      dataRows.forEach(function (row, idx) {
        var cell = function (key) { var i = cols[key]; return i != null && i < row.length ? String(row[i]).trim() : ''; };
        var dateStr = cell('date');
        var date = parseDate(dateStr);
        var amtText = cell('amount');
        var cur = cell('currency');
        var amt = parseMoney((cur && detectCurrency(amtText) == null ? cur + ' ' : '') + amtText);
        var merchant = cell('merchant') || null;
        var description = cell('description') || '';
        var sub = cell('subscription');
        var subscriptionSignal = /^(yes|true|1|y|구독)$/i.test(sub) || SUBSCRIPTION_RE.test(description);
        var retDays = cell('returnDays') ? parseInt(cell('returnDays'), 10) : null;
        if (isNaN(retDays)) retDays = null;
        var retBy = cell('returnBy') ? parseDate(cell('returnBy')) : null;
        var warranty = cell('warrantyMonths') ? parseInt(cell('warrantyMonths'), 10) : null;
        if (isNaN(warranty)) warranty = null;
        var amount = amt ? amt.amount : null;
        var refundHint = REFUND_RE.test(description);
        var isRefund = refundHint || (amount != null && amount < 0);
        var category = detectCategory(merchant, description, [merchant, description].join(' '), { isRefund: isRefund, amount: amount });
        if (refundHint && amount != null && amount > 0) amount = -amount;
        out.push(makeReceipt({
          id: meta.id ? meta.id + '-' + (idx + 1) : ('csv-' + sha256Hex(raw + '|' + idx).slice(0, 10)),
          source: meta.source || 'file',
          sourceName: meta.name || '',
          merchant: merchant,
          date: date,
          amount: amount,
          currency: (amt && amt.currency) || cur || 'USD',
          subtotal: parseMoneyValue(cell('subtotal')),
          tax: parseMoneyValue(cell('tax')),
          description: description,
          orderId: cell('orderId') || null,
          isRefund: isRefund,
          subscriptionSignal: subscriptionSignal,
          returnDays: retDays,
          returnBy: retBy,
          warrantyMonths: warranty,
          category: category,
          rawText: raw.slice(0, 4000)
        }));
      });
    } else {
      // no header: treat each non-empty row as a mini text receipt
      rows.forEach(function (row, idx) {
        var text = row.join(' | ');
        var r = parseDocument(text, { format: 'txt', source: meta.source || 'file', name: meta.name || '', id: meta.id ? meta.id + '-' + (idx + 1) : undefined });
        r.id = meta.id ? meta.id + '-' + (idx + 1) : ('csv-' + sha256Hex(raw + '|' + idx).slice(0, 10));
        out.push(r);
      });
    }
    return out;
  }

  function parseBatch(items) {
    var receipts = [];
    (items || []).forEach(function (item) {
      var meta = item.meta || {};
      var fmt = meta.format || guessFormat(item.raw, meta.name);
      if (fmt === 'csv') receipts = receipts.concat(parseCSV(item.raw, meta));
      else receipts.push(parseDocument(item.raw, meta));
    });
    return receipts;
  }

  // ---------------------------------------------------------------------------
  // Deadlines
  // ---------------------------------------------------------------------------
  function evalDeadlineStatus(dueDate, refDate, soonDays) {
    var daysLeft = diffDays(refDate, dueDate);
    var status = daysLeft < 0 ? 'expired' : (daysLeft <= soonDays ? 'soon' : 'active');
    return { dueDate: dueDate, daysLeft: daysLeft, status: status };
  }

  function evalDeadlines(receipt, refDate) {
    var out = { returnDeadline: null, warrantyDeadline: null, status: 'unknown', kind: null, dueDate: null, daysLeft: null };
    if (!receipt) return out;
    if (receipt.date) {
      var retDue = receipt.returnBy || (receipt.returnDays != null ? addDays(receipt.date, receipt.returnDays) : null);
      if (retDue) {
        var rd = evalDeadlineStatus(retDue, refDate, SOON_RETURN_DAYS);
        rd.source = receipt.returnBy ? 'explicit' : 'policy';
        out.returnDeadline = rd;
      }
      if (receipt.warrantyMonths) {
        var wDue = addMonths(receipt.date, receipt.warrantyMonths);
        var wd = evalDeadlineStatus(wDue, refDate, SOON_WARRANTY_DAYS);
        wd.source = 'policy';
        out.warrantyDeadline = wd;
      }
    }
    var primary = out.returnDeadline || out.warrantyDeadline;
    if (primary) {
      out.status = primary.status;
      out.kind = out.returnDeadline ? 'return' : 'warranty';
      out.dueDate = primary.dueDate;
      out.daysLeft = primary.daysLeft;
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // Duplicate detection (same merchant + same amount + within 72h)
  // ---------------------------------------------------------------------------
  function detectDuplicates(receipts) {
    var groups = [];
    var buckets = {};
    receipts.forEach(function (r) {
      if (!r || r.isRefund || r.amount == null || r.amount <= 0 || !r.date) return;
      var key = r.merchantKey + '|' + Math.abs(r.amount).toFixed(2);
      (buckets[key] = buckets[key] || []).push(r);
    });
    Object.keys(buckets).sort().forEach(function (key) {
      var list = buckets[key].slice().sort(function (a, b) {
        if (a.date < b.date) return -1;
        if (a.date > b.date) return 1;
        return a.id < b.id ? -1 : 1;
      });
      var cluster = [list[0]];
      var clusters = [];
      for (var i = 1; i < list.length; i++) {
        if (diffDays(cluster[cluster.length - 1].date, list[i].date) <= DUPLICATE_WINDOW_DAYS && diffDays(cluster[cluster.length - 1].date, list[i].date) >= 0) {
          cluster.push(list[i]);
        } else {
          clusters.push(cluster);
          cluster = [list[i]];
        }
      }
      clusters.push(cluster);
      clusters.forEach(function (cl) {
        if (cl.length < 2) return;
        var group = {
          id: 'dup-' + (groups.length + 1),
          merchant: cl[0].merchant,
          merchantKey: cl[0].merchantKey,
          amount: cl[0].amount,
          dates: cl.map(function (x) { return x.date; }),
          receiptIds: cl.map(function (x) { return x.id; }),
          atRiskAmount: Math.round(cl[0].amount * (cl.length - 1) * 100) / 100
        };
        groups.push(group);
      });
    });
    return groups;
  }

  // ---------------------------------------------------------------------------
  // Subscription detection (regular cadence runs on the latest charges)
  // ---------------------------------------------------------------------------
  function classifyGap(days) {
    if (days >= 6 && days <= 8) return 'weekly';
    if (days >= 26 && days <= 35) return 'monthly';
    if (days >= 85 && days <= 97) return 'quarterly';
    if (days >= 175 && days <= 190) return 'semiannual';
    if (days >= 350 && days <= 380) return 'annual';
    return null;
  }

  function annualizedFor(cadence, amount) {
    switch (cadence) {
      case 'weekly': return Math.round(amount * 52 * 100) / 100;
      case 'monthly': return Math.round(amount * 12 * 100) / 100;
      case 'quarterly': return Math.round(amount * 4 * 100) / 100;
      case 'semiannual': return Math.round(amount * 2 * 100) / 100;
      case 'annual': return Math.round(amount * 100) / 100;
      default: return 0;
    }
  }

  function detectSubscriptions(receipts) {
    var buckets = {};
    receipts.forEach(function (r) {
      if (!r || r.isRefund || r.amount == null || r.amount <= 0 || !r.date) return;
      (buckets[r.merchantKey] = buckets[r.merchantKey] || []).push(r);
    });
    var groups = [];
    Object.keys(buckets).sort().forEach(function (key) {
      var list = buckets[key].slice().sort(function (a, b) {
        if (a.date < b.date) return -1;
        if (a.date > b.date) return 1;
        return a.id < b.id ? -1 : 1;
      });
      if (list.length < 2) return;
      var gaps = [];
      for (var i = 1; i < list.length; i++) gaps.push(diffDays(list[i - 1].date, list[i].date));
      var lastClass = classifyGap(gaps[gaps.length - 1]);
      if (!lastClass) return;
      var runStartGap = gaps.length - 1;
      while (runStartGap > 0 && classifyGap(gaps[runStartGap - 1]) === lastClass) runStartGap--;
      var gapCount = gaps.length - runStartGap;
      var needed = lastClass === 'annual' ? 1 : 2;
      if (gapCount < needed) return;
      var runReceipts = list.slice(runStartGap);
      var amounts = runReceipts.map(function (r) { return r.amount; });
      var minA = Math.min.apply(null, amounts), maxA = Math.max.apply(null, amounts);
      if (minA <= 0 || maxA / minA > SUBSCRIPTION_AMOUNT_TOLERANCE) return;
      var runGaps = gaps.slice(runStartGap);
      var sortedGaps = runGaps.slice().sort(function (a, b) { return a - b; });
      var medianGap = sortedGaps[Math.floor(sortedGaps.length / 2)];
      var lastReceipt = runReceipts[runReceipts.length - 1];
      var firstAmount = runReceipts[0].amount;
      var lastAmount = lastReceipt.amount;
      var priceChanged = (lastAmount - firstAmount) / firstAmount >= 0.05;
      var group = {
        id: 'sub-' + (groups.length + 1),
        key: key,
        merchant: lastReceipt.merchant,
        cadence: lastClass,
        chargeCount: runReceipts.length,
        firstDate: runReceipts[0].date,
        lastDate: lastReceipt.date,
        lastAmount: lastAmount,
        medianGapDays: medianGap,
        nextExpected: addDays(lastReceipt.date, medianGap),
        annualized: annualizedFor(lastClass, lastAmount),
        priceChanged: priceChanged,
        priceChange: priceChanged ? { from: firstAmount, to: lastAmount, pct: Math.round(((lastAmount - firstAmount) / firstAmount) * 1000) / 10 } : null,
        receiptIds: runReceipts.map(function (r) { return r.id; })
      };
      groups.push(group);
    });
    return groups;
  }

  // ---------------------------------------------------------------------------
  // Analysis
  // ---------------------------------------------------------------------------
  function sum(list, fn) { return list.reduce(function (a, x) { return a + (fn(x) || 0); }, 0); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function analyze(inputReceipts, opts) {
    opts = opts || {};
    var refDate = opts.referenceDate || todayISO();
    var receipts = (inputReceipts || []).map(function (r) { return JSON.parse(JSON.stringify(r)); });
    var byId = {};
    receipts.forEach(function (r) {
      byId[r.id] = r;
      r.year = r.date ? +r.date.slice(0, 4) : null;
      r.merchantKey = r.merchantKey || normalizeMerchantKey(r.merchant || '');
      r.category = r.category || detectCategory(r.merchant, r.description, r.rawText || '', { isRefund: r.isRefund, amount: r.amount });
      r.taxCategory = r.taxCategory || mapTaxCategory(r);
      r.isRefund = !!r.isRefund || (typeof r.amount === 'number' && r.amount < 0);
      r.flags = [];
      r.duplicateRole = null;
      r.duplicateGroup = null;
      r.isRecurring = false;
      r.subscription = null;
    });

    // duplicates
    var dupGroups = detectDuplicates(receipts);
    dupGroups.forEach(function (g) {
      g.receiptIds.forEach(function (id, idx) {
        var r = byId[id];
        if (!r) return;
        r.duplicateRole = idx === 0 ? 'primary' : 'duplicate';
        r.duplicateGroup = g.id;
        r.flags.push('duplicate');
      });
    });

    // subscriptions
    var subGroups = detectSubscriptions(receipts);
    subGroups.forEach(function (g) {
      g.receiptIds.forEach(function (id, idx) {
        var r = byId[id];
        if (!r) return;
        r.isRecurring = true;
        r.subscription = {
          groupId: g.id, cadence: g.cadence, annualized: g.annualized,
          merchantAnnualized: g.annualized, nextExpected: g.nextExpected, priceChanged: g.priceChanged
        };
        r.flags.push('subscription');
        if (g.priceChanged && idx > 0) {
          var prev = byId[g.receiptIds[idx - 1]];
          if (prev && r.amount > prev.amount * 1.05) {
            r.priceIncrease = { from: prev.amount, to: r.amount, pct: Math.round(((r.amount - prev.amount) / prev.amount) * 1000) / 10 };
            r.flags.push('price_increase');
          }
        }
      });
    });

    // math mismatch + refund + unverified + deadlines
    receipts.forEach(function (r) {
      if (!r.isRefund && r.subtotal != null && r.tax != null && r.amount != null) {
        var expected = round2(r.subtotal + r.tax);
        var delta = round2(r.amount - expected);
        if (Math.abs(delta) > 0.015) {
          r.mathMismatch = { subtotal: r.subtotal, tax: r.tax, total: r.amount, expected: expected, delta: delta };
          r.flags.push('math_mismatch');
        }
      }
      if (r.isRefund) r.flags.push('refund');
      r.unverified = r.unverified || [];
      if (r.unverified.length) r.flags.push('unverified');
      r.deadline = evalDeadlines(r, refDate);
      if (r.deadline.status === 'soon') r.flags.push('deadline_soon');
      if (r.deadline.status === 'expired') r.flags.push('deadline_expired');
    });

    // years
    var yearMap = {};
    receipts.forEach(function (r) {
      var k = r.year == null ? 'unknown' : String(r.year);
      if (!yearMap[k]) yearMap[k] = { year: r.year == null ? null : r.year, key: k, count: 0, gross: 0, refunds: 0, net: 0, unknownAmountCount: 0 };
      var y = yearMap[k];
      y.count++;
      if (r.amount == null) y.unknownAmountCount++;
      else if (r.amount < 0) y.refunds += Math.abs(r.amount);
      else y.gross += r.amount;
    });
    var years = Object.keys(yearMap).map(function (k) {
      var y = yearMap[k];
      y.gross = round2(y.gross); y.refunds = round2(y.refunds); y.net = round2(y.gross - y.refunds);
      return y;
    }).sort(function (a, b) {
      if (a.year == null) return 1;
      if (b.year == null) return -1;
      return b.year - a.year;
    });

    var netTotal = round2(sum(receipts, function (r) { return r.amount; }));
    var grossTotal = round2(sum(receipts, function (r) { return r.amount != null && r.amount > 0 ? r.amount : 0; }));
    var refundTotal = round2(sum(receipts, function (r) { return r.amount != null && r.amount < 0 ? Math.abs(r.amount) : 0; }));
    var unverified = receipts.filter(function (r) { return r.unverified.length > 0; });
    var mismatches = receipts.filter(function (r) { return r.flags.indexOf('math_mismatch') !== -1; });
    var priceIncreases = receipts.filter(function (r) { return r.flags.indexOf('price_increase') !== -1; });
    var deadlineLists = { soon: [], expired: [], active: [], unknown: [] };
    receipts.forEach(function (r) {
      var st = r.deadline && r.deadline.status ? r.deadline.status : 'unknown';
      (deadlineLists[st] = deadlineLists[st] || []).push(r);
    });
    var categories = {};
    CATEGORIES.forEach(function (c) { categories[c] = { count: 0, total: 0 }; });
    receipts.forEach(function (r) {
      var c = categories[r.category] || (categories[r.category] = { count: 0, total: 0 });
      c.count++;
      c.total = round2(c.total + (r.amount || 0));
    });

    var subscriptionMerchants = subGroups.length;
    var subscriptionAnnualTotal = round2(sum(subGroups, function (g) { return g.annualized; }));
    var duplicateFlagged = receipts.filter(function (r) { return r.flags.indexOf('duplicate') !== -1; });
    var duplicateAtRisk = round2(sum(dupGroups, function (g) { return g.atRiskAmount; }));

    var summary = {
      referenceDate: refDate,
      totalRecords: receipts.length,
      verifiedRecords: receipts.length - unverified.length,
      unverifiedRecords: unverified.length,
      grossTotal: grossTotal,
      refundTotal: refundTotal,
      netTotal: netTotal,
      byYear: years,
      categories: categories,
      subscriptions: {
        merchantCount: subscriptionMerchants,
        chargeCount: sum(subGroups, function (g) { return g.chargeCount; }),
        annualTotal: subscriptionAnnualTotal,
        groups: subGroups
      },
      duplicates: {
        groupCount: dupGroups.length,
        flaggedCount: duplicateFlagged.length,
        atRiskAmount: duplicateAtRisk,
        groups: dupGroups
      },
      mismatches: { count: mismatches.length, items: mismatches.map(function (r) { return r.id; }) },
      priceIncreases: { count: priceIncreases.length, items: priceIncreases.map(function (r) { return r.id; }) },
      deadlines: {
        soon: deadlineLists.soon.map(function (r) { return r.id; }),
        expired: deadlineLists.expired.map(function (r) { return r.id; }),
        active: deadlineLists.active.map(function (r) { return r.id; }),
        unknown: deadlineLists.unknown.map(function (r) { return r.id; })
      },
      nonUsdCount: receipts.filter(function (r) { return r.currency && r.currency !== 'USD'; }).length
    };

    return {
      ruleVersion: RULE_VERSION,
      referenceDate: refDate,
      receipts: receipts,
      years: years,
      summary: summary
    };
  }

  // ---------------------------------------------------------------------------
  // CSV / audit JSON (general exports)
  // ---------------------------------------------------------------------------
  function csvEscape(v) {
    if (v == null) return '';
    var s = String(v);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function toCSV(analysis, opts) {
    opts = opts || {};
    var year = opts.year != null ? String(opts.year) : null;
    var rows = analysis.receipts.filter(function (r) {
      if (!year || year === 'all') return true;
      if (year === 'unknown') return r.year == null;
      return String(r.year) === year;
    }).slice().sort(function (a, b) {
      if (!a.date && !b.date) return a.id < b.id ? -1 : 1;
      if (!a.date) return 1;
      if (!b.date) return -1;
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return a.id < b.id ? -1 : 1;
    });
    var header = ['Date', 'Year', 'Merchant', 'Description', 'Category', 'Amount', 'Currency', 'Order ID', 'Flags', 'Subscription Cadence', 'Annualized Estimate', 'Return/Deadline Due', 'Deadline Status', 'Subtotal', 'Tax', 'Unverified Fields', 'Source'];
    var lines = [header.map(csvEscape).join(',')];
    rows.forEach(function (r) {
      lines.push([
        r.date || '', r.year == null ? '' : r.year, r.merchant || '', r.description || '',
        r.category, r.amount == null ? '' : r.amount.toFixed(2), r.currency || 'USD', r.orderId || '',
        r.flags.join(';'), r.isRecurring && r.subscription ? r.subscription.cadence : '',
        r.isRecurring && r.subscription ? r.subscription.annualized.toFixed(2) : '',
        r.deadline && r.deadline.dueDate ? r.deadline.dueDate : '',
        r.deadline ? r.deadline.status : 'unknown',
        r.subtotal == null ? '' : r.subtotal.toFixed(2), r.tax == null ? '' : r.tax.toFixed(2),
        (r.unverified || []).join(';'), r.sourceName || r.source || ''
      ].map(csvEscape).join(','));
    });
    return '\ufeff' + lines.join('\n') + '\n';
  }

  function compactReceipt(r) {
    return {
      id: r.id, date: r.date, year: r.year, merchant: r.merchant, description: r.description,
      amount: r.amount, currency: r.currency, category: r.category, orderId: r.orderId,
      flags: r.flags, isRecurring: r.isRecurring, subscription: r.subscription,
      deadline: r.deadline ? { status: r.deadline.status, kind: r.deadline.kind, dueDate: r.deadline.dueDate, daysLeft: r.deadline.daysLeft } : null,
      taxCategory: r.taxCategory, unverified: r.unverified, sourceName: r.sourceName || r.source
    };
  }

  function buildAuditJSON(analysis, opts) {
    opts = opts || {};
    var compact = analysis.receipts.map(compactReceipt).sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    var hash = sha256Hex(canonicalJSON(compact));
    var s = analysis.summary;
    return {
      schema: SCHEMA_VERSION,
      tool: 'Receipt Ledger (hidden-receipt-mvp)',
      ruleVersion: analysis.ruleVersion || RULE_VERSION,
      generatedAt: opts.generatedAt || null,
      referenceDate: analysis.referenceDate,
      currency: 'USD',
      counts: {
        records: s.totalRecords,
        verified: s.verifiedRecords,
        unverified: s.unverifiedRecords,
        subscriptionMerchants: s.subscriptions.merchantCount,
        subscriptionCharges: s.subscriptions.chargeCount,
        duplicateGroups: s.duplicates.groupCount,
        duplicateFlagged: s.duplicates.flaggedCount,
        mathMismatches: s.mismatches.count,
        priceIncreases: s.priceIncreases.count,
        deadlinesSoon: s.deadlines.soon.length,
        deadlinesExpired: s.deadlines.expired.length
      },
      totals: {
        gross: s.grossTotal, refunds: s.refundTotal, net: s.netTotal,
        subscriptionAnnualEstimate: s.subscriptions.annualTotal,
        duplicateAtRisk: s.duplicates.atRiskAmount,
        byYear: s.byYear.map(function (y) { return { year: y.year, count: y.count, gross: y.gross, refunds: y.refunds, net: y.net }; })
      },
      unverified: analysis.receipts.filter(function (r) { return r.unverified.length; }).map(function (r) {
        return { id: r.id, merchant: r.merchant, missing: r.unverified };
      }),
      receipts: compact,
      hash: { algorithm: 'SHA-256', canonicalization: 'sorted-keys JSON of receipts[]', value: hash }
    };
  }

  // ---------------------------------------------------------------------------
  // Tax Evidence Packet (Schedule C reference mapping)
  // ---------------------------------------------------------------------------
  function defaultEvidenceStatus(r) {
    if (r.duplicateRole === 'duplicate') return 'duplicate_excluded';
    if (r.unverified && r.unverified.length) return 'missing';
    return 'complete';
  }

  function resolveOverrides(receipt, overrides) {
    var o = (overrides && overrides[receipt.id]) || {};
    var taxCategory = TAX_CATEGORIES.indexOf(o.taxCategory) !== -1 ? o.taxCategory : (receipt.taxCategory || mapTaxCategory(receipt));
    var evidenceStatus = EVIDENCE_STATUSES.indexOf(o.evidenceStatus) !== -1 ? o.evidenceStatus : defaultEvidenceStatus(receipt);
    var memo = typeof o.memo === 'string' ? o.memo : '';
    return { taxCategory: taxCategory, evidenceStatus: evidenceStatus, memo: memo };
  }

  var EXCLUDED_STATUSES = { duplicate_excluded: 1, personal_excluded: 1 };

  function buildTaxPacket(analysis, opts) {
    opts = opts || {};
    var year = opts.year != null ? String(opts.year) : 'all';
    var overrides = opts.overrides || {};
    var selected = analysis.receipts.filter(function (r) {
      if (year === 'all') return true;
      if (year === 'unknown') return r.year == null;
      return String(r.year) === year;
    }).slice().sort(function (a, b) {
      if (!a.date && !b.date) return a.id < b.id ? -1 : 1;
      if (!a.date) return 1;
      if (!b.date) return -1;
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return a.id < b.id ? -1 : 1;
    });

    var rows = selected.map(function (r, idx) {
      var eff = resolveOverrides(r, overrides);
      var statusExcluded = !!EXCLUDED_STATUSES[eff.evidenceStatus];
      var catExcluded = eff.taxCategory === 'refund_return' || eff.taxCategory === 'personal_exclude';
      var isRefundRow = !!r.isRefund || (typeof r.amount === 'number' && r.amount < 0) || eff.taxCategory === 'refund_return';
      var included = !statusExcluded && !catExcluded && r.amount != null && r.amount > 0;
      return {
        index: idx + 1,
        id: r.id,
        date: r.date,
        year: r.year,
        merchant: r.merchant || '',
        description: r.description || '',
        orderId: r.orderId || null,
        amount: r.amount,
        currency: r.currency || 'USD',
        taxCategory: eff.taxCategory,
        taxCategoryAuto: r.taxCategory || mapTaxCategory(r),
        evidenceStatus: eff.evidenceStatus,
        evidenceStatusDefault: defaultEvidenceStatus(r),
        overridden: !!(overrides[r.id] && (overrides[r.id].taxCategory || overrides[r.id].evidenceStatus || (overrides[r.id].memo != null && overrides[r.id].memo !== ''))),
        memo: eff.memo,
        included: included,
        isRefund: isRefundRow,
        flags: r.flags.slice(),
        duplicateRole: r.duplicateRole,
        unverified: (r.unverified || []).slice(),
        deadlineStatus: r.deadline ? r.deadline.status : 'unknown',
        sourceName: r.sourceName || r.source || ''
      };
    });

    var includedRows = rows.filter(function (x) { return x.included; });
    var includedAmount = round2(sum(includedRows, function (x) { return x.amount; }));
    var excludedRows = rows.filter(function (x) { return !x.included; });
    var excludedAmount = round2(sum(excludedRows, function (x) { return x.amount != null ? Math.abs(x.amount) : 0; }));
    var refundAmount = round2(sum(rows.filter(function (x) { return x.isRefund; }), function (x) { return x.amount != null ? Math.abs(x.amount) : 0; }));

    var duplicateWarnings = rows.filter(function (x) { return x.duplicateRole === 'duplicate' && x.evidenceStatus !== 'duplicate_excluded'; });
    var needsReview = rows.filter(function (x) {
      if (x.evidenceStatus === 'duplicate_excluded' || x.evidenceStatus === 'personal_excluded') return false;
      return x.evidenceStatus === 'missing' || x.taxCategory === 'needs_review' || x.unverified.length > 0;
    });

    var byCategory = TAX_CATEGORIES.map(function (key) {
      var list = rows.filter(function (x) { return x.taxCategory === key; });
      var inc = list.filter(function (x) { return x.included; });
      return {
        key: key,
        count: list.length,
        includedCount: inc.length,
        includedAmount: round2(sum(inc, function (x) { return x.amount; })),
        totalAmount: round2(sum(list, function (x) { return x.amount != null ? Math.abs(x.amount) : 0; }))
      };
    });

    var counts = {
      totalCount: rows.length,
      includedCount: includedRows.length,
      excludedCount: excludedRows.length,
      duplicateFlagged: rows.filter(function (x) { return x.flags.indexOf('duplicate') !== -1; }).length,
      duplicateWarnings: duplicateWarnings.length,
      needsReviewCount: needsReview.length,
      unclassifiedCount: rows.filter(function (x) { return x.taxCategory === 'needs_review'; }).length,
      missingStatusCount: rows.filter(function (x) { return x.evidenceStatus === 'missing'; }).length,
      refundCount: rows.filter(function (x) { return x.isRefund; }).length
    };
    var totals = {
      includedAmount: includedAmount,
      excludedAmount: excludedAmount,
      refundAmount: refundAmount,
      totalGross: round2(sum(rows.filter(function (x) { return x.amount != null && x.amount > 0; }), function (x) { return x.amount; }))
    };
    var ready = rows.length > 0 && counts.needsReviewCount === 0 && counts.duplicateWarnings === 0 && counts.missingStatusCount === 0;
    var hashInput = rows.map(function (x) {
      return { index: x.index, id: x.id, date: x.date, merchant: x.merchant, amount: x.amount, taxCategory: x.taxCategory, evidenceStatus: x.evidenceStatus, memo: x.memo, included: x.included };
    });
    var hash = sha256Hex(canonicalJSON({ year: year, rows: hashInput }));

    return {
      schema: TAX_PACKET_SCHEMA,
      ruleVersion: RULE_VERSION,
      referenceDate: analysis.referenceDate,
      generatedAt: opts.generatedAt || null,
      year: year,
      rows: rows,
      counts: counts,
      totals: totals,
      byCategory: byCategory,
      duplicateWarnings: duplicateWarnings.map(function (x) { return { index: x.index, id: x.id, date: x.date, merchant: x.merchant, amount: x.amount, evidenceStatus: x.evidenceStatus }; }),
      needsReview: needsReview.map(function (x) { return { index: x.index, id: x.id, date: x.date, merchant: x.merchant, amount: x.amount, reasons: needsReviewReasons(x) }; }),
      readiness: { ready: ready, needsReviewCount: counts.needsReviewCount, duplicateWarnings: counts.duplicateWarnings },
      hash: { algorithm: 'SHA-256', canonicalization: 'sorted-keys JSON of {year, rows[]}', value: hash }
    };
  }

  function needsReviewReasons(x) {
    var reasons = [];
    if (x.taxCategory === 'needs_review') reasons.push('tax_category_needs_review');
    if (x.evidenceStatus === 'missing') reasons.push('evidence_missing');
    if (x.unverified && x.unverified.length) reasons.push('unverified_fields:' + x.unverified.join('|'));
    return reasons;
  }

  function taxPacketCSV(packet, opts) {
    opts = opts || {};
    var lang = LABELS.tax[opts.lang] ? opts.lang : 'en';
    var header = ['No', 'Date', 'Merchant', 'Description', 'Order ID', 'Amount', 'Currency', 'Tax Category', 'Tax Category Label', 'Evidence Status', 'Evidence Status Label', 'Memo', 'Included In Total', 'Flags', 'Duplicate Role', 'Unverified Fields', 'Source'];
    var lines = [header.map(csvEscape).join(',')];
    packet.rows.forEach(function (r) {
      lines.push([
        r.index, r.date || '', r.merchant, r.description, r.orderId || '',
        r.amount == null ? '' : r.amount.toFixed(2), r.currency,
        r.taxCategory, LABELS.tax[lang][r.taxCategory] || r.taxCategory,
        r.evidenceStatus, LABELS.status[lang][r.evidenceStatus] || r.evidenceStatus,
        r.memo || '', r.included ? 'yes' : 'no', r.flags.join(';'), r.duplicateRole || '',
        (r.unverified || []).join(';'), r.sourceName || ''
      ].map(csvEscape).join(','));
    });
    return '\ufeff' + lines.join('\n') + '\n';
  }

  function taxPacketJSON(packet, opts) {
    opts = opts || {};
    return {
      schema: TAX_PACKET_SCHEMA,
      tool: 'Receipt Ledger (hidden-receipt-mvp)',
      ruleVersion: packet.ruleVersion || RULE_VERSION,
      generatedAt: opts.generatedAt || packet.generatedAt || null,
      referenceDate: packet.referenceDate,
      year: packet.year,
      disclaimer: 'General information only. Not tax, legal, or accounting advice. Verify with the IRS/TAS or a qualified tax professional (CPA/EA/LITC) before filing or submitting.',
      preparation: { taxpayerFieldsIncluded: false, note: 'Taxpayer name / case number fields are intentionally left blank and are not part of this export.' },
      counts: packet.counts,
      totals: packet.totals,
      byCategory: packet.byCategory.map(function (c) {
        return { key: c.key, label: c.key, count: c.count, includedCount: c.includedCount, includedAmount: c.includedAmount, totalAmount: c.totalAmount };
      }),
      duplicateWarnings: packet.duplicateWarnings,
      needsReview: packet.needsReview,
      readiness: packet.readiness,
      rows: packet.rows.map(function (r) {
        return {
          index: r.index, id: r.id, date: r.date, year: r.year, merchant: r.merchant, description: r.description,
          orderId: r.orderId, amount: r.amount, currency: r.currency, taxCategory: r.taxCategory,
          evidenceStatus: r.evidenceStatus, memo: r.memo, included: r.included, isRefund: r.isRefund,
          flags: r.flags, duplicateRole: r.duplicateRole, unverified: r.unverified, sourceName: r.sourceName
        };
      }),
      audit: { algorithm: 'SHA-256', canonicalization: packet.hash.canonicalization, value: packet.hash.value }
    };
  }

  // ---------------------------------------------------------------------------
  // TAS checklist state (pure serialization helpers)
  // ---------------------------------------------------------------------------
  function defaultTasState() { return { version: TAS_STATE_VERSION, checked: {} }; }

  function normalizeTasState(state) {
    var clean = {};
    if (state && state.checked && typeof state.checked === 'object') {
      Object.keys(state.checked).sort().forEach(function (k) { if (state.checked[k]) clean[k] = true; });
    }
    return { version: TAS_STATE_VERSION, checked: clean };
  }

  function toggleTasItem(state, itemId) {
    var base = normalizeTasState(state);
    var checked = {};
    Object.keys(base.checked).forEach(function (k) { checked[k] = true; });
    if (checked[itemId]) delete checked[itemId]; else checked[itemId] = true;
    return normalizeTasState({ checked: checked });
  }

  function serializeTasState(state) { return canonicalJSON(normalizeTasState(state)); }

  function deserializeTasState(text) {
    if (!text) return defaultTasState();
    try {
      var o = JSON.parse(text);
      if (!o || o.version !== TAS_STATE_VERSION || typeof o.checked !== 'object') return defaultTasState();
      return normalizeTasState(o);
    } catch (e) { return defaultTasState(); }
  }

  function tasProgress(state, steps) {
    var base = normalizeTasState(state);
    var total = 0, done = 0;
    var byStep = {};
    (steps || []).forEach(function (step) {
      var items = step.items || [];
      var sTotal = items.length;
      var sDone = items.filter(function (it) { return !!base.checked[it.id]; }).length;
      byStep[step.id] = { done: sDone, total: sTotal, pct: sTotal ? Math.round((sDone / sTotal) * 100) : 0 };
      total += sTotal;
      done += sDone;
    });
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0, byStep: byStep, complete: total > 0 && done === total };
  }

  // ---------------------------------------------------------------------------
  // Overrides (tax category / evidence status / memo) serialization
  // ---------------------------------------------------------------------------
  function normalizeOverrides(map) {
    var out = {};
    if (map && typeof map === 'object') {
      Object.keys(map).sort().forEach(function (id) {
        var o = map[id];
        if (!o || typeof o !== 'object') return;
        var item = {};
        if (TAX_CATEGORIES.indexOf(o.taxCategory) !== -1) item.taxCategory = o.taxCategory;
        if (EVIDENCE_STATUSES.indexOf(o.evidenceStatus) !== -1) item.evidenceStatus = o.evidenceStatus;
        if (typeof o.memo === 'string' && o.memo.length) item.memo = o.memo.slice(0, 300);
        if (Object.keys(item).length) out[id] = item;
      });
    }
    return out;
  }

  function serializeOverrides(map) { return canonicalJSON({ version: 1, items: normalizeOverrides(map) }); }

  function deserializeOverrides(text) {
    if (!text) return {};
    try {
      var o = JSON.parse(text);
      if (!o || o.version !== 1 || !o.items) return {};
      return normalizeOverrides(o.items);
    } catch (e) { return {}; }
  }

  // ---------------------------------------------------------------------------
  // Exports
  // ---------------------------------------------------------------------------
  return {
    RULE_VERSION: RULE_VERSION,
    SCHEMA_VERSION: SCHEMA_VERSION,
    TAX_PACKET_SCHEMA: TAX_PACKET_SCHEMA,
    TAS_STATE_VERSION: TAS_STATE_VERSION,
    CATEGORIES: CATEGORIES,
    TAX_CATEGORIES: TAX_CATEGORIES,
    EVIDENCE_STATUSES: EVIDENCE_STATUSES,
    LABELS: LABELS,
    // dates
    todayISO: todayISO, addDays: addDays, addMonths: addMonths, diffDays: diffDays,
    parseDate: parseDate, findDate: findDate,
    // text & files
    sanitizeText: sanitizeText, stripHtml: stripHtml, decodeEntities: decodeEntities,
    parseEml: parseEml, parseCsvRows: parseCsvRows, mapCsvHeader: mapCsvHeader,
    // money
    detectCurrency: detectCurrency, parseMoney: parseMoney, parseMoneyValue: parseMoneyValue,
    parseAmountBlock: parseAmountBlock,
    // parsing
    normalizeMerchantKey: normalizeMerchantKey, detectCategory: detectCategory, mapTaxCategory: mapTaxCategory,
    extractReturnInfo: extractReturnInfo, extractOrderId: extractOrderId,
    parseDocument: parseDocument, parseCSV: parseCSV, parseBatch: parseBatch, guessFormat: guessFormat,
    // analysis
    evalDeadlines: evalDeadlines, detectDuplicates: detectDuplicates, detectSubscriptions: detectSubscriptions,
    analyze: analyze, classifyGap: classifyGap, annualizedFor: annualizedFor,
    // exports
    toCSV: toCSV, buildAuditJSON: buildAuditJSON, csvEscape: csvEscape,
    compactReceipt: compactReceipt,
    // tax packet
    defaultEvidenceStatus: defaultEvidenceStatus, resolveOverrides: resolveOverrides,
    buildTaxPacket: buildTaxPacket, taxPacketCSV: taxPacketCSV, taxPacketJSON: taxPacketJSON,
    // tas state
    defaultTasState: defaultTasState, toggleTasItem: toggleTasItem, serializeTasState: serializeTasState,
    deserializeTasState: deserializeTasState, tasProgress: tasProgress,
    // overrides
    normalizeOverrides: normalizeOverrides, serializeOverrides: serializeOverrides, deserializeOverrides: deserializeOverrides,
    // hashing
    sha256Hex: sha256Hex, canonicalJSON: canonicalJSON, canonicalize: canonicalize
  };
});
