/* Utilidades: cores, datas, horas, aleatório com semente */
(function () {
  const U = {};

  U.rng = function (seed) {
    let a = seed | 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  U.hex2rgb = function (h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  U.rgb2hex = function (r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  };
  U.rgb2hsl = function (r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (mx + mn) / 2;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s * 100, l * 100];
  };
  U.hsl = function (h, s, l, a) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const k = (n) => (n + h / 30) % 12;
    const aa = s * Math.min(l, 1 - l);
    const f = (n) => l - aa * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const hex = U.rgb2hex(f(0) * 255, f(8) * 255, f(4) * 255);
    if (a === undefined) return hex;
    const [r, g, b] = U.hex2rgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  };
  U.rgba = function (hex, a) {
    const [r, g, b] = U.hex2rgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  };
  U.mix = function (a, b, t) {
    const A = U.hex2rgb(a), B = U.hex2rgb(b);
    return U.rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  };

  /* contraste entre duas cores (1 a 21) e ajuste automático até ficar legível */
  U.lum = function (hex) {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const [r, g, b] = U.hex2rgb(hex);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  U.contraste = function (a, b) {
    const x = U.lum(a), y = U.lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  /* escurece ou clareia a cor, mantendo o tom, até atingir o contraste pedido sobre o fundo */
  U.ajusta = function (cor, fundo, alvo) {
    const [h, s, l0] = U.rgb2hsl(...U.hex2rgb(cor));
    const passo = U.lum(fundo) > 0.18 ? -1 : 1;
    let l = l0, out = cor;
    while (U.contraste(out, fundo) < alvo && l > 2 && l < 98) { l += passo; out = U.hsl(h, s, l); }
    return out;
  };

  /* paleta derivada da cor principal escolhida pela pessoa */
  U.pal = function (main) {
    const [h, s, l] = U.rgb2hsl(...U.hex2rgb(main));
    const S = Math.max(s, 8);
    const p = {
      main, h, s, l,
      deep: U.hsl(h, Math.min(S, 80), 7),
      dark: U.hsl(h, Math.min(S, 85), 14),
      mid: U.hsl(h, S, 30),
      base: U.hsl(h, S, 45),
      vivid: U.hsl(h, Math.max(S, 85), 55),
      soft: U.hsl(h, Math.min(100, S), 76),
      pale: U.hsl(h, Math.min(S, 55), 92),
      warm: U.hsl(h + 28, Math.max(S, 75), 55),
      gold: U.hsl(h + 35, 90, 62),
      cool: U.hsl(h - 28, Math.max(S, 60), 50),
      comp: U.hsl(h + 180, Math.max(S, 60), 50),
      hsl: (dh, ss, ll, a) => U.hsl(h + dh, ss, ll, a),
    };
    return p;
  };

  const MESES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
  const DIAS = ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'];
  const DIAS_FULL = ['DOMINGO', 'SEGUNDA-FEIRA', 'TERÇA-FEIRA', 'QUARTA-FEIRA', 'QUINTA-FEIRA', 'SEXTA-FEIRA', 'SÁBADO'];

  U.dateInfo = function (iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    const now = new Date();
    const y = m ? +m[1] : now.getFullYear();
    const mo = m ? +m[2] - 1 : now.getMonth();
    const d = m ? +m[3] : now.getDate();
    const dt = new Date(y, mo, d);
    const wdi = dt.getDay();
    const mn = MESES[mo];
    return {
      d: String(d), dd: String(d).padStart(2, '0'), mm: String(mo + 1).padStart(2, '0'),
      mon: mn.slice(0, 3), month: mn, wd: DIAS[wdi], wdFull: DIAS_FULL[wdi], wdShort: DIAS[wdi].slice(0, 3),
      year: String(y), yy: String(y).slice(2),
    };
  };

  U.iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  U.hoje = function () { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const DIA_NUM = { dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6 };
  /* próxima data de um dia da semana ('dom', 'qua'...) ou de uma festa ('natal', 'virada') */
  U.proxima = function (quando) {
    const n = U.hoje();
    const festa = { natal: [11, 24], virada: [11, 31] }[quando];
    if (festa) {
      let d = new Date(n.getFullYear(), festa[0], festa[1]);
      if (d < n) d = new Date(n.getFullYear() + 1, festa[0], festa[1]);
      return U.iso(d);
    }
    const alvo = DIA_NUM[quando] == null ? 0 : DIA_NUM[quando];
    let falta = (alvo - n.getDay() + 7) % 7;
    if (!falta && new Date().getHours() >= 18) falta = 7; // já passou do culto de hoje
    n.setDate(n.getDate() + falta);
    return U.iso(n);
  };
  U.nextSunday = () => U.proxima('dom');

  /* '19:30' -> '19H30' ; '19:00' -> '19H' */
  U.timeFmt = function (t) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(t || '');
    if (!m) return '';
    const h = String(+m[1]);
    return m[2] === '00' ? h + 'H' : h + 'H' + m[2];
  };

  U.cap = function (s) {
    return String(s).toLowerCase().replace(/(^|\s|-)(\S)/g, (a, b, c) => b + c.toUpperCase());
  };

  window.U = U;
})();
