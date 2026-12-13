/* ==========================================================================
   Lãnh đạo Linh hoạt · Xuất PDF A4 (jsPDF + font Be Vietnam Pro nhúng sẵn)
   Chạy hoàn toàn trong trình duyệt, không cần server.
   ========================================================================== */
(function (W) {
'use strict';

var NAVY = [16, 47, 93], NAVY_D = [10, 29, 60], MUTED = [91, 107, 130],
    LINE = [219, 227, 238], SOFT = [238, 244, 252], INK = [15, 23, 42];
var DCOL = { D1:[232,64,58], D2:[240,128,48], D3:[245,195,59], D4:[140,198,63] };

var M = { l:16, r:16, t:20, b:18 }, W_PT = 210, H_PT = 297;
var CW = W_PT - M.l - M.r;

/* thay những ký tự không có trong bộ font rút gọn, tránh lỗi khi dựng PDF */
var SAFE = { '\u2610':'[  ]', '\u2611':'[x]', '\u2612':'[x]', '\u2705':'[x]', '\u25A1':'[  ]',
             '\u2018':"'", '\u2019':"'", '\u201A':"'", '\u2039':'<', '\u203A':'>',
             '\u2043':'-', '\u2027':'\u00B7', '\u2B1C':'[  ]', '\uFE0F':'',
             '\u2192':'\u2013>', '\u2190':'<\u2013', '\u2794':'\u2013>', '\u21D2':'=>',
             '\u2713':'v', '\u2714':'v', '\u25CF':'\u00B7', '\u2022':'\u00B7' };
function safe(str){
  return String(str == null ? '' : str).replace(
    /[\u2018\u2019\u201A\u2039\u203A\u2043\u2027\u25A1\u25CF\u2022\u2610-\u2612\u2705\u2713\u2714\u2B1C\uFE0F\u2190\u2192\u21D2\u2794]/g,
    function(c){ return SAFE[c] != null ? SAFE[c] : ''; });
}

function mk(){
  var doc = new W.jspdf.jsPDF({ unit:'mm', format:'a4', compress:true });
  doc.setFont('BeVietnamPro','normal');
  return doc;
}

function Ctx(doc, t){ this.doc = doc; this.y = M.t; this.page = 1; this.t = t; }

Ctx.prototype.room = function(h){
  if (this.y + h > H_PT - M.b){ this.footer(); this.doc.addPage(); this.page++; this.y = M.t; return true; }
  return false;
};
Ctx.prototype.footer = function(){
  var d = this.doc;
  d.setDrawColor(LINE[0],LINE[1],LINE[2]); d.setLineWidth(.2);
  d.line(M.l, H_PT - M.b + 4, W_PT - M.r, H_PT - M.b + 4);
  d.setFont('BeVietnamPro','normal'); d.setFontSize(7.5); d.setTextColor(MUTED[0],MUTED[1],MUTED[2]);
  d.text(this.t.pdf.footer, M.l, H_PT - M.b + 9);
  d.text(this.t.pdf.page + ' ' + this.page, W_PT - M.r, H_PT - M.b + 9, { align:'right' });
};

Ctx.prototype.text = function(str, opt){
  opt = opt || {};
  var d = this.doc, size = opt.size || 9.5, style = opt.style || 'normal',
      col = opt.color || INK, x = opt.x != null ? opt.x : M.l,
      w = opt.w || (CW - (x - M.l)), lh = opt.lh || (size * .42 + 1.2);
  d.setFont('BeVietnamPro', style); d.setFontSize(size);
  d.setTextColor(col[0], col[1], col[2]);
  var lines = d.splitTextToSize(safe(str), w);
  for (var i = 0; i < lines.length; i++){
    if (this.room(lh)) { /* trang mới */ }
    d.text(lines[i], x, this.y + size * .35);
    this.y += lh;
  }
  if (opt.gap) this.y += opt.gap;
  return this;
};

Ctx.prototype.header = function(o){
  var d = this.doc;
  d.setFillColor(NAVY_D[0],NAVY_D[1],NAVY_D[2]);
  d.rect(0, 0, W_PT, 26, 'F');
  d.setFont('BeVietnamPro','bold'); d.setFontSize(13); d.setTextColor(255,255,255);
  d.text(safe(o.title), M.l, 12);
  d.setFont('BeVietnamPro','normal'); d.setFontSize(8.5); d.setTextColor(143,180,226);
  d.text(safe(o.subtitle || ''), M.l, 18.5);
  if (o.badge){
    var c = DCOL[o.badge] || [46,105,189], bw = 22;
    d.setFillColor(c[0],c[1],c[2]);
    d.roundedRect(W_PT - M.r - bw, 7, bw, 12, 2.5, 2.5, 'F');
    d.setFont('BeVietnamPro','bold'); d.setFontSize(10); d.setTextColor(26,26,26);
    d.text(o.badge, W_PT - M.r - bw/2, 15, { align:'center' });
  }
  this.y = 34;
  return this;
};

Ctx.prototype.meta = function(rows){
  var d = this.doc, vis = rows.filter(function(r){ return r[1] && String(r[1]).trim(); });
  if (!vis.length) return this;
  var h = vis.length * 5.2 + 4;
  this.room(h);
  d.setFillColor(SOFT[0],SOFT[1],SOFT[2]);
  d.roundedRect(M.l, this.y, CW, h, 2, 2, 'F');
  var yy = this.y + 5.5;
  vis.forEach(function(r){
    d.setFont('BeVietnamPro','bold'); d.setFontSize(8); d.setTextColor(NAVY[0],NAVY[1],NAVY[2]);
    d.text(safe(r[0]) + ':', M.l + 4, yy);
    d.setFont('BeVietnamPro','normal'); d.setTextColor(INK[0],INK[1],INK[2]);
    var txt = d.splitTextToSize(safe(r[1]), CW - 42)[0];
    d.text(txt, M.l + 32, yy);
    yy += 5.2;
  });
  this.y += h + 5;
  return this;
};

Ctx.prototype.h2 = function(txt, letter){
  this.room(12);
  var d = this.doc, x = M.l;
  if (letter){
    d.setFillColor(NAVY[0],NAVY[1],NAVY[2]);
    d.roundedRect(M.l, this.y - 1, 7, 7, 1.6, 1.6, 'F');
    d.setFont('BeVietnamPro','bold'); d.setFontSize(7.5); d.setTextColor(255,255,255);
    d.text(letter, M.l + 3.5, this.y + 3.7, { align:'center' });
    x = M.l + 10;
  }
  d.setFont('BeVietnamPro','bold'); d.setFontSize(10.5); d.setTextColor(NAVY_D[0],NAVY_D[1],NAVY_D[2]);
  d.text(txt, x, this.y + 3.7);
  this.y += 9;
  return this;
};

Ctx.prototype.cap = function(txt){
  if (!txt) return this;
  this.text(txt.toUpperCase(), { size:7.2, style:'bold', color:[46,105,189], x:M.l + 10, gap:1.2 });
  return this;
};

/* hai cột: hành vi lãnh đạo | phải nói gì */
Ctx.prototype.kv = function(rows){
  var d = this.doc, kx = M.l + 10, kw = 42, vx = kx + kw + 4, vw = W_PT - M.r - vx;
  rows.forEach(function(r){
    var kl = d.splitTextToSize(safe(r[0]), kw), vl = d.splitTextToSize(safe(r[1]), vw);
    var h = Math.max(kl.length, vl.length) * 4.1 + 2.6;
    this.room(h);
    d.setDrawColor(238,242,247); d.setLineWidth(.2);
    d.line(kx, this.y - .8, W_PT - M.r, this.y - .8);
    d.setFont('BeVietnamPro','bold'); d.setFontSize(7.6); d.setTextColor(MUTED[0],MUTED[1],MUTED[2]);
    kl.forEach(function(l,i){ d.text(l, kx, this.y + 3 + i*4.1); }, this);
    d.setFont('BeVietnamPro','normal'); d.setFontSize(9); d.setTextColor(INK[0],INK[1],INK[2]);
    vl.forEach(function(l,i){ d.text(l, vx, this.y + 3 + i*4.1); }, this);
    this.y += h;
  }, this);
  this.y += 3;
  return this;
};

Ctx.prototype.bullets = function(items, opt){
  opt = opt || {};
  var d = this.doc, x = (opt.x != null ? opt.x : M.l) + 4, w = W_PT - M.r - x;
  items.forEach(function(it){
    var lines = d.splitTextToSize(safe(it), w);
    this.room(lines.length * 4.3 + 1);
    d.setFillColor(143,180,226);
    d.circle(x - 2.6, this.y + 1.9, .8, 'F');
    d.setFont('BeVietnamPro','normal'); d.setFontSize(9); d.setTextColor(INK[0],INK[1],INK[2]);
    lines.forEach(function(l,i){ d.text(l, x, this.y + 3 + i*4.3); }, this);
    this.y += lines.length * 4.3 + 1;
  }, this);
  this.y += 2.5;
  return this;
};

Ctx.prototype.box = function(title, lines, tone){
  var d = this.doc, pad = 4, w = CW;
  d.setFont('BeVietnamPro','normal'); d.setFontSize(8.6);
  var all = []; lines.forEach(function(l){ all = all.concat(d.splitTextToSize(safe(l), w - pad*2)); });
  var h = all.length * 4.1 + (title ? 6 : 0) + pad*2;
  this.room(h + 3);
  var bg = tone === 'dark' ? NAVY_D : SOFT;
  d.setFillColor(bg[0],bg[1],bg[2]);
  d.roundedRect(M.l, this.y, w, h, 2.5, 2.5, 'F');
  var yy = this.y + pad + 3;
  if (title){
    d.setFont('BeVietnamPro','bold'); d.setFontSize(8.4);
    d.setTextColor.apply(d, tone === 'dark' ? [255,255,255] : NAVY);
    d.text(safe(title), M.l + pad, yy); yy += 6;
  }
  d.setFont('BeVietnamPro','normal'); d.setFontSize(8.6);
  d.setTextColor.apply(d, tone === 'dark' ? [219,232,247] : [INK[0],INK[1],INK[2]]);
  all.forEach(function(l){ d.text(l, M.l + pad, yy); yy += 4.1; });
  this.y += h + 5;
  return this;
};

Ctx.prototype.fillRow = function(label, n){
  var d = this.doc;
  n = n || 2;
  this.room(n * 7 + 6);
  d.setFont('BeVietnamPro','bold'); d.setFontSize(8); d.setTextColor(MUTED[0],MUTED[1],MUTED[2]);
  d.text(safe(label), M.l, this.y + 3);
  this.y += 6;
  d.setDrawColor(LINE[0],LINE[1],LINE[2]); d.setLineWidth(.25);
  for (var i = 0; i < n; i++){ d.line(M.l, this.y + 4, W_PT - M.r, this.y + 4); this.y += 7; }
  this.y += 3;
  return this;
};

Ctx.prototype.save = function(name){
  this.footer();
  this.doc.save(name);
};

/* ---------- API ---------- */
function build(spec, t){
  var ctx = new Ctx(mk(), t);
  ctx.header({ title: spec.title, subtitle: spec.subtitle, badge: spec.badge });
  if (spec.meta) ctx.meta(spec.meta);
  (spec.blocks || []).forEach(function(b){
    if (!b) return;
    switch (b.type){
      case 'h':       ctx.h2(b.text, b.letter); break;
      case 'cap':     ctx.cap(b.text); break;
      case 'p':       ctx.text(b.text, { size:9.2, gap:2.5 }); break;
      case 'note':    ctx.text(b.text, { size:8.2, color:MUTED, gap:3 }); break;
      case 'kv':      ctx.kv(b.rows); break;
      case 'bullets': ctx.bullets(b.items, b); break;
      case 'box':     ctx.box(b.title, b.lines, b.tone); break;
      case 'fill':    ctx.fillRow(b.label, b.rows); break;
      case 'space':   ctx.y += (b.h || 4); break;
    }
  });
  return ctx;
}

function slug(s){
  return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/đ/gi,'d').replace(/[^\w\s-]/g,'').trim().replace(/\s+/g,'-').slice(0,40);
}

W.LDLH_PDF = {
  make: function(spec, t, filename){
    var ctx = build(spec, t);
    var stamp = new Date().toISOString().slice(0,10);
    ctx.save(slug(filename) + '_' + stamp + '.pdf');
  },
  slug: slug
};
})(window);
