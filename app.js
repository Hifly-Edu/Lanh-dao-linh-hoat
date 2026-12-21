/* ==========================================================================
   Lãnh đạo Linh hoạt · giao diện và điều hướng
   ========================================================================== */
(function (W, D) {
'use strict';
var E = W.LDLH_ENGINE, K = W.LDLH_DATA, ST = W.LDLH_STORE;
var S = { lang:'vi', page:'home', diag:null, goal:null, coach:null, coachTab:'', coachDLevel:'D1', coachDMeeting:'m1', review:null, reviewType:'bt1' };

/* ---------- tiện ích DOM ---------- */
function $(s, r){ return (r||D).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r||D).querySelectorAll(s)); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function t(){ return W.LDLH_I18N[S.lang]; }
function val(id){ var e = $('#'+id); return e ? e.value.trim() : ''; }
function blank(v, f){ return (v && v.trim()) ? v.trim() : (f || '(…)'); }

/* ========================================================================
   TRANG CHỦ
   ======================================================================== */
function renderHome(){
  var T = t().home;
  $('#page-home').innerHTML =
    '<div class="hero"><h1>'+esc(T.h1)+'</h1><p>'+esc(T.lede)+'</p></div>' +
    '<h2 style="font-size:1.05rem;margin-bottom:.75rem">'+esc(T.menuTitle)+'</h2>' +
    '<div class="keymenu">' + T.steps.concat([['04', t().nav.review, T.reviewSub]]).map(function(s, i){
      var key = ['goal','diag','coach','review'][i];
      return '<button class="keycard" data-go="'+key+'">' +
        '<span class="n">'+esc(s[0])+'</span>' +
        '<span class="t">'+esc(s[1])+'</span>' +
        '<span class="vi">'+esc(s[2])+'</span>' +
        '<span class="go">'+(S.lang==='vi'?'Mở công cụ →':'Open tool →')+'</span></button>';
    }).join('') + '</div>' +
    '<div class="modelbox"><h2 style="text-align:center;font-size:1.15rem;margin-bottom:.9rem">'+esc(T.modelTitle)+'</h2>' + modelSVG() +
      '<p class="note" style="text-align:center;margin:1rem 0 0">'+esc(T.modelNote)+'</p></div>' +
    '<div class="card summary"><h2>'+esc(T.sumTitle)+'</h2><ul class="ticks">' +
      '<li>'+esc(T.sumPoints[0])+'</li>' +
      '<li>'+esc(T.sumPoints[1])+'<ol class="sumsteps">' +
        T.sumSteps.map(function(x){ return '<li><strong>'+esc(x[0])+'</strong> '+esc(x[1])+'</li>'; }).join('') +
      '</ol></li></ul></div>';
}

/* mô hình Lãnh đạo Linh hoạt — dùng đúng hình gốc, đổi theo ngôn ngữ */
function modelSVG(){
  var vi = S.lang === 'vi';
  var src = W.LDLH_MODEL_IMG
    ? (vi ? W.LDLH_MODEL_IMG.vi : W.LDLH_MODEL_IMG.en)
    : (vi ? 'assets/img/mo-hinh-vi.png' : 'assets/img/mo-hinh-en.png');
  var alt = vi ? 'Mô hình Lãnh đạo Linh hoạt: bốn phong cách lãnh đạo S1–S4 và bốn cấp độ phát triển D1–D4'
               : 'The Agile Leadership Model: four leadership styles S1\u2013S4 and four development levels D1\u2013D4';
  return '<img class="modelimg" src="' + src + '" alt="' + esc(alt) + '" loading="lazy">';
}

/* ---------- ô nhân viên dùng chung (họ tên + phòng ban, chọn từ danh sách hoặc gõ mới) ---------- */
function empFields(p){
  var T = t().emp;
  return '<div class="grid2">' +
    '<div><label class="f" for="'+p+'-emp">'+esc(T.nameLabel)+'</label>' +
      '<input type="text" id="'+p+'-emp" list="dl-emp-names" autocomplete="off" placeholder="'+esc(T.namePh)+'"></div>' +
    '<div><label class="f" for="'+p+'-dept">'+esc(T.deptLabel)+'</label>' +
      '<input type="text" id="'+p+'-dept" list="dl-emp-depts" autocomplete="off" placeholder="'+esc(T.deptPh)+'"></div>' +
    '</div><p class="hint">'+esc(T.hint)+'</p>';
}
function wireEmp(p, onChange){
  var n = $('#'+p+'-emp'), d = $('#'+p+'-dept');
  if (!n) return;
  n.addEventListener('change', function(){
    var e = ST.findEmployee(n.value, '');
    if (e && e.dept && !d.value.trim()) d.value = e.dept;
    if (onChange) onChange();
  });
  d.addEventListener('change', function(){ if (onChange) onChange(); });
}
function refreshLists(){
  var names = $('#dl-emp-names'), depts = $('#dl-emp-depts');
  if (!names){
    names = D.createElement('datalist'); names.id = 'dl-emp-names'; D.body.appendChild(names);
    depts = D.createElement('datalist'); depts.id = 'dl-emp-depts'; D.body.appendChild(depts);
  }
  names.innerHTML = ST.employees().map(function(e){ return '<option value="'+esc(e.name)+'">'+esc(e.dept||'')+'</option>'; }).join('');
  depts.innerHTML = ST.depts().map(function(x){ return '<option value="'+esc(x)+'">'; }).join('');
}
function flash(el, msg, bad){
  if (!el) return;
  el.textContent = msg; el.className = 'flash on' + (bad ? ' bad' : '');
  clearTimeout(el._t); el._t = setTimeout(function(){ el.className = 'flash'; }, 4500);
}
function fmtDate(iso){ try { return new Date(iso).toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB'); } catch(e){ return ''; } }

/* ========================================================================
   1 · THIẾT LẬP MỤC TIÊU
   ======================================================================== */
function renderGoal(){
  var T = t().goal, sm = K.smart[S.lang];
  $('#page-goal').innerHTML =
    head(T.eyebrow, T.h1, T.lede) +
    '<div class="card"><div class="cardhead"><span class="secnum">1</span><div><h2>'+esc(t().emp.title)+'</h2></div></div>' +
      empFields('g') + '</div>' +

    '<div class="card"><div class="cardhead"><span class="secnum">2</span><div>' +
      '<h2>'+esc(T.smartTitle)+'</h2><p class="sub">'+esc(T.smartLede)+'</p></div></div>' +
      '<label class="f" for="g-ctx">'+esc(T.ctxLabel)+'</label>' +
      '<textarea id="g-ctx" rows="2" placeholder="'+esc(T.ctxPh)+'"></textarea>' +
      '<div class="smartform">' + sm.map(function(row, i){
        return '<div class="smartq">' +
          '<div class="smartlt">'+row[0]+'</div>' +
          '<div class="smartbody">' +
            '<div class="smartname">'+esc(row[1])+'</div>' +
            '<div class="smartask">'+esc(row[2])+'</div>' +
            '<input type="text" id="sm-'+row[0]+'" placeholder="'+esc(T.smartPh[i])+'">' +
          '</div></div>';
      }).join('') + '</div>' +
      '<label class="f" for="g-goal">'+esc(T.sentenceLabel)+'</label>' +
      '<textarea id="g-goal" rows="3" placeholder="'+esc(T.sentencePh)+'"></textarea>' +
      '<div class="btnrow">' +
        '<button class="btn ghost" id="g-assemble">'+esc(T.assemble)+'</button>' +
        '<button class="btn" id="g-run">'+esc(T.btnReview)+'</button>' +
        '<button class="btn ghost" id="g-clear">'+esc(T.btnReset)+'</button>' +
        '<button class="btn accent" id="g-save">'+esc(T.btnSave)+'</button></div>' +
      '<div class="flash" id="g-flash"></div></div>' +
    '<div id="g-saved"></div>' +
    '<div class="result" id="g-res"></div>';
  wireEmp('g', paintSavedGoals);
  $('#g-assemble').onclick = assembleGoal;
  $('#g-run').onclick = function(){ if (!val('g-goal')) assembleGoal(true); runGoal(); };
  $('#g-clear').onclick = function(){
    ['S','M','A','R','T'].forEach(function(L){ $('#sm-'+L).value=''; });
    $('#g-goal').value=''; $('#g-ctx').value=''; $('#g-res').className='result'; S.goal=null;
  };
  $('#g-save').onclick = saveGoal;
  paintSavedGoals();
}

function smartVals(){ var v = {}; ['S','M','A','R','T'].forEach(function(k){ v[k] = val('sm-'+k); }); return v; }

/* ghép 5 ô S-M-A-R-T thành một câu mục tiêu */
function assembleGoal(quiet){
  var T = t().goal, L = S.lang === 'en';
  var v = smartVals();
  if (!v.S || !v.T){ if (quiet !== true) alert(T.assembleEmpty); return; }
  var parts = [v.S];
  if (v.M) parts.push((L?'to the standard of ':'đạt mức ') + v.M);
  parts.push((L?'by ':'') + v.T);
  if (v.R) parts.push((L?'so that ':'nhằm ') + v.R);
  if (v.A) parts.push((L?'supported by ':'với sự hỗ trợ của ') + v.A);
  var sentence = parts.join(', ').replace(/\s+,/g, ',') + '.';
  sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  $('#g-goal').value = sentence;
  if (quiet !== true){ $('#g-goal').focus(); $('#g-goal').scrollIntoView({ behavior:'smooth', block:'center' }); }
}

function saveGoal(){
  var T = t().goal, name = val('g-emp'), dept = val('g-dept');
  if (!ST.user()){ openAuth(t().auth.needLogin); return; }
  if (!name){ flash($('#g-flash'), T.needName, true); $('#g-emp').focus(); return; }
  if (!val('g-goal')) assembleGoal(true);
  var sentence = val('g-goal');
  if (!sentence){ flash($('#g-flash'), T.needSentence, true); return; }
  var score = null;
  try { score = E.scoreGoal(sentence + ' ' + val('g-ctx'), S.lang).total; } catch(e){}
  ST.saveGoal({ name:name, dept:dept, smart:smartVals(), ctx:val('g-ctx'), sentence:sentence, score:score })
    .then(function(){ refreshLists(); paintSavedGoals(); flash($('#g-flash'), T.saved.replace('{name}', name)); })
    .catch(function(){ flash($('#g-flash'), t().auth.err.other, true); });
}

function paintSavedGoals(){
  var box = $('#g-saved'); if (!box) return;
  var T = t().goal, list = ST.user() ? ST.goalsFor(val('g-emp'), val('g-dept')) : [];
  if (!list.length){ box.innerHTML = ''; return; }
  box.innerHTML = '<div class="card flat"><h3>'+esc(T.savedTitle)+'</h3><ul class="savedlist">' +
    list.map(function(g, i){
      return '<li><div><span class="sd">'+esc(fmtDate(g.date))+(g.score!=null?' · '+g.score+'/100':'')+'</span>'+esc(g.sentence)+'</div>' +
        '<button class="btn ghost sm" data-gload="'+i+'">'+esc(T.use)+'</button></li>';
    }).join('') + '</ul></div>';
  $$('[data-gload]', box).forEach(function(b){
    b.onclick = function(){
      var g = list[+b.getAttribute('data-gload')];
      ['S','M','A','R','T'].forEach(function(k){ $('#sm-'+k).value = (g.smart && g.smart[k]) || ''; });
      $('#g-ctx').value = g.ctx || ''; $('#g-goal').value = g.sentence || '';
      $('#g-goal').scrollIntoView({ behavior:'smooth', block:'center' });
    };
  });
}

function runGoal(){
  var T = t().goal, txt = val('g-goal');
  if (!txt){ alert(T.emptyWarn); return; }
  var r = E.scoreGoal(txt + ' ' + val('g-ctx'), S.lang);
  r.rawGoal = txt; r.ctx = val('g-ctx'); r.smartVals = smartVals(); r.emp = val('g-emp'); r.dept = val('g-dept');
  S.goal = r;
  var sm = K.smart, order = ['S','M','A','R','T'];
  var rows = order.map(function(L, i){
    var p = r.parts[L], pct = Math.round(p.score / p.max * 100);
    var cls = pct >= 75 ? 'hi' : (pct >= 40 ? '' : 'miss');
    return '<div class="smartrow '+cls+'"><div class="lt">'+L+'</div><div style="flex:1">' +
      '<div class="nm">'+esc(sm[S.lang][i][1])+ (p.weight==='high' ? '<span class="w">'+(S.lang==='vi'?'TRỌNG SỐ CAO':'HIGH WEIGHT')+'</span>' : '') +'</div>' +
      '<div class="bar"><i style="width:'+pct+'%"></i></div>' +
      (p.notes.length ? '<ul>'+p.notes.map(function(n){ return '<li>'+esc(n)+'</li>'; }).join('')+'</ul>' : '') +
      '</div></div>';
  }).join('');

  $('#g-res').innerHTML =
    '<div class="card"><h2>'+esc(T.resTitle)+'</h2>' +
    '<div class="verdict '+r.verdict+'"><div class="score">'+r.total+'</div><div><strong>'+esc(T.scoreLabel)+'</strong><br>'+esc(T.verdicts[r.verdict])+'</div></div>' +
    rows + '</div>' +
    (r.keywords.length ? '<div class="card"><h3>'+esc(T.kwTitle)+'</h3><div class="chips">' +
      r.keywords.map(function(k){ return '<span class="chip warn">'+esc(k)+'</span>'; }).join('') + '</div></div>' : '') +
    '<div class="card"><h3>'+esc(T.skelTitle)+'</h3><div class="callout">'+esc(r.skeleton)+'</div>' +
      '<label class="f" for="g-rw">'+esc(T.yourRewrite)+'</label>' +
      '<textarea id="g-rw" rows="3" placeholder="'+esc(T.rewritePh)+'"></textarea>' +
      '<div class="btnrow"><button class="btn ghost sm" id="g-recheck">'+esc(T.recheck)+'</button></div>' +
      '<div id="g-rw-res" style="margin-top:.75rem"></div></div>' +
    '<div class="card"><h3>'+esc(T.testsTitle)+'</h3><table class="minitable">' +
      K.smart.tests[S.lang].map(function(x){ return '<tr><td class="k">'+esc(x[0])+'</td><td>'+esc(x[1])+'</td></tr>'; }).join('') +
      '</table><h3 style="margin-top:1.1rem">'+esc(T.exTitle)+'</h3>' +
      K.smart.examples[S.lang].map(function(x,i){ return '<p style="font-size:.88rem"><strong>'+(i+1)+'.</strong> '+esc(x)+'</p>'; }).join('') +
      '</div>' +
    '<div class="btnrow"><button class="btn accent" id="g-pdf">'+esc(t().pdf.btn)+'</button></div>';
  $('#g-res').className = 'result on';
  $('#g-recheck').onclick = function(){
    var v = val('g-rw'); if (!v) return;
    var r2 = E.scoreGoal(v, S.lang); S.goal.rewrite = v; S.goal.rewriteScore = r2;
    $('#g-rw-res').innerHTML = '<div class="verdict '+r2.verdict+'" style="margin:0"><div class="score">'+r2.total+'</div><div>'+esc(t().goal.verdicts[r2.verdict])+'</div></div>';
  };
  $('#g-pdf').onclick = pdfGoal;
  $('#g-res').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ========================================================================
   2 · CHẨN ĐOÁN
   ======================================================================== */
function renderDiag(){
  var T = t().diag;
  $('#page-diag').innerHTML =
    head(T.eyebrow, T.h1, T.lede) +

    '<div class="card flat"><h2>'+esc(T.axisTitle)+'</h2><p class="sub" style="color:var(--muted)">'+esc(T.axisLede)+'</p>' +
      '<div class="axisgrid">' + T.axis.map(function(a){
        return '<div class="axiscol"><h4>'+esc(a[0])+'</h4>' +
          a[1].map(function(x){ return '<div class="axisitem">'+esc(x)+'</div>'; }).join('') + '</div>';
      }).join('') + '</div></div>' +

    '<div class="card"><h2>'+esc(T.empTitle)+'</h2>' + empFields('d') + '</div>' +

    '<div class="card" id="sec-task"><div class="cardhead"><span class="secnum">1</span><div><h2>'+esc(T.taskLabel)+'</h2></div></div>' +
      '<textarea id="d-task" rows="2" placeholder="'+esc(T.taskPh)+'"></textarea>' +
      '<div class="btnrow"><button class="btn ghost sm" id="d-viewgoals">'+esc(T.btnViewGoals)+'</button>' +
      '<button class="btn ghost sm" id="d-newgoal">'+esc(T.btnNewGoal)+'</button></div>' +
      '<div id="d-goals"></div></div>' +

    '<div class="card"><div class="cardhead"><span class="secnum">2</span><div><h2>'+esc(T.skillTitle)+'</h2>' +
      '<p class="sub">'+esc(T.skillLede)+'</p></div></div>' +
      '<div class="tickgrid">' +
        tickCol('what', T.whatTitle, T.whatSub, T.what, '') +
        tickCol('how',  T.howTitle,  T.howSub,  T.how,  ' alt') +
      '</div>' +
      '<p class="hint">'+esc(T.tickHint)+'</p>' +
      '<div class="tickcount" id="d-tickcount">'+esc(T.tickCount.replace('{n}','0'))+'</div></div>' +

    '<div class="card"><div class="cardhead"><span class="secnum">3</span><div><h2>'+esc(T.commitTitle)+'</h2>' +
      '<p class="sub">'+esc(T.commitLede)+'</p></div></div>' +
      '<div class="tickgrid">' +
        tickCol('mot',  T.motTitle,  T.motSub,  T.mot,   '') +
        tickCol('conf', T.confTitle, T.confSub, T.conf2, ' alt') +
      '</div>' +
      '<p class="hint">'+esc(T.commitHint)+'</p>' +
      '<div class="tickcount" id="d-commitcount">'+esc(T.commitCount.replace('{n}','0'))+'</div></div>' +

    '<div class="card" id="sec-desc"><div class="cardhead"><span class="secnum">4</span><div><h2>'+esc(T.descLabel)+'</h2>' +
      '<p class="sub">'+esc(T.descHint)+'</p></div></div>' +
      '<textarea id="d-desc" rows="6" placeholder="'+esc(T.descPh)+'"></textarea>' +
      '<div class="btnrow"><button class="btn" id="d-run">'+esc(T.btn)+'</button>' +
      '<button class="btn ghost" id="d-clear">'+esc(T.reset)+'</button>' +
      '<button class="btn accent" id="d-save">'+esc(T.save)+'</button></div>' +
      '<div class="flash" id="d-flash"></div></div>' +
    '<div class="empty" id="d-hint" style="display:none"></div>' +
    '<div class="result" id="d-res"></div>';

  wireEmp('d', function(){ if ($('#d-goals').innerHTML) showSavedGoals(); });
  $$('#page-diag input[type=checkbox]').forEach(function(c){ c.onchange = updateTickCount; });
  $('#d-run').onclick = function(){ runDiag(); };
  $('#d-save').onclick = function(){ saveDiag(false); };
  $('#d-viewgoals').onclick = showSavedGoals;
  $('#d-newgoal').onclick = function(){
    var n = val('d-emp'), dp = val('d-dept');
    go('goal');
    if ($('#g-emp')){ $('#g-emp').value = n; $('#g-dept').value = dp; paintSavedGoals(); }
  };
  $('#d-clear').onclick = function(){
    ['d-task','d-desc'].forEach(function(i){ $('#'+i).value=''; });
    $$('#page-diag input[type=checkbox]').forEach(function(c){ c.checked = false; });
    $('#d-goals').innerHTML = '';
    updateTickCount(); $('#d-res').className='result'; S.diag=null;
  };

  function tickCol(id, title, sub, items, cls){
    return '<div class="tickcol'+cls+'"><header><b>'+esc(title)+'</b><span>'+esc(sub)+'</span></header><ul>' +
      items.map(function(x,i){
        return '<li><label><input type="checkbox" data-tick="'+id+'" value="'+i+'"><span>'+esc(x)+'</span></label></li>';
      }).join('') + '</ul></div>';
  }
}

function ticked(kind){ return $$('#page-diag input[data-tick="'+kind+'"]:checked').map(function(c){ return +c.value; }); }
function tickedCount(){ return ticked('what').length + ticked('how').length; }
function updateTickCount(){
  var el = $('#d-tickcount'); if (el) el.textContent = t().diag.tickCount.replace('{n}', tickedCount());
  var c = $('#d-commitcount'); if (c) c.textContent = t().diag.commitCount.replace('{n}', ticked('mot').length + ticked('conf').length);
}
function setTicks(kind, arr){
  $$('#page-diag input[data-tick="'+kind+'"]').forEach(function(c){ c.checked = (arr||[]).indexOf(+c.value) > -1; });
}

function showSavedGoals(){
  var T = t().diag, box = $('#d-goals');
  if (!ST.user()){ box.innerHTML = '<div class="empty" style="margin-top:.75rem">'+esc(T.needLoginGoals)+'</div>'; return; }
  var list = ST.goalsFor(val('d-emp'), val('d-dept'));
  if (!list.length){ box.innerHTML = '<div class="empty" style="margin-top:.75rem">'+esc(T.noGoals)+'</div>'; return; }
  box.innerHTML = '<ul class="savedlist" style="margin-top:.75rem">' + list.map(function(g, i){
    return '<li><div><span class="sd">'+esc(fmtDate(g.date))+'</span>'+esc(g.sentence)+
      (g.ctx ? '<span class="sctx">'+esc(g.ctx)+'</span>' : '')+'</div>' +
      '<button class="btn ghost sm" data-dgoal="'+i+'">'+esc(T.pickGoal)+'</button></li>';
  }).join('') + '</ul>';
  $$('[data-dgoal]', box).forEach(function(b){
    b.onclick = function(){ $('#d-task').value = list[+b.getAttribute('data-dgoal')].sentence; box.innerHTML = ''; };
  });
}

function diagInput(){
  return { name:val('d-emp'), dept:val('d-dept'), task:val('d-task'), desc:val('d-desc'),
           what:ticked('what'), how:ticked('how'), mot:ticked('mot'), conf:ticked('conf') };
}

function runDiag(keepScroll){
  var T = t().diag, inp = diagInput();
  if (!inp.task && !inp.desc && !(inp.what.length + inp.how.length + inp.mot.length + inp.conf.length)){ alert(T.emptyWarn); return; }
  var a = W.LDLH_TAILOR.analyze({ lang:S.lang, name:inp.name, task:inp.task, desc:inp.desc,
    what:inp.what.length, how:inp.how.length, mot:inp.mot.length, conf:inp.conf.length });
  S.diag = Object.assign({}, inp, { a:a, level:a.level, ticks:inp.what.length + inp.how.length });
  $('#d-hint').style.display = 'none';
  paintDiag();
  /* bấm Chẩn đoán là tự lưu, nếu đã đăng nhập và có tên nhân viên */
  if (ST.user() && inp.name) saveDiag(true);
  else if (!ST.user()) flash($('#d-flash'), T.notLogged);
  if (keepScroll !== true) $('#sec-d').scrollIntoView({ behavior:'smooth', block:'start' });
}

function saveDiag(auto){
  var T = t().diag;
  if (!ST.user()){ if (!auto) openAuth(t().auth.needLogin); return; }
  var inp = diagInput();
  if (!inp.name){ flash($('#d-flash'), T.needName, true); if (!auto) $('#d-emp').focus(); return; }
  var rec = Object.assign({}, inp, { level: S.diag ? S.diag.level : null });
  ST.saveDiag(rec).then(function(){ refreshLists(); flash($('#d-flash'), T.savedMsg.replace('{name}', inp.name)); })
    .catch(function(){ flash($('#d-flash'), t().auth.err.other, true); });
}

function paintDiag(){
  var T = t().diag, C = t().common, a = S.diag.a, lv = S.diag.level,
      DL = K.dLevels[lv], info = DL[S.lang], st = K.styles[DL.style][S.lang];
  function lines(arr){ return '<ul class="explain">' + arr.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul>'; }
  var amb = a.ambiguity;
  var html =
    /* ---- Chẩn đoán D ---- */
    '<div class="card" id="sec-d"><h2>'+esc(T.resTitle)+'</h2>' +
    '<div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin-bottom:.9rem">' +
      '<span class="dbadge" style="background:'+DL.color+'">'+lv+' · '+esc(info.name)+'</span>' +
      '<span class="note">'+esc(T.confLabel)+': '+esc(T.conf[a.confidence])+'</span></div>' +
    (S.diag.task ? '<p class="note" style="font-style:normal;margin:-.3rem 0 .6rem">'+
      esc(S.lang==='vi' ? 'Ở việc: ' : 'On the task: ')+'<strong>'+esc(S.diag.task)+'</strong></p>' : '') +
    '<table class="minitable diagtable">' +
      '<tr><td class="k">'+esc(C.competence)+'</td><td><strong>'+esc(info.competence)+'</strong>'+lines(a.compLines)+'</td></tr>' +
      '<tr><td class="k">'+esc(C.commitment)+'</td><td><strong>'+esc(info.commitment)+'</strong>'+lines(a.commLines)+'</td></tr></table>' +
    '<div class="ambbox'+(amb.unclear?' warn':'')+'"><strong>'+esc(T.ambTitle)+':</strong> '+esc(amb.text) +
      (amb.asks.length ? '<ul>'+amb.asks.map(function(q){ return '<li>'+esc(q)+'</li>'; }).join('')+'</ul>' : '') + '</div>' +
    '<div class="callout"><strong>'+esc(T.riskTitle)+':</strong> '+esc(info.risk)+'</div>' +
    '<div class="morebox"><label class="f" for="d-more" style="margin-top:0">'+esc(T.adjust)+'</label>' +
      '<textarea id="d-more" rows="3" placeholder="'+esc(T.morePh)+'"></textarea>' +
      '<div class="btnrow"><button class="btn sm" id="d-more-run">'+esc(T.moreBtn)+'</button>' +
      '<button class="btn ghost sm" id="d-edit-task">'+esc(T.editAbove)+'</button></div></div></div>' +

    '<div class="card"><h3>'+esc(T.needsTitle)+'</h3><p class="sub" style="color:var(--muted);font-size:.84rem;margin:0">'+esc(T.needsLede)+'</p>' +
      '<ul class="needs one">' + a.needs.map(function(n){ return '<li>'+esc(n)+'</li>'; }).join('') + '</ul></div>' +

    /* ---- Phong cách S ---- */
    '<div class="card stylecard '+DL.style.toLowerCase()+'" id="sec-s"><h2>'+esc(T.styleTitle)+'</h2>' +
      '<div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:.35rem 0 .75rem">' +
        '<span class="sbadge '+DL.style.toLowerCase()+'">'+DL.style+' · '+esc(st.name)+'</span>' +
        '<span class="note">'+esc(st.profile)+'</span></div>' +
      '<table class="minitable">' +
        '<tr><td class="k">'+esc(T.intentLabel)+'</td><td>'+esc(st.intent)+'</td></tr>' +
        '<tr><td class="k">'+esc(T.howLabel)+'</td><td>'+esc(st.ratio)+'</td></tr></table>' +
      '<h3 style="margin:1rem 0 .4rem">'+esc(T.behTitle)+'</h3>' +
      '<ol class="behlist">' + a.behaviors.map(function(b){ return '<li><strong>'+esc(b[0])+'.</strong> '+esc(b[1])+'</li>'; }).join('') + '</ol></div>' +

    /* ---- Đối thoại 1:1 ---- */
    '<div class="card" id="sec-talk"><div class="cardhead"><span class="secnum">5</span><div><h2>'+esc(T.whatTitle2)+'</h2>' +
      '<p class="sub">'+esc(T.whatLede)+'</p></div></div>' +
      '<div class="btnrow">' +
      '<button class="btn" id="d-starter">'+esc(T.btnStarter)+'</button>' +
      '<button class="btn ghost" id="d-follow">'+esc(T.btnFollow)+'</button></div></div>' +
    '<div id="d-out"></div>';
  $('#d-res').innerHTML = html;
  $('#d-res').className = 'result on';
  $('#d-more-run').onclick = function(){
    var more = val('d-more'); if (!more){ $('#d-more').focus(); return; }
    var d = $('#d-desc'); d.value = (d.value.trim() ? d.value.trim() + '\n' : '') + more;
    runDiag();
  };
  $('#d-edit-task').onclick = function(){ $('#sec-task').scrollIntoView({ behavior:'smooth', block:'start' }); $('#d-task').focus(); };
  $('#d-starter').onclick = function(){ showFrame('m1'); };
  $('#d-follow').onclick  = function(){ showFrame('m2'); };
}

function diagVars(){
  return { NAME:S.diag.name, TASK:S.diag.task, GOAL:S.diag.task };
}

/* ---------- Khung hội thoại 1:1, đúng format bộ Conversation Starters ---------- */
function frameData(meeting){
  var st = K.dLevels[S.diag.level].style;
  return W.LDLH_STARTERS[st][S.lang][meeting];
}

function showFrame(meeting){
  var T = t().diag, lv = S.diag.level, st = K.dLevels[lv].style,
      sp = W.LDLH_STARTERS[st][S.lang], f = sp[meeting],
      note = meeting === 'm1' ? W.LDLH_STARTERS.note[S.lang] : W.LDLH_STARTERS.noteReview[S.lang];
  S.diag.meeting = meeting;
  $('#d-out').innerHTML =
    '<div class="card"><h2>'+esc(T.starterTitle)+'</h2>' +
    '<div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:.3rem 0 .2rem">' +
      '<span class="sbadge '+st.toLowerCase()+'">'+st+' · '+esc(sp.style)+'</span>' +
      '<span class="chip">'+esc(f.label)+'</span></div>' +
    '<div class="csmeta">' + f.head.map(function(h){
      return '<div><h5>'+esc(h[0])+'</h5><p>'+esc(h[1])+'</p></div>'; }).join('') + '</div>' +
    '<div class="cshead"><span>'+esc(T.colBehavior)+'</span><span>'+esc(T.colSay)+'</span></div>' +
    f.sections.map(function(sec){
      return '<div class="growstep"><h4><span class="lt">'+sec.k+'</span>'+esc(sec.t)+' <span style="font-weight:500;color:var(--muted);margin-left:.35rem">'+esc(sec.e)+'</span></h4>' +
        '<div class="cap">'+esc(sec.cap)+'</div>' +
        sec.rows.map(function(r){
          return '<div class="line"><div class="beh">'+esc(r[0])+'</div><div class="say q">'+esc(r[1])+'</div></div>';
        }).join('') + '</div>';
    }).join('') +
    '<p class="note">'+esc(note)+'</p>' +
    '<div class="btnrow"><button class="btn accent" id="d-pdf">'+esc(t().pdf.btn)+'</button></div></div>';
  $('#d-pdf').onclick = pdfFrame;
  $('#d-out').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ========================================================================
   3 · COACHING 1:1
   ======================================================================== */
function renderCoach(){
  var T = t().coach;
  $('#page-coach').innerHTML =
    '<div class="card"><div class="coachgroup">' +
      '<div class="coachgroup-head"><h3>'+esc(T.groupSpecialTitle)+'</h3><p>'+esc(T.groupSpecialSub)+'</p></div>' +
      '<div class="framegrid cols2">' + T.pick.map(function(f){
        return '<button class="framecard'+(S.coachTab===f[0]?' on':'')+'" data-frame="'+f[0]+'">' +
          '<span class="ft">'+esc(f[1])+'</span><span class="fd">'+esc(f[2])+'</span></button>';
      }).join('') + '</div></div></div>' +
    '<div id="c-frame"></div>';
  $$('[data-frame]').forEach(function(b){
    b.onclick = function(){ openCoach(b.getAttribute('data-frame')); };
  });
  if (S.coachTab && S.coachTab !== 'dlevel') paintFrameTheory();
}
function openCoach(k){
  S.coachTab = k; S.coach = null; renderCoach(); paintFrameTheory(); markSub();
  var f = $('#c-frame'); if (f) f.scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ---- lý thuyết + form nhập liệu cho từng khung ---- */
function paintFrameTheory(){
  var T = t().coach, k = S.coachTab;
  if (!k) return;
  if (k === 'dlevel'){ paintDLevelForm(); return; }
  var theory = k === 'problem' ? theoryProblem()
             : (k === 'acc' ? theoryAcc() : (k === 'sbia' ? theorySbia() : theory5A()));
  $('#c-frame').innerHTML =
    '<div class="card"><div class="cardhead"><span class="secnum">2</span><div>' +
      '<h2>'+esc(T.theoryTitle)+'</h2></div></div>' + theory + '</div>' +
    '<div class="card"><div class="cardhead"><span class="secnum">3</span><div>' +
      '<h2>'+esc(T.yourTurn)+'</h2><p class="sub">'+esc(T.sitLede || T.sitLabel)+'</p></div></div>' +
      inputsFor(k) +
      '<div class="btnrow"><button class="btn" id="c-run">'+esc(T.btn)+'</button>' +
      '<button class="btn ghost" id="c-clear">'+esc(T.reset)+'</button></div></div>' +
    '<div class="result" id="c-res"></div>';
  $('#c-run').onclick = runCoach;
  $('#c-clear').onclick = function(){ S.coach=null; paintFrameTheory(); };
}

/* ---- Nhánh 1: Coaching theo cấp độ phát triển D1–D4 ---- */
function paintDLevelForm(){
  var T = t().coach;
  var dBtns = ['D1','D2','D3','D4'].map(function(lv){
    var DL = K.dLevels[lv], info = DL[S.lang], st = K.styles[DL.style][S.lang];
    return '<button type="button" class="dpick'+(S.coachDLevel===lv?' on':'')+'" data-dlv="'+lv+'">' +
      '<span class="dp-top"><span>'+lv+' → '+DL.style+'</span><span class="dp-dot" style="background:'+DL.color+'"></span></span>' +
      '<span class="dp-sub">'+esc(info.name)+' · '+esc(st.name)+'</span></button>';
  }).join('');

  $('#c-frame').innerHTML =
    '<div class="card"><div class="cardhead"><span class="secnum">2</span><div>' +
      '<h2>'+esc(T.groupDTitle)+'</h2><p class="sub">'+esc(T.groupDSub)+'</p></div></div>' +
      '<label class="f">'+esc(T.dLevelPickLabel)+'</label>' +
      '<div class="dpickrow">'+dBtns+'</div>' +
      '<label class="f" for="cd-name">'+esc(T.nameLabel)+' <span class="opt">'+(S.lang==='vi'?'· tùy chọn':'· optional')+'</span></label>' +
      '<input type="text" id="cd-name" placeholder="'+esc(T.namePh)+'">' +
      '<label class="f" for="cd-sit">'+esc(T.dSitLabel)+'</label>' +
      '<textarea id="cd-sit" rows="3" placeholder="'+esc(T.dSitPh)+'"></textarea>' +
      '<label class="f" for="cd-goal">'+esc(T.dGoalLabel)+'</label>' +
      '<textarea id="cd-goal" rows="2" placeholder="'+esc(T.dGoalPh)+'"></textarea>' +
      '<label class="f">'+esc(T.dMeetingLabel)+'</label>' +
      '<div class="meetpick">' +
        '<button type="button" class="meetbtn'+(S.coachDMeeting==='m1'?' on':'')+'" data-dmeet="m1">'+esc(T.dMeeting1)+'</button>' +
        '<button type="button" class="meetbtn'+(S.coachDMeeting==='m2'?' on':'')+'" data-dmeet="m2">'+esc(T.dMeeting2)+'</button>' +
      '</div>' +
      '<div class="btnrow"><button class="btn" id="cd-run">'+esc(T.dBtn)+'</button>' +
      '<button class="btn ghost" id="cd-clear">'+esc(T.reset)+'</button></div></div>' +
    '<div class="result" id="c-res"></div>';

  $$('[data-dlv]', $('#c-frame')).forEach(function(b){
    b.onclick = function(){
      S.coachDLevel = b.getAttribute('data-dlv');
      $$('[data-dlv]', $('#c-frame')).forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-dlv')===S.coachDLevel); });
      if (S.coach && S.coach.frame === 'dlevel'){ S.coach.level = S.coachDLevel; paintCoachDResult(); }
    };
  });
  $$('[data-dmeet]', $('#c-frame')).forEach(function(b){
    b.onclick = function(){
      S.coachDMeeting = b.getAttribute('data-dmeet');
      $$('[data-dmeet]', $('#c-frame')).forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-dmeet')===S.coachDMeeting); });
      if (S.coach && S.coach.frame === 'dlevel'){ S.coach.meeting = S.coachDMeeting; paintCoachDResult(); }
    };
  });
  $('#cd-run').onclick = runCoachD;
  $('#cd-clear').onclick = function(){
    ['cd-name','cd-sit','cd-goal'].forEach(function(id){ if ($('#'+id)) $('#'+id).value=''; });
    S.coach = null; $('#c-res').className = 'result';
  };
}

function runCoachD(){
  var T = t().coach, sit = val('cd-sit'), goal = val('cd-goal');
  if (!sit && !goal){ alert(T.dEmptyWarn); return; }
  S.coach = {
    frame:'dlevel', level:S.coachDLevel, meeting:S.coachDMeeting,
    vars:{ NAME:val('cd-name'), SIT:sit, GOAL:goal, TASK:goal || sit }
  };
  paintCoachDResult();
  $('#c-res').scrollIntoView({ behavior:'smooth', block:'start' });
}

function paintCoachDResult(){
  var T = t().coach, TD = t().diag, c = S.coach, lv = c.level,
      DL = K.dLevels[lv], st = DL.style,
      sp = W.LDLH_STARTERS[st][S.lang], f = sp[c.meeting || 'm1'],
      note = (c.meeting === 'm2') ? W.LDLH_STARTERS.noteReview[S.lang] : W.LDLH_STARTERS.note[S.lang];

  var ctxRows = [];
  if (c.vars.SIT)  ctxRows.push('<tr><td class="k">'+esc(T.dCtxSit)+'</td><td>'+esc(c.vars.SIT)+'</td></tr>');
  if (c.vars.GOAL) ctxRows.push('<tr><td class="k">'+esc(T.dCtxGoal)+'</td><td>'+esc(c.vars.GOAL)+'</td></tr>');

  $('#c-res').innerHTML =
    '<div class="card"><h2>'+esc(T.dResTitle)+'</h2>' +
    '<div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin:.3rem 0 .6rem">' +
      '<span class="dbadge" style="background:'+DL.color+'">'+lv+' · '+esc(DL[S.lang].name)+'</span>' +
      '<span class="sbadge '+st.toLowerCase()+'">'+st+' · '+esc(sp.style)+'</span>' +
      '<span class="chip">'+esc(f.label)+'</span></div>' +
    (ctxRows.length ? '<table class="minitable" style="margin-bottom:.9rem">'+ctxRows.join('')+'</table>' : '') +
    '<div class="csmeta">' + f.head.map(function(h){
      return '<div><h5>'+esc(h[0])+'</h5><p>'+esc(h[1])+'</p></div>'; }).join('') + '</div>' +
    '<div class="cshead"><span>'+esc(TD.colBehavior)+'</span><span>'+esc(TD.colSay)+'</span></div>' +
    f.sections.map(function(sec){
      return '<div class="growstep"><h4><span class="lt">'+sec.k+'</span>'+esc(sec.t)+' <span style="font-weight:500;color:var(--muted);margin-left:.35rem">'+esc(sec.e)+'</span></h4>' +
        '<div class="cap">'+esc(sec.cap)+'</div>' +
        sec.rows.map(function(r){
          var line = E.personalizeStarterLine(r[1], c.vars);
          return '<div class="line"><div class="beh">'+esc(r[0])+'</div><div class="say q">'+esc(line)+'</div></div>';
        }).join('') + '</div>';
    }).join('') +
    '<p class="note">'+esc(note)+'</p>' +
    '<div class="btnrow"><button class="btn accent" id="cd-pdf">'+esc(t().pdf.btn)+'</button></div></div>';
  $('#c-res').className = 'result on';
  $('#cd-pdf').onclick = pdfCoachD;
}

function fld(id, label, ph, area){
  return '<div><label class="f" for="'+id+'">'+esc(label)+'</label>' +
    (area ? '<textarea id="'+id+'" rows="2" placeholder="'+esc(ph)+'"></textarea>'
          : '<input type="text" id="'+id+'" placeholder="'+esc(ph)+'">') + '</div>';
}

function inputsFor(k){
  var T = t().coach;
  if (k === 'a5'){
    return fld('c-a5from', T.a5From, T.a5FromPh) +
      '<label class="f" for="c-a5said">'+esc(T.a5Said)+'</label>' +
      '<textarea id="c-a5said" rows="3" placeholder="'+esc(T.a5SaidPh)+'"></textarea>' +
      '<label class="f" for="c-a5agree">'+esc(T.a5Agree)+'</label>' +
      '<textarea id="c-a5agree" rows="2" placeholder="'+esc(T.a5AgreePh)+'"></textarea>' +
      '<label class="f" for="c-a5change">'+esc(T.a5Change)+'</label>' +
      '<textarea id="c-a5change" rows="2" placeholder="'+esc(T.a5ChangePh)+'"></textarea>';
  }
  var common =
    '<label class="f" for="c-sit">'+esc(T.sitLabel)+'</label>' +
    '<textarea id="c-sit" rows="5" placeholder="'+esc(T.sitPh)+'"></textarea>' +
    '<div class="grid2">' + fld('c-name', T.nameLabel, T.namePh) + fld('c-task', T.taskLabel, T.taskPh) + '</div>';
  if (k === 'problem'){
    return common + '<div class="grid2">' + fld('c-goal', T.probGoalLabel, T.probGoalPh) + fld('c-deadline', T.deadlineLabel, T.deadlinePh) + '</div>' +
      '<label class="f" for="c-fact">'+esc(T.factLabel)+'</label><textarea id="c-fact" rows="2" placeholder="'+esc(T.factPh)+'"></textarea>' +
      '<label class="f" for="c-impact">'+esc(T.impactLabel)+'</label><textarea id="c-impact" rows="2" placeholder="'+esc(T.impactPh)+'"></textarea>';
  }
  if (k === 'acc'){
    return common + '<div class="grid2">' + fld('c-deadline', T.deadlineLabel, T.deadlinePh) + fld('c-well', T.wellLabel, T.wellPh) + '</div>' +
      '<label class="f" for="c-fact">'+esc(T.factLabel)+'</label><textarea id="c-fact" rows="2" placeholder="'+esc(T.factPh)+'"></textarea>' +
      '<label class="f" for="c-impact">'+esc(T.impactLabel)+'</label><textarea id="c-impact" rows="2" placeholder="'+esc(T.impactPh)+'"></textarea>';
  }
  return common +
    '<label class="f" for="c-well">'+esc(T.wellLabel)+'</label><textarea id="c-well" rows="2" placeholder="'+esc(T.wellPh)+'"></textarea>' +
    '<label class="f" for="c-fact">'+esc(T.factLabel)+'</label><textarea id="c-fact" rows="2" placeholder="'+esc(T.factPh)+'"></textarea>' +
    '<label class="f" for="c-impact">'+esc(T.impactLabel)+'</label><textarea id="c-impact" rows="2" placeholder="'+esc(T.impactPh)+'"></textarea>';
}

/* ---------- khối lý thuyết ---------- */
function theoryProblem(){
  var P = K.problemSolving[S.lang], T = t().coach;
  return '<p class="note" style="margin-top:-.3rem">'+esc(P.subtitle)+'</p>' +
    '<table class="minitable"><tr><td class="k">'+esc(T.useWhenTitle)+'</td><td>'+esc(P.useWhen)+'</td></tr></table>' +
    '<div class="callout"><strong>'+esc(T.rememberTitle)+':</strong> '+P.remember.map(esc).join(' · ')+'</div>' +
    '<div class="axisgrid" style="grid-template-columns:repeat(4,1fr)">' +
      P.steps.map(function(st){
        return '<div class="axiscol"><h4>'+st.k+' · '+esc(st.t)+'</h4><div class="axisitem">'+esc(st.cap)+'</div></div>';
      }).join('') + '</div>';
}

function theoryAcc(){
  var A = K.accountability[S.lang], T = t().coach;
  return '<p class="note" style="margin-top:-.3rem">'+esc(A.subtitle)+'</p>' +
    '<table class="minitable"><tr><td class="k">'+esc(T.useWhenTitle)+'</td><td>'+esc(A.useWhen)+'</td></tr></table>' +
    '<div class="callout"><strong>'+esc(T.rememberTitle)+':</strong> '+A.remember.map(esc).join(' · ')+'</div>' +
    '<div class="axisgrid" style="grid-template-columns:repeat(4,1fr)">' +
      [['G',A.G.cap],['R',A.R.cap],['O',A.O.cap],['W',A.W.cap]].map(function(x,i){
        var row = K.grow.frame[S.lang][i];
        return '<div class="axiscol"><h4>'+x[0]+' · '+esc(row[1])+'</h4><div class="axisitem">'+esc(x[1])+'</div></div>';
      }).join('') + '</div>' +
    '<h3 style="margin-top:1.1rem">'+esc(T.commitTitle)+'</h3><table class="minitable">' +
      A.commitCriteria.map(function(x){ return '<tr><td class="k">'+esc(x[0])+'</td><td>'+esc(x[1])+' <span class="note">· '+esc(x[2])+'</span></td></tr>'; }).join('') +
      '</table>';
}

function theorySbia(){
  var SB = K.sbia[S.lang], T = t().coach;
  return '<p class="note" style="margin-top:-.3rem">'+esc(SB.purpose)+'</p>' +
    '<table class="minitable"><tr><th style="width:26%">&nbsp;</th><th>'+esc(T.sbiaCor)+'</th><th>'+esc(T.sbiaPos)+'</th></tr>' +
      SB.rows.map(function(r, i){
        return '<tr><td class="k"><strong style="font-size:1rem;color:var(--accent)">'+r[0]+'</strong> '+esc(r[1])+'<br><span class="note">'+esc(r[2])+'</span></td>' +
               '<td>'+esc(SBIA_EX[S.lang].cor[i])+'</td><td>'+esc(SBIA_EX[S.lang].pos[i])+'</td></tr>';
      }).join('') + '</table>' +
    '<div class="grid2" style="margin-top:.8rem">' +
      '<div class="callout" style="margin:0"><strong>'+esc(T.sbiaCor)+'</strong><br>' + (S.lang==='vi'
        ? 'Đối diện hiện trạng, gợi ý và đồng thuận giải pháp thay thế' : 'Face reality, suggest and agree on alternative solutions') + '</div>' +
      '<div class="callout" style="margin:0;background:var(--navy-700)"><strong>'+esc(T.sbiaPos)+'</strong><br>' + (S.lang==='vi'
        ? 'Củng cố sự tự tin, phát huy điểm mạnh' : 'Build confidence, leverage strengths') + '</div></div>';
}

var SBIA_EX = {
  vi:{ cor:['Các dự án bạn thực hiện gần đây…',
            'Bạn đã 2 lần trễ thời hạn và kết quả chưa đúng cam kết ban đầu.',
            'Tôi e rằng việc này sẽ ảnh hưởng đến … (bạn), và cũng ảnh hưởng tới … (của nhóm). Tôi băn khoăn rằng giữ đúng hạn và cam kết với công việc ở thời điểm này có lẽ không quan trọng với bạn.',
            'Bạn giúp tôi hiểu rõ hơn lý do được không? Theo bạn, nên làm khác đi thế nào để khắc phục tình trạng này?'],
       pos:['Các dự án bạn thực hiện gần đây…',
            'Bạn đã 2 lần hoàn thành trước thời hạn và kết quả vượt ngoài kỳ vọng của ban giám đốc.',
            'Tôi thấy điều này sẽ ảnh hưởng tích cực đến … của nhóm và … của bạn. Tôi đoán là bạn đã dành sự ưu tiên và tâm huyết cho công việc này.',
            'Tôi tin tưởng rằng với năng lực và đặc biệt là sự cam kết của bạn, dự án của nhóm chúng ta sẽ thành công hơn nữa. Điều gì đã tạo nên thành công này?'] },
  en:{ cor:['The projects you’ve worked on recently…',
            'Twice you missed the deadline and the results fell short of what was agreed.',
            'I’m concerned this will affect … (you), and also … (the team). I’m wondering whether meeting deadlines and commitments may not feel important to you right now.',
            'Can you help me understand the reasons? What do you think should be done differently to fix this?'],
       pos:['The projects you’ve worked on recently…',
            'Twice you finished ahead of schedule and the results exceeded the leadership team’s expectations.',
            'I see this having a positive effect on the team’s … and on your … I imagine you gave this work real priority and dedication.',
            'I believe that with your competence and especially your commitment, our team’s projects will be even more successful. What made this success possible?'] }
};

function theory5A(){
  var A = K.a5[S.lang];
  return '<div class="a5grid">' + A.rows.map(function(r, i){
      return '<div class="a5col"><header style="background:'+A.colour[i]+'">'+esc(r[0])+'</header>' +
        '<div class="a5label" style="border-color:'+A.colour[i]+';color:'+A.colour[i]+'">'+esc(r[1])+'</div>' +
        '<p>'+esc(r[2])+'</p></div>';
    }).join('') + '</div>';
}

/* ---------- chạy và vẽ kết quả ---------- */
function runCoach(){
  var T = t().coach, k = S.coachTab;
  if (k === 'a5'){
    if (!val('c-a5said')){ alert(T.emptyWarn); return; }
    S.coach = { frame:'a5', vars:{ FROM:val('c-a5from'), SAID:val('c-a5said'),
                                   AGREE:val('c-a5agree'), CHANGE:val('c-a5change') } };
    paintCoachResult(); $('#c-res').scrollIntoView({ behavior:'smooth', block:'start' }); return;
  }
  var sit = val('c-sit');
  if (!sit){ alert(T.emptyWarn); return; }
  var read = E.readSituation(sit, S.lang);
  S.coach = { frame:k, sit:sit, read:read, level:read.diagnosis.level,
    vars:{ NAME: val('c-name') || read.guess.name, TASK: val('c-task'), GOAL: val('c-goal') || val('c-task'),
           DEADLINE: val('c-deadline') || read.guess.deadline,
           WELL: val('c-well'), FACT: val('c-fact'), IMPACT: val('c-impact') } };
  paintCoachResult();
  $('#c-res').scrollIntoView({ behavior:'smooth', block:'start' });
}

function paintCoachResult(){
  var T = t().coach, c = S.coach;
  var readBlock = '';
  if (c.frame !== 'a5'){
    var issues = c.read.issues.slice(0, 4), DL = K.dLevels[c.level];
    readBlock =
      '<div class="card"><h2>'+esc(T.readTitle)+'</h2>' +
        '<p style="margin-bottom:.4rem;font-size:.86rem;font-weight:700">'+esc(T.issueLabel)+'</p>' +
        (issues.length ? '<div class="chips">'+issues.map(function(i){ return '<span class="chip">'+esc(i.label)+'</span>'; }).join('')+'</div>'
                       : '<div class="empty">'+esc(T.noIssue)+'</div>') +
        '<p style="margin:1rem 0 .4rem;font-size:.86rem;font-weight:700">'+esc(T.levelLabel)+'</p>' +
        '<span class="dbadge" style="background:'+DL.color+'">'+c.level+' · '+esc(DL[S.lang].name)+'</span>' +
        '<div style="margin-top:.8rem"><div class="note" style="margin-bottom:.4rem">'+esc(T.adjust)+'</div>' +
        '<div class="btnrow" style="margin:0">'+['D1','D2','D3','D4'].map(function(x){
          return '<button class="btn ghost sm'+(x===c.level?' on':'')+'" data-clv="'+x+'">'+x+'</button>'; }).join('')+'</div></div></div>';
  }
  $('#c-res').className = 'result on';
  $('#c-res').innerHTML = readBlock + '<div id="c-out"></div>';
  $$('[data-clv]', $('#c-res')).forEach(function(b){
    b.onclick = function(){ S.coach.level = b.getAttribute('data-clv'); paintCoachResult(); };
  });
  if (c.frame === 'problem') paintProblem();
  else if (c.frame === 'acc') paintAcc();
  else if (c.frame === 'sbia') paintSbia();
  else paint5A();
}

function paintProblem(){
  var T = t().coach, p = E.buildProblemSolving(S.coach.level, S.coach.vars, S.lang);
  $('#c-out').innerHTML =
    '<div class="card"><h2>'+esc(p.title)+'</h2>' +
    '<div class="callout" style="margin-top:.5rem"><strong>'+esc(T.probByDTitle)+' ('+p.level+'):</strong> '+esc(p.byD)+'</div>' +
    '<div class="cshead"><span>'+esc(t().diag.colBehavior)+'</span><span>'+esc(t().diag.colSay)+'</span></div>' +
    p.steps.map(function(sec){
      return '<div class="growstep"><h4><span class="lt">'+sec.k+'</span>'+esc(sec.t)+'</h4><div class="cap">'+esc(sec.cap)+'</div>' +
        sec.lines.map(function(l){ return '<div class="line"><div class="beh">'+esc(l[0])+'</div><div class="say q">'+esc(l[1])+'</div></div>'; }).join('') +
        '</div>';
    }).join('') +
    '<details class="acc"><summary>'+esc(T.checkTitle)+'</summary><div class="body"><ul class="needs" style="columns:1">' +
      p.checklist.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div></details>' +
    '<div class="btnrow"><button class="btn accent" id="c-pdf-p">'+esc(t().pdf.btn)+'</button></div></div>';
  $('#c-pdf-p').onclick = function(){ pdfProblem(p); };
}

function paintAcc(){
  var T = t().coach, a = E.buildAccountability(S.coach.level, S.coach.vars, S.lang);
  $('#c-out').innerHTML =
    '<div class="card"><h2>'+esc(a.title)+'</h2>' +
    '<div class="cshead"><span>'+esc(t().diag.colBehavior)+'</span><span>'+esc(t().diag.colSay)+'</span></div>' +
    a.steps.map(function(sec){
      var row = K.grow.frame[S.lang].filter(function(f){ return f[0]===sec.letter; })[0];
      return '<div class="growstep"><h4><span class="lt">'+sec.letter+'</span>'+esc(row[1])+'</h4><div class="cap">'+esc(sec.cap)+'</div>' +
        sec.lines.map(function(l){ return '<div class="line"><div class="beh">'+esc(l[0])+'</div><div class="say q">'+esc(l[1])+'</div></div>'; }).join('') +
        '</div>';
    }).join('') +
    '<details class="acc"><summary>'+esc(T.vagueTitle)+'</summary><div class="body"><table class="minitable">' +
      '<tr><th>'+(S.lang==='vi'?'Câu mơ hồ':'Vague')+'</th><th>'+(S.lang==='vi'?'Viết lại đủ 4 tiêu chí':'Rewritten with all 4 criteria')+'</th></tr>' +
      a.vagueExamples.map(function(x){ return '<tr><td>"'+esc(x[0])+'"</td><td>"'+esc(x[1])+'"</td></tr>'; }).join('') + '</table></div></details>' +
    '<details class="acc"><summary>'+esc(T.reactTitle)+'</summary><div class="body"><table class="minitable">' +
      a.reactions.map(function(x){ return '<tr><td class="k">'+esc(x[1])+'</td><td>'+esc(x[2])+'</td></tr>'; }).join('') + '</table></div></details>' +
    '<details class="acc"><summary>'+esc(T.checkTitle)+'</summary><div class="body"><ul class="needs" style="columns:1">' +
      a.checklist.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div></details>' +
    '<div class="btnrow"><button class="btn accent" id="c-pdf-a">'+esc(t().pdf.btn)+'</button></div></div>';
  $('#c-pdf-a').onclick = function(){ pdfAcc(a); };
}

function paintSbia(){
  var T = t().coach, sb = E.buildSBIA(S.coach.vars, S.lang);
  function blk(title, rows){
    return '<h3 style="margin-top:1.1rem">'+esc(title)+'</h3>' +
      rows.map(function(r){ return '<div class="line"><div class="beh"><strong>'+r[0]+'</strong> · '+esc(r[1])+'</div><div class="say q">'+esc(r[2])+'</div></div>'; }).join('');
  }
  $('#c-out').innerHTML =
    '<div class="card"><h2>'+esc(sb.title)+'</h2>' +
    blk(T.sbiaCor, sb.corrective) + blk(T.sbiaPos, sb.positive) +
    '<details class="acc" style="margin-top:1rem"><summary>'+esc(T.sbiaTips)+'</summary><div class="body"><table class="minitable">' +
      sb.tips.map(function(x){ return '<tr><td class="k">'+esc(x[0])+'</td><td>'+esc(x[1])+'</td></tr>'; }).join('')+'</table></div></details>' +
    '<details class="acc"><summary>'+esc(T.sbiaKeys)+'</summary><div class="body"><table class="minitable">' +
      sb.keys.map(function(x){ return '<tr><td class="k">'+esc(x[0])+'</td><td>'+esc(x[1])+'</td></tr>'; }).join('')+'</table>' +
      '<p class="note" style="margin-top:.6rem">'+esc(sb.stat)+'</p></div></details>' +
    '<div class="btnrow"><button class="btn accent" id="c-pdf-s">'+esc(t().pdf.btn)+'</button></div></div>';
  $('#c-pdf-s').onclick = function(){ pdfSbia(sb); };
}

function paint5A(){
  var T = t().coach, A = K.a5[S.lang], v = S.coach.vars, L = S.lang === 'en';
  function trim(x, n){ x = String(x||'').trim().replace(/[.。]+$/,''); return (n && x.length > n) ? x.slice(0,n)+'…' : x; }
  var who = trim(v.FROM);
  var mine = [
    who ? (L ? 'Thank you for telling me straight, ' + who + '.'
             : 'Cảm ơn ' + who + ' đã nói thẳng với em. Em ghi nhận điều này.') : A.rows[0][3],
    v.AGREE ? (L ? 'You’re right that ' + trim(v.AGREE) + '. I agree with you there.'
                 : 'Đúng là ' + trim(v.AGREE) + '. Em đồng ý với ' + (who || 'anh/chị') + ' ở điểm đó.') : A.rows[1][3],
    v.SAID ? (L ? 'On the part about “' + trim(v.SAID, 70) + '”, could you give me a specific example?'
                : 'Về phần “' + trim(v.SAID, 70) + '”, ' + (who || 'anh/chị') + ' kể giúp em một ví dụ cụ thể được không?') : A.rows[2][3],
    v.CHANGE ? (L ? 'Of everything you said, the most important thing for me to change right now is ' + trim(v.CHANGE) + '.'
                  : 'Trong những điều ' + (who || 'anh/chị') + ' nói, điều quan trọng nhất em cần đổi ngay là ' + trim(v.CHANGE) + '.') : A.rows[3][3],
    v.CHANGE ? (L ? 'From next week I will ' + trim(v.CHANGE) + ', and I’ll report back to you on (date).'
                  : 'Từ tuần sau em sẽ ' + trim(v.CHANGE) + ', và em sẽ báo lại ' + (who || 'anh/chị') + ' vào (ngày).') : A.rows[4][3]
  ];
  $('#c-out').innerHTML =
    '<div class="card"><h2>'+esc(A.title)+'</h2><p class="note">'+esc(T.a5Lede)+'</p>' +
    A.rows.map(function(r, i){
      return '<div class="growstep" style="border-left-color:'+A.colour[i]+'">' +
        '<h4><span class="lt" style="background:'+A.colour[i]+'">'+(i+1)+'</span>'+esc(r[1])+
        ' <span style="font-weight:500;color:var(--muted);margin-left:.35rem">'+esc(r[0])+'</span></h4>' +
        '<div class="cap">'+esc(r[2])+'</div>' +
        '<div class="line"><div class="say q">'+esc(mine[i])+'</div></div></div>';
    }).join('') +
    '<div class="btnrow"><button class="btn accent" id="c-pdf-5">'+esc(t().pdf.btn)+'</button></div></div>';
  S.coach.mine = mine;
  $('#c-pdf-5').onclick = function(){ pdf5A(A, mine); };
}

/* ========================================================================
   4 · TỰ RÀ BÀI TẬP  (quy ước: không điểm số, không xếp loại)
   ======================================================================== */
function renderReview(){
  var T = t().review, H = W.LDLH_HOMEWORK;
  $('#page-review').innerHTML =
    head(T.eyebrow, T.h1, T.lede) +
    '<div class="callout">' + esc(T.noScore) + '</div>' +

    '<div class="card"><div class="cardhead"><span class="secnum">1</span><div>' +
      '<h2>'+esc(T.part1)+'</h2><p class="sub">'+esc(T.part1Lede)+'</p></div></div>' +
      '<div class="btgrid">' + ['bt1','bt2','bt3'].map(function(k){
        var m = H.FILES[k][S.lang] || H.FILES[k].vi;
        return '<div class="btcard"><span class="n">'+esc(m[0])+'</span>' +
          '<span class="t">'+esc(m[1])+'</span><span class="d">'+esc(m[2])+'</span>' +
          '<a class="btn sm btdl" data-bt="'+k+'" href="'+btHref(k)+'" download="'+btName(k)+'">'+esc(T.download)+'</a></div>';
      }).join('') + '</div></div>' +

    '<div class="card"><div class="cardhead"><span class="secnum">2</span><div>' +
      '<h2>'+esc(T.part2)+'</h2><p class="sub">'+esc(T.part2Lede)+'</p></div></div>' +
      '<label class="dropzone" id="r-drop">' +
        '<input type="file" id="r-file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden>' +
        '<span class="dzicon">↑</span><span class="dzmain">'+esc(T.upload)+'</span>' +
        '<span class="dzhint">'+esc(T.uploadHint)+'</span></label>' +
      '<div id="r-status"></div></div>' +
    '<div class="result" id="r-res"></div>';

  $$('.btdl').forEach(function(a){
    a.addEventListener('click', function(){ a.textContent = t().review.downloaded + ' ✓'; });
  });
  var inp = $('#r-file'), dz = $('#r-drop');
  inp.onchange = function(){ if (inp.files && inp.files[0]) handleFile(inp.files[0]); };
  ['dragenter','dragover'].forEach(function(e){ dz.addEventListener(e, function(ev){ ev.preventDefault(); dz.classList.add('over'); }); });
  ['dragleave','drop'].forEach(function(e){ dz.addEventListener(e, function(ev){ ev.preventDefault(); dz.classList.remove('over'); }); });
  dz.addEventListener('drop', function(ev){
    var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (f) handleFile(f);
  });
}

/* đường dẫn file bài tập: data URI khi đã gộp một file, còn lại là file cạnh trang */
function btHref(k){
  if (W.LDLH_BT_DATA && W.LDLH_BT_DATA[k]) return W.LDLH_BT_DATA[k];
  if (W.LDLH_BT_PATH && W.LDLH_BT_PATH[k]) return W.LDLH_BT_PATH[k];
  return W.LDLH_HOMEWORK.FILES[k].file;
}
function btName(k){ return W.LDLH_HOMEWORK.FILES[k].file.split('/').pop(); }

function handleFile(file){
  var T = t().review;
  $('#r-res').className = 'result';
  $('#r-status').innerHTML = '<p class="hint" style="margin-top:.8rem">' + esc(T.reading) + '</p>';
  if (!/\.docx$/i.test(file.name)){ showErr(T.errRead); return; }
  file.arrayBuffer().then(function(buf){
    return W.LDLH_HOMEWORK.parseDocx(buf);
  }).then(function(parsed){
    if (!parsed.type) { showErr(T.errType); return; }
    if (!parsed.tables.length || parsed.text.replace(/\s/g,'').length < 120){ showErr(T.errEmpty); return; }
    var res = W.LDLH_HOMEWORK.grade(parsed, S.lang);
    if (!res){ showErr(T.errType); return; }
    res.fileName = file.name;
    S.review = res;
    $('#r-status').innerHTML = '<p class="hint" style="margin-top:.8rem">' + esc(file.name) + ' · ' +
      esc(res.title) + ' <button class="btn ghost sm" id="r-again" style="margin-left:.5rem">' + esc(T.again) + '</button></p>';
    $('#r-again').onclick = function(){ $('#r-file').value=''; $('#r-status').innerHTML=''; $('#r-res').className='result'; S.review=null; };
    paintFeedback();
    $('#r-res').scrollIntoView({ behavior:'smooth', block:'start' });
  }).catch(function(e){
    showErr(/NO_JSZIP/.test(e && e.message) ? T.errRead : T.errRead);
  });
  function showErr(msg){
    $('#r-status').innerHTML = '<div class="empty" style="margin-top:.8rem">' + esc(msg) + '</div>';
  }
}

function paintFeedback(){
  var T = t().review, r = S.review, today = new Date().toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB');
  var rows = r.items.map(function(i){
    var badge = i.status === 'ok'
      ? '<span class="chip" style="background:#e7f6ee;border-color:#b6e3cb;color:#0d6b43">'+esc(T.ok)+'</span>'
      : '<span class="chip warn">'+esc(T.fix)+'</span>';
    var fixHtml = '';
    if (i.status === 'fix'){
      if (i.quote)  fixHtml += '<p style="margin:0 0 .4rem"><em>'+esc(T.yourWords)+':</em> “'+esc(i.quote)+'”</p>';
      if (i.before) fixHtml += '<p style="margin:0 0 .2rem"><strong>'+esc(T.before)+':</strong> “'+esc(i.before)+'”</p>';
      if (i.after)  fixHtml += '<p style="margin:0"><strong>'+esc(T.after)+':</strong> “'+esc(i.after)+'”</p>';
    }
    return '<tr><td class="k">'+esc(i.part)+'</td><td style="width:108px">'+badge+'</td><td>'+esc(i.note)+
      (fixHtml ? '<div style="margin-top:.5rem;padding-top:.5rem;border-top:1px dashed var(--line);font-size:.84rem">'+fixHtml+'</div>' : '')+'</td></tr>';
  }).join('');

  $('#r-res').innerHTML =
    '<div class="card"><h2>'+esc(T.pdfTitle)+'</h2>' +
      '<p class="note">'+esc(r.title)+'</p>' +
      '<table class="minitable" style="margin-top:.6rem">' +
        '<tr><td class="k">'+esc(T.student)+'</td><td>'+esc(r.info.name || '—')+'</td>' +
            '<td class="k">'+esc(T.role)+'</td><td>'+esc(r.info.role || '—')+'</td></tr>' +
        '<tr><td class="k">'+esc(T.submitted)+'</td><td>'+esc(r.info.date || '—')+'</td>' +
            '<td class="k">'+esc(T.returned)+'</td><td>'+esc(today)+'</td></tr></table>' +
      '<table class="minitable" style="margin-top:.8rem"><tr><th>'+esc(T.summaryHead||T.tableTitle)+'</th><th>'+esc(T.colStatus)+'</th></tr>' +
        '<tr><td class="k">'+esc(T.brightTitle)+'</td><td>'+esc(r.summary.good)+'</td></tr>' +
        '<tr><td class="k">'+esc(T.fix)+'</td><td>'+esc(r.summary.fix)+'</td></tr></table>' +
      '<p class="note" style="margin-top:.7rem">'+esc(T.summary.replace('{ok}', r.counts.ok).replace('{fix}', r.counts.fix))+'</p></div>' +
    '<div class="card"><h3>'+esc(T.tableTitle)+'</h3>' +
      '<table class="minitable"><tr><th>'+esc(T.colPart)+'</th><th>'+esc(T.colStatus)+'</th><th>'+esc(T.colNote)+' · '+esc(T.colFix)+'</th></tr>' +
      rows + '</table></div>' +
    '<div class="card flat" style="background:#e7f6ee;border-color:#b6e3cb"><h3>'+esc(T.brightTitle)+'</h3>' +
      '<ul class="needs" style="columns:1;margin:0">'+r.bright.map(function(b){ return '<li>'+esc(b)+'</li>'; }).join('')+'</ul></div>' +
    '<div class="callout"><strong>'+esc(T.tryTitle)+':</strong> '+esc(r.tryThis)+'</div>' +
    '<p class="note">'+esc(T.disclaimer)+'</p>' +
    '<div class="btnrow"><button class="btn accent" id="r-pdf">'+esc(T.downloadFeedback)+'</button></div>';
  $('#r-res').className = 'result on';
  $('#r-pdf').onclick = pdfReview;
}

function pdfReview(){
  var T = t().review, P = t().pdf, r = S.review,
      today = new Date().toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB'), b = [];
  b.push({ type:'box', title:null, lines:[T.noScore] });
  b.push({ type:'h', text:(S.lang==='vi'?'Tóm tắt nhận xét':'Summary') });
  b.push({ type:'kv', rows:[[T.brightTitle, r.summary.good], [T.fix, r.summary.fix]] });
  b.push({ type:'h', text:T.tableTitle });
  r.items.forEach(function(i){
    b.push({ type:'h', text:i.part + '  —  ' + (i.status==='ok' ? T.ok : T.fix) });
    b.push({ type:'p', text:i.note });
    if (i.quote)  b.push({ type:'note', text:T.yourWords + ': “' + i.quote + '”' });
    if (i.before || i.after){
      var lines = [];
      if (i.before) lines.push(T.before + ': “' + i.before + '”');
      if (i.after)  lines.push(T.after  + ': “' + i.after  + '”');
      b.push({ type:'box', title:null, lines:lines });
    }
  });
  b.push({ type:'box', title:T.brightTitle, lines:r.bright.map(function(x){ return '· ' + x; }) });
  b.push({ type:'box', title:T.tryTitle, lines:[r.tryThis], tone:'dark' });
  b.push({ type:'fill', label:(S.lang==='vi'?'Bản tôi viết lại':'My rewrite'), rows:5 });
  b.push({ type:'note', text:T.disclaimer });
  W.LDLH_PDF.make({ title:T.pdfTitle, subtitle:T.pdfSub + ' · ' + r.title,
    meta:[[T.student, r.info.name], [T.role, r.info.role], [T.submitted, r.info.date], [T.returned, today]],
    blocks:b }, t(), P.fileReview + '_' + r.type);
}

/* ========================================================================
   HƯỚNG DẪN
   ======================================================================== */
function renderGuide(){
  var T = t().guide, vid = String(W.LDLH_GUIDE_VIDEO || '').trim(), yt = vid.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  var video = !vid ? '<div class="empty">'+esc(T.videoSoon)+'</div>'
    : (yt ? '<div class="videobox"><iframe src="https://www.youtube.com/embed/'+esc(yt[1])+'" title="'+esc(T.videoTitle)+'" allowfullscreen loading="lazy"></iframe></div>' : '') +
      '<div class="btnrow"><a class="btn" href="'+esc(vid)+'" target="_blank" rel="noopener">'+esc(T.videoBtn)+'</a></div>';
  $('#page-guide').innerHTML =
    head(T.eyebrow, T.h1, T.lede) +
    '<div class="card"><h2>'+esc(T.videoTitle)+'</h2>' + video + '</div>' +
    '<div class="card"><h2>'+esc(T.howTitle)+'</h2><div class="steplist">' +
      T.how.map(function(h){
        return '<div class="stepitem"><div class="stepnum">'+esc(h[0])+'</div><div>' +
          '<h3>'+esc(h[1])+'</h3><p>'+esc(h[2])+'</p></div></div>';
      }).join('') + '</div></div>' +
    '<div class="card"><h2>'+esc(T.pitfallTitle)+'</h2>' +
      T.pitfalls.map(function(p){ return '<details class="acc"><summary>'+esc(p[0])+'</summary><div class="body">'+esc(p[1])+'</div></details>'; }).join('') +
      '</div>';
}

/* ========================================================================
   XUẤT PDF
   ======================================================================== */
function metaRows(v){
  var P = t().pdf;
  return [[P.forWhom, v.NAME], [P.aboutTask, v.TASK || v.GOAL],
          [t().coach.deadlineLabel, v.DEADLINE],
          [P.created, new Date().toLocaleDateString(S.lang === 'vi' ? 'vi-VN' : 'en-GB')]];
}
function growTitle(letter){
  var row = K.grow.frame[S.lang].filter(function(f){ return f[0]===letter; })[0];
  return row ? row[1] : letter;
}

function pdfGoal(){
  var T = t().goal, P = t().pdf, g = S.goal, b = [];
  b.push({ type:'box', title:(S.lang==='vi'?'Mục tiêu bạn đã viết':'The goal you wrote'), lines:[g.rawGoal] });
  b.push({ type:'h', text:T.resTitle });
  b.push({ type:'p', text:g.total + '/100 ' + T.scoreLabel + ' — ' + T.verdicts[g.verdict] });
  ['S','M','A','R','T'].forEach(function(L, i){
    var p = g.parts[L], nm = K.smart[S.lang][i][1];
    b.push({ type:'h', text:nm + '  (' + p.score + '/' + p.max + ')', letter:L });
    if (p.notes.length) b.push({ type:'bullets', items:p.notes, x:10 });
  });
  if (g.keywords.length) b.push({ type:'box', title:T.kwTitle, lines:g.keywords.map(function(k){ return '· ' + k; }) });
  b.push({ type:'box', title:T.skelTitle, lines:[g.skeleton], tone:'dark' });
  if (g.rewrite) b.push({ type:'box', title:T.yourRewrite + (g.rewriteScore ? ' (' + g.rewriteScore.total + '/100)' : ''), lines:[g.rewrite] });
  else b.push({ type:'fill', label:T.yourRewrite, rows:4 });
  b.push({ type:'h', text:T.testsTitle });
  b.push({ type:'kv', rows:K.smart.tests[S.lang] });
  var meta = g.emp ? [[P.forWhom, g.emp + (g.dept ? ' · ' + g.dept : '')],
                      [P.created, new Date().toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB')]] : undefined;
  if (g.ctx) b.splice(1, 0, { type:'note', text:T.ctxLabel + ': ' + g.ctx });
  W.LDLH_PDF.make({ title:T.h1, subtitle:P.footer, meta:meta, blocks:b }, t(), P.fileGoal);
}

function pdfFrame(){
  var T = t().diag, P = t().pdf, lv = S.diag.level, st = K.dLevels[lv].style,
      sp = W.LDLH_STARTERS[st][S.lang], f = sp[S.diag.meeting || 'm1'],
      note = (S.diag.meeting === 'm2') ? W.LDLH_STARTERS.noteReview[S.lang] : W.LDLH_STARTERS.note[S.lang],
      b = [];
  b.push({ type:'box', title:st + ' · ' + sp.style + '  —  ' + f.label,
           lines:f.head.map(function(h){ return h[0] + ': ' + h[1]; }) });
  if (S.diag.task) b.push({ type:'note', text:(S.lang==='vi'?'Nhiệm vụ: ':'Task: ') + S.diag.task });
  f.sections.forEach(function(sec){
    b.push({ type:'h', text:sec.t + '  ' + sec.e, letter:sec.k });
    b.push({ type:'cap', text:sec.cap });
    b.push({ type:'kv', rows:sec.rows });
  });
  b.push({ type:'note', text:note });
  b.push({ type:'fill', label:(S.lang==='vi'?'Ghi chú của tôi trong và sau cuộc trò chuyện':'My notes during and after the conversation'), rows:5 });
  var file = (S.diag.meeting === 'm2' ? P.fileFollow : P.fileStarter) + '_' + st + '_' + lv;
  W.LDLH_PDF.make({ title:T.starterTitle, subtitle:f.label, badge:lv,
                    meta:[[P.forWhom, S.diag.name + (S.diag.dept ? ' · ' + S.diag.dept : '')], [P.aboutTask, S.diag.task],
                          [P.created, new Date().toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB')]],
                    blocks:b }, t(), file);
}


function pdfCoachD(){
  var T = t().coach, P = t().pdf, c = S.coach, lv = c.level, st = K.dLevels[lv].style,
      sp = W.LDLH_STARTERS[st][S.lang], f = sp[c.meeting || 'm1'],
      note = (c.meeting === 'm2') ? W.LDLH_STARTERS.noteReview[S.lang] : W.LDLH_STARTERS.note[S.lang],
      b = [];
  b.push({ type:'box', title:st + ' · ' + sp.style + '  —  ' + f.label,
           lines:f.head.map(function(h){ return h[0] + ': ' + h[1]; }) });
  if (c.vars.SIT)  b.push({ type:'p', text:T.dCtxSit + ': ' + c.vars.SIT });
  if (c.vars.GOAL) b.push({ type:'p', text:T.dCtxGoal + ': ' + c.vars.GOAL });
  f.sections.forEach(function(sec){
    b.push({ type:'h', text:sec.t + '  ' + sec.e, letter:sec.k });
    b.push({ type:'cap', text:sec.cap });
    b.push({ type:'kv', rows:sec.rows.map(function(r){ return [r[0], E.personalizeStarterLine(r[1], c.vars)]; }) });
  });
  b.push({ type:'note', text:note });
  b.push({ type:'fill', label:(S.lang==='vi'?'Ghi chú của tôi trong và sau cuộc trò chuyện':'My notes during and after the conversation'), rows:5 });
  var file = (c.meeting === 'm2' ? P.fileFollow : P.fileStarter) + '_' + st + '_' + lv;
  W.LDLH_PDF.make({ title:T.dResTitle, subtitle:f.label, badge:lv,
                    meta:[[P.forWhom, c.vars.NAME], [P.aboutTask, c.vars.GOAL || c.vars.SIT],
                          [P.created, new Date().toLocaleDateString(S.lang==='vi'?'vi-VN':'en-GB')]],
                    blocks:b }, t(), file);
}

function pdfProblem(p){
  var T = t().coach, P = t().pdf, b = [];
  b.push({ type:'box', title:T.probByDTitle + ' (' + p.level + ')', lines:[p.byD], tone:'dark' });
  p.steps.forEach(function(s){
    b.push({ type:'h', text:s.t, letter:s.k });
    b.push({ type:'cap', text:s.cap });
    b.push({ type:'kv', rows:s.lines });
  });
  b.push({ type:'box', title:T.checkTitle, lines:p.checklist.map(function(x){ return '☐ ' + x; }) });
  W.LDLH_PDF.make({ title:p.title, subtitle:(S.coach.vars.TASK || P.footer), badge:S.coach.level, meta:metaRows(S.coach.vars), blocks:b }, t(), P.fileProblem + '_' + S.coach.level);
}

function pdfAcc(a){
  var T = t().coach, P = t().pdf, b = [];
  b.push({ type:'box', title:T.rememberTitle, lines:a.remember.map(function(x){ return '· ' + x; }), tone:'dark' });
  a.steps.forEach(function(s){
    b.push({ type:'h', text:growTitle(s.letter), letter:s.letter });
    b.push({ type:'cap', text:s.cap });
    b.push({ type:'kv', rows:s.lines });
  });
  b.push({ type:'h', text:T.commitTitle });
  b.push({ type:'kv', rows:a.commitCriteria.map(function(x){ return [x[0], x[1] + ' — ' + x[2]]; }) });
  b.push({ type:'h', text:T.reactTitle });
  b.push({ type:'kv', rows:a.reactions.map(function(x){ return [x[1], x[2]]; }) });
  b.push({ type:'box', title:T.checkTitle, lines:a.checklist.map(function(x){ return '☐ ' + x; }) });
  W.LDLH_PDF.make({ title:a.title, subtitle:(S.coach.vars.TASK || P.footer), badge:S.coach.level, meta:metaRows(S.coach.vars), blocks:b }, t(), P.fileAcc + '_' + S.coach.level);
}

function pdfSbia(s){
  var T = t().coach, P = t().pdf, b = [];
  b.push({ type:'note', text:s.purpose });
  b.push({ type:'h', text:T.sbiaCor });
  b.push({ type:'kv', rows:s.corrective.map(function(r){ return [r[0] + ' · ' + r[1], r[2]]; }) });
  b.push({ type:'h', text:T.sbiaPos });
  b.push({ type:'kv', rows:s.positive.map(function(r){ return [r[0] + ' · ' + r[1], r[2]]; }) });
  b.push({ type:'h', text:T.sbiaKeys });
  b.push({ type:'kv', rows:s.keys });
  b.push({ type:'fill', label:(S.lang==='vi'?'Script SBIA của tôi':'My SBIA script'), rows:5 });
  W.LDLH_PDF.make({ title:s.title, subtitle:(S.coach.vars.TASK || P.footer), meta:metaRows(S.coach.vars), blocks:b }, t(), P.fileSbia);
}

function pdf5A(A, mine){
  var P = t().pdf, b = [{ type:'note', text:t().coach.a5Lede }];
  A.rows.forEach(function(r, i){
    b.push({ type:'h', text:r[1] + '  ' + r[0], letter:String(i+1) });
    b.push({ type:'p', text:r[2] });
    b.push({ type:'box', title:null, lines:['“' + (mine && mine[i] ? mine[i] : r[3]) + '”'] });
  });
  b.push({ type:'fill', label:(S.lang==='vi'?'Điều tôi sẽ làm khác đi, và khi nào tôi báo lại':'What I will do differently, and when I will report back'), rows:5 });
  W.LDLH_PDF.make({ title:A.title, subtitle:P.footer, blocks:b }, t(), P.file5a);
}

/* ========================================================================
   KHUNG CHUNG
   ======================================================================== */
function head(eyebrow, h1, lede){
  return '<div class="pagehead"><div class="eyebrow">'+esc(eyebrow)+'</div><h1>'+esc(h1)+'</h1><p class="lede">'+esc(lede)+'</p></div>';
}

var PAGES = ['home','goal','diag','coach','review','guide'];
var DIAG_SUBS = ['d','s','talk'];
function go(p, sub){
  S.page = p; S.sub = sub || '';
  PAGES.forEach(function(x){ $('#page-'+x).classList.toggle('on', x===p); });
  $$('.navitem').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-go')===p); });
  $('#sidebar').classList.remove('open'); $('#backdrop').classList.remove('on');
  markSub();
  try { history.replaceState(null, '', '#' + p + (sub ? '-' + sub : '')); } catch(e){}
  if (p === 'diag' && sub){
    var target = $('#sec-' + sub), hint = $('#d-hint');
    if (target && S.diag){ if (hint) hint.style.display = 'none'; setTimeout(function(){ target.scrollIntoView({ behavior:'smooth', block:'start' }); }, 30); return; }
    if (sub !== 'd' && hint){
      hint.textContent = t().diag.needDiagFirst; hint.style.display = 'block';
      setTimeout(function(){ hint.scrollIntoView({ behavior:'smooth', block:'center' }); }, 30); return;
    }
  }
  if (p === 'coach' && sub){ openCoach(sub); return; }
  W.scrollTo({ top:0, behavior:'smooth' });
}
function markSub(){
  $$('.navsub').forEach(function(b){
    var p = b.getAttribute('data-go'), sub = b.getAttribute('data-sub');
    b.classList.toggle('on', S.page === p && (p === 'coach' ? S.coachTab === sub : S.sub === sub));
  });
}

function renderNav(){
  var N = t().nav;
  $('#nav').innerHTML =
    '<button class="navitem" data-go="home"><span class="navstep">⌂</span>'+esc(N.home)+'</button>' +
    '<div class="navlabel">'+esc(t().navKey)+'</div>' +
    '<button class="navitem" data-go="goal"><span class="navstep">01</span>'+esc(N.goal)+'</button>' +
    '<button class="navitem" data-go="diag"><span class="navstep">02</span>'+esc(N.diag)+'</button>' +
    N.diagSub.map(function(x, i){ return '<button class="navsub" data-go="diag" data-sub="'+DIAG_SUBS[i]+'">'+esc(x)+'</button>'; }).join('') +
    '<button class="navitem" data-go="coach"><span class="navstep">03</span>'+esc(N.coach)+'</button>' +
    t().coach.pick.map(function(f){ return '<button class="navsub" data-go="coach" data-sub="'+f[0]+'">'+esc(f[1])+'</button>'; }).join('') +
    '<button class="navitem" data-go="review"><span class="navstep">04</span>'+esc(N.review)+'</button>' +
    '<div class="navsep"></div>' +
    '<button class="navitem" data-go="guide"><span class="navstep">?</span>'+esc(N.guide)+'</button>';
  $$('.navitem').forEach(function(b){ b.onclick = function(){ go(b.getAttribute('data-go')); }; });
  $$('.navsub').forEach(function(b){ b.onclick = function(){ go(b.getAttribute('data-go'), b.getAttribute('data-sub')); }; });
}

/* ========================================================================
   ĐĂNG NHẬP · dữ liệu riêng của từng lãnh đạo (trên máy này hoặc trên máy chủ)
   ======================================================================== */
function renderAuthBar(){
  var A = t().auth, box = $('#authbar'); if (!box) return;
  box.innerHTML = ST.user()
    ? (ST.isTrainer() ? '<button class="authbtn" id="auth-class">'+esc(A.classBtn)+'</button>' : '') +
      '<span class="authuser" title="'+esc(A.signedAs)+' '+esc(ST.user())+'">'+esc(ST.user())+'</span><button class="authbtn" id="auth-out">'+esc(A.logout)+'</button>'
    : '<button class="authbtn" id="auth-open">'+esc(A.openBtn)+'</button>';
  if ($('#auth-out')) $('#auth-out').onclick = function(){ ST.logout(); };
  if ($('#auth-open')) $('#auth-open').onclick = function(){ openAuth(); };
  if ($('#auth-class')) $('#auth-class').onclick = openClass;
}
function openAuth(msg, mode){
  var A = t().auth, m = $('#authmodal');
  if (!m){ m = D.createElement('div'); m.id = 'authmodal'; m.className = 'modalwrap'; D.body.appendChild(m); }
  if (ST.mustChange()){ openChangePass(); return; }
  if (ST.server) mode = 'login';
  if (!mode){ try { mode = Object.keys(JSON.parse(localStorage.getItem('ldlh-users') || '{}')).length ? 'login' : 'register'; } catch(e){ mode = 'login'; } }
  m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
    '<h2 id="auth-title">'+esc(ST.server ? A.titleServer : A.title)+'</h2><p class="sub">'+esc(msg || (ST.server ? A.ledeServer : A.lede))+'</p>' +
    (ST.server ? '' : '<div class="tabs authtabs"><button class="btn ghost sm'+(mode==='login'?' on':'')+'" data-amode="login">'+esc(A.tabLogin)+'</button>' +
      '<button class="btn ghost sm'+(mode==='register'?' on':'')+'" data-amode="register">'+esc(A.tabRegister)+'</button></div>') +
    '<form id="auth-form" autocomplete="on">' +
      '<label class="f" for="auth-u">'+esc(A.user)+'</label><input type="text" id="auth-u" autocomplete="username" required>' +
      '<label class="f" for="auth-p">'+esc(A.pass)+'</label><input type="password" id="auth-p" autocomplete="'+(mode==='login'?'current-password':'new-password')+'" required>' +
      (mode === 'register' ? '<label class="f" for="auth-p2">'+esc(A.pass2)+'</label><input type="password" id="auth-p2" autocomplete="new-password" required>' : '') +
      '<div class="flash" id="auth-err"></div>' +
      '<div class="btnrow"><button class="btn" type="submit" id="auth-go">'+esc(mode==='login'?A.loginBtn:A.registerBtn)+'</button>' +
      (ST.server ? '' : '<button class="btn ghost" type="button" id="auth-skip">'+esc(A.skip)+'</button>') + '</div></form>' +
    '<p class="note" style="margin:.9rem 0 0">'+esc(ST.server ? A.noteServer : A.note)+'</p></div>';
  m.classList.add('on');
  $$('[data-amode]', m).forEach(function(b){ b.onclick = function(){ openAuth(msg, b.getAttribute('data-amode')); }; });
  if ($('#auth-skip')) $('#auth-skip').onclick = closeAuth;
  setTimeout(function(){ var u = $('#auth-u'); if (u) u.focus(); }, 30);
  $('#auth-form').onsubmit = function(e){
    e.preventDefault();
    var u = $('#auth-u').value, p = $('#auth-p').value, err = $('#auth-err'), btn = $('#auth-go');
    if (mode === 'register' && p !== $('#auth-p2').value){ flash(err, A.err.mismatch, true); return; }
    btn.disabled = true; btn.textContent = A.working;
    (mode === 'login' ? ST.login(u, p) : ST.register(u, p))
      .then(function(){ if (ST.mustChange()) openChangePass(); else closeAuth(); })
      .catch(function(code){ flash(err, A.err[code] || A.err.other, true); btn.disabled = false; btn.textContent = mode==='login'?A.loginBtn:A.registerBtn; });
  };
}
function modalBox(){
  var m = $('#authmodal');
  if (!m){ m = D.createElement('div'); m.id = 'authmodal'; m.className = 'modalwrap'; D.body.appendChild(m); }
  m.classList.add('on');
  return m;
}
function openChangePass(){
  var A = t().auth, m = modalBox();
  m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
    '<h2 id="auth-title">'+esc(A.changeTitle)+'</h2><p class="sub">'+esc(A.changeLede)+'</p>' +
    '<form id="pass-form">' +
      '<label class="f" for="auth-n">'+esc(A.newPass)+'</label><input type="password" id="auth-n" autocomplete="new-password" required>' +
      '<label class="f" for="auth-n2">'+esc(A.pass2)+'</label><input type="password" id="auth-n2" autocomplete="new-password" required>' +
      '<div class="flash" id="auth-err"></div>' +
      '<div class="btnrow"><button class="btn" type="submit" id="auth-go">'+esc(A.changeBtn)+'</button>' +
      '<button class="btn ghost" type="button" id="auth-cancel">'+esc(A.logout)+'</button></div></form></div>';
  $('#auth-cancel').onclick = function(){ ST.logout(); if (!ST.server) closeAuth(); };
  $('#pass-form').onsubmit = function(e){
    e.preventDefault();
    var p = $('#auth-n').value, err = $('#auth-err'), btn = $('#auth-go');
    if (p !== $('#auth-n2').value){ flash(err, A.err.mismatch, true); return; }
    btn.disabled = true; btn.textContent = A.working;
    ST.changePassword(p).then(closeAuth)
      .catch(function(code){ flash(err, A.err[code] || A.err.other, true); btn.disabled = false; btn.textContent = A.changeBtn; });
  };
}

/* ---- giảng viên: xem và tải dữ liệu cả lớp ---- */
function classRows(list){
  var A = t().auth, rows = [];
  list.forEach(function(s){
    var emp = {}; s.data.employees.forEach(function(e){ emp[e.id] = e; });
    function add(type, rec, text, level){
      var e = emp[rec.empId] || {};
      rows.push([s.username, e.name || '', e.dept || '', type, fmtDate(rec.date), text, level || '', rec.score != null ? rec.score : '']);
    }
    s.data.goals.forEach(function(g){ add(A.typeGoal, g, [g.sentence, g.ctx].filter(Boolean).join(' · ')); });
    s.data.diags.forEach(function(d){ add(A.typeDiag, d, [d.task, d.desc].filter(Boolean).join(' · '), d.level); });
  });
  return rows;
}
function csvCell(v){
  v = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;   /* không cho Excel chạy như công thức */
  return '"' + v.replace(/"/g,'""') + '"';
}
function downloadCsv(rows){
  var csv = '\ufeff' + [t().auth.cols].concat(rows).map(function(r){ return r.map(csvCell).join(','); }).join('\r\n');
  var a = D.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }));
  a.download = 'du-lieu-lop.csv';
  D.body.appendChild(a); a.click(); a.remove();
}
function openClass(){
  var A = t().auth, m = modalBox();
  function frame(body){
    m.innerHTML = '<div class="modal wide" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
      '<h2 id="auth-title">'+esc(A.classTitle)+'</h2>' + body +
      '<div class="btnrow"><button class="btn" type="button" id="class-csv" disabled>'+esc(A.exportCsv)+'</button>' +
      '<button class="btn ghost" type="button" id="auth-cancel">'+esc(A.close)+'</button></div></div>';
    $('#auth-cancel').onclick = closeAuth;
  }
  frame('<p class="sub">'+esc(A.working)+'</p>');
  ST.classData().then(function(list){
    var rows = classRows(list);
    var body = list.map(function(s){
      var mine = rows.filter(function(r){ return r[0] === s.username; });
      var status = !s.activated ? A.notActivated : A.counts.replace('{g}', s.data.goals.length).replace('{d}', s.data.diags.length);
      return '<details><summary><b>'+esc(s.username)+'</b> · '+esc(status)+'</summary>' +
        (mine.length ? '<ul class="savedlist">' + mine.map(function(r){
          return '<li><div><span class="sd">'+esc([r[4], r[3], r[1], r[2], r[6]].filter(Boolean).join(' · '))+'</span>'+esc(r[5])+'</div></li>';
        }).join('') + '</ul>' : '') + '</details>';
    }).join('');
    frame(body || '<p class="sub">'+esc(A.classEmpty)+'</p>');
    $('#class-csv').disabled = !rows.length;
    $('#class-csv').onclick = function(){ downloadCsv(rows); };
  }).catch(function(){ frame('<p class="sub">'+esc(A.err.network)+'</p>'); });
}
/* Chế độ máy chủ: chưa đăng nhập thì không dùng được app */
function lockApp(){ D.body.classList.toggle('locked', !!(ST.server && !ST.user())); }
function closeAuth(){
  var m = $('#authmodal'); if (m) m.classList.remove('on');
  try { sessionStorage.setItem('ldlh-auth-seen', '1'); } catch(e){}
}
W.addEventListener('ldlh-auth', function(){
  lockApp();
  if (ST.server && !ST.user() && !ST.mustChange()) openAuth();
  renderAuthBar(); refreshLists(); paintSavedGoals();
  if ($('#d-goals') && $('#d-goals').innerHTML) showSavedGoals();
});

function renderAll(){
  $('#tagline').textContent = t().tagline;
  D.documentElement.lang = S.lang;
  renderNav(); renderAuthBar(); renderHome(); renderGoal(); renderDiag(); renderCoach(); renderReview(); renderGuide();
  refreshLists();
  go(S.page, S.page === 'coach' ? '' : S.sub);
}

/* giữ lại những gì đang nhập khi đổi ngôn ngữ */
function snapshotForm(){
  var keep = {};
  $$('#page-goal input[type=text], #page-goal textarea, #page-diag input[type=text], #page-diag textarea').forEach(function(e){ if (e.id) keep[e.id] = e.value; });
  keep.__ticks = {}; ['what','how','mot','conf'].forEach(function(k){ keep.__ticks[k] = ticked(k); });
  return keep;
}
function restoreForm(keep){
  Object.keys(keep).forEach(function(id){ if (id.indexOf('__') === 0) return; var e = $('#'+id); if (e) e.value = keep[id]; });
  ['what','how','mot','conf'].forEach(function(k){ setTicks(k, keep.__ticks[k]); });
  updateTickCount(); paintSavedGoals();
}

function setLang(l){
  if (l === S.lang) return;
  S.lang = l;
  $$('.langtoggle button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-lang')===l); });
  try { localStorage.setItem('slii-lang', l); } catch(e){}
  var keepDiag = S.diag, keepGoal = S.goal, keepCoach = S.coach, keepRev = S.review, form = snapshotForm();
  renderAll();
  restoreForm(form);
  if (keepGoal && S.page === 'goal'){ runGoal(); }
  if (keepDiag && S.page === 'diag'){ runDiag(true); }
  if (keepRev && S.page === 'review'){ S.review = keepRev; paintFeedback(); }
  if (keepCoach && S.page === 'coach'){
    paintFrameTheory();
    if (keepCoach.frame === 'a5'){
      ['from','said','agree','change'].forEach(function(k){
        var el = $('#c-a5'+k); if (el) el.value = keepCoach.vars[k.toUpperCase()] || '';
      });
      runCoach();
    } else if (keepCoach.frame !== 'dlevel'){
      if ($('#c-sit')) $('#c-sit').value = keepCoach.sit || '';
      ['name','task','goal','deadline','well','fact','impact'].forEach(function(k){
        var el = $('#c-'+k); if (el) el.value = keepCoach.vars[k.toUpperCase()] || '';
      });
      runCoach();
      if (S.coach && keepCoach.level){ S.coach.level = keepCoach.level; paintCoachResult(); }
    }
  }
}

D.addEventListener('DOMContentLoaded', function(){
  try { var saved = localStorage.getItem('slii-lang'); if (saved === 'en' || saved === 'vi') S.lang = saved; } catch(e){}
  $$('.langtoggle button').forEach(function(b){
    b.classList.toggle('on', b.getAttribute('data-lang')===S.lang);
    b.onclick = function(){ setLang(b.getAttribute('data-lang')); };
  });
  $('#menubtn').onclick = function(){ $('#sidebar').classList.toggle('open'); $('#backdrop').classList.toggle('on'); };
  $('#backdrop').onclick = function(){ $('#sidebar').classList.remove('open'); $('#backdrop').classList.remove('on'); };
  var h = (location.hash || '').replace('#','').split('-');
  if (PAGES.indexOf(h[0]) > -1){ S.page = h[0]; S.sub = h[1] || ''; if (S.page === 'coach' && S.sub) S.coachTab = S.sub; }
  renderAll();
  lockApp();
  D.body.addEventListener('click', function(e){
    var b = e.target.closest('[data-go]');
    if (b && b.classList.contains('keycard')) go(b.getAttribute('data-go'));
  });
  ST.resume().then(function(ok){
    var seen = false; try { seen = sessionStorage.getItem('ldlh-auth-seen') === '1'; } catch(e){}
    if (ST.mustChange()) openChangePass();
    else if (!ok && (ST.server || !seen)) openAuth();
  });
});
})(window, document);
