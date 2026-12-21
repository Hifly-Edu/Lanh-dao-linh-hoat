/* ==========================================================================
   Lãnh đạo Linh hoạt · Lưu dữ liệu riêng cho từng lãnh đạo
   Tài khoản (tên đăng nhập + mật khẩu) chỉ nằm trên máy / trình duyệt này.
   Mật khẩu không được lưu: app dùng nó để tạo khóa (PBKDF2) và mã hóa
   toàn bộ dữ liệu (AES-GCM) trước khi ghi vào localStorage.
   Quên mật khẩu thì không mở lại được dữ liệu.

   Khi config.js có địa chỉ máy chủ: đăng nhập và dữ liệu nằm trên Supabase.
   Học viên chỉ đọc/ghi phần của mình, giảng viên đọc được cả lớp
   (phân quyền nằm ở supabase/01-thiet-lap.sql).
   ========================================================================== */
(function (W) {
'use strict';
var USERS_KEY = 'ldlh-users', SESSION_KEY = 'ldlh-session', ITER = 150000;
var cur = null; /* { u, key, data } · máy chủ: { u, id, role, mustChange, data } */
var CFG = W.LDLH_SERVER || {};
var SERVER = !!(CFG.url && CFG.key);
var db = SERVER && W.supabase ? W.supabase.createClient(CFG.url, CFG.key, { auth:{ storage:W.sessionStorage } }) : null;
var queue = Promise.resolve();

function b64(buf){ var s = '', a = new Uint8Array(buf); for (var i=0;i<a.length;i++) s += String.fromCharCode(a[i]); return btoa(s); }
function unb64(s){ var b = atob(s), a = new Uint8Array(b.length); for (var i=0;i<b.length;i++) a[i] = b.charCodeAt(i); return a; }
function users(){ try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); } catch(e){ return {}; } }
function saveUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function norm(u){ return String(u||'').trim().toLowerCase(); }
function ok(){ return !!(W.crypto && W.crypto.subtle && W.localStorage); }
function emptyData(){ return { employees:[], goals:[], diags:[] }; }
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

function derive(pass, salt){
  var enc = new TextEncoder();
  return crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits'])
    .then(function(k){ return crypto.subtle.deriveBits({ name:'PBKDF2', salt:salt, iterations:ITER, hash:'SHA-256' }, k, 512); })
    .then(function(bits){
      var a = new Uint8Array(bits);
      return crypto.subtle.importKey('raw', a.slice(0,32), 'AES-GCM', true, ['encrypt','decrypt'])
        .then(function(key){ return { key:key, check:b64(a.slice(32)) }; });
    });
}
function encrypt(key, obj){
  var iv = crypto.getRandomValues(new Uint8Array(12));
  return crypto.subtle.encrypt({ name:'AES-GCM', iv:iv }, key, new TextEncoder().encode(JSON.stringify(obj)))
    .then(function(c){ return { iv:b64(iv), data:b64(c) }; });
}
function decrypt(key, rec){
  return crypto.subtle.decrypt({ name:'AES-GCM', iv:unb64(rec.iv) }, key, unb64(rec.data))
    .then(function(p){ return JSON.parse(new TextDecoder().decode(p)); });
}
function slug(u){
  return String(u||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d')
    .toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/ /g,'.');
}
function fail(error){ if (error) throw 'network'; }
function fetchData(){
  return db.from('user_data').select('data').eq('user_id', cur.id).maybeSingle().then(function(r){
    fail(r.error);
    cur.data = Object.assign(emptyData(), r.data ? r.data.data : {});
  });
}
function openProfile(id){
  return db.from('profiles').select('username, role, must_change').eq('id', id).maybeSingle().then(function(r){
    fail(r.error);
    if (!r.data) return db.auth.signOut().then(function(){ throw 'nouser'; });
    cur = { u:r.data.username, id:id, role:r.data.role, mustChange:r.data.must_change, data:emptyData() };
    return cur.mustChange ? null : fetchData();
  });
}
/* Ghi lần lượt; trên máy chủ thì đọc bản mới nhất trước để không đè dữ liệu nhập từ máy khác */
function mutate(apply){
  var me = cur;
  var run = queue.then(function(){
    if (cur !== me) throw 'nologin';
    return (SERVER ? fetchData() : Promise.resolve()).then(function(){
      var rec = apply();
      return persist().then(function(){ return rec; });
    });
  });
  queue = run.catch(function(){});
  return run;
}
function persist(){
  if (!cur) return Promise.resolve();
  if (SERVER) return db.from('user_data')
    .upsert({ user_id:cur.id, data:cur.data, updated_at:new Date().toISOString() })
    .then(function(r){ fail(r.error); });
  return encrypt(cur.key, cur.data).then(function(r){
    var all = users(), me = all[norm(cur.u)];
    if (!me) return;
    me.iv = r.iv; me.data = r.data; me.updated = new Date().toISOString();
    saveUsers(all);
  });
}
function keepSession(){
  return crypto.subtle.exportKey('raw', cur.key).then(function(raw){
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ u:cur.u, k:b64(raw) })); } catch(e){}
  });
}
function changed(){ try { W.dispatchEvent(new Event('ldlh-auth')); } catch(e){} }

var Store = {
  supported: ok,
  server: SERVER,
  user: function(){ return cur && !cur.mustChange ? cur.u : null; },
  mustChange: function(){ return !!(cur && cur.mustChange); },
  isTrainer: function(){ return !!(cur && !cur.mustChange && cur.role === 'trainer'); },
  data: function(){ return cur ? cur.data : null; },

  changePassword: function(pass){
    if (!db || !cur) return Promise.reject('nologin');
    var p = String(pass||'');
    if (p.length < 8 || /@123$/.test(p)) return Promise.reject('weak');
    return db.auth.updateUser({ password:p }).then(function(r){
      if (r.error) throw (r.error.code === 'same_password' ? 'same' : r.error.code === 'weak_password' ? 'weak' : 'network');
      return openProfile(cur.id);
    }).then(changed);
  },

  /* ---- giảng viên: dữ liệu cả lớp ---- */
  classData: function(){
    if (!Store.isTrainer()) return Promise.reject('nologin');
    return Promise.all([
      db.from('profiles').select('id, username, must_change').eq('role','student').order('username'),
      db.from('user_data').select('user_id, data, updated_at')
    ]).then(function(res){
      fail(res[0].error); fail(res[1].error);
      var byId = {};
      res[1].data.forEach(function(row){ byId[row.user_id] = row; });
      return res[0].data.map(function(p){
        var row = byId[p.id];
        return { username:p.username, activated:!p.must_change, data:Object.assign(emptyData(), row ? row.data : {}) };
      });
    });
  },

  register: function(u, pass){
    if (SERVER || !ok()) return Promise.reject('unsupported');
    var name = String(u||'').trim();
    if (name.length < 2) return Promise.reject('short-user');
    if (String(pass||'').length < 6) return Promise.reject('short-pass');
    var all = users();
    if (all[norm(name)]) return Promise.reject('exists');
    var salt = crypto.getRandomValues(new Uint8Array(16));
    return derive(pass, salt).then(function(d){
      cur = { u:name, key:d.key, data:emptyData() };
      return encrypt(d.key, cur.data).then(function(r){
        all[norm(name)] = { name:name, salt:b64(salt), check:d.check, iv:r.iv, data:r.data, created:new Date().toISOString() };
        saveUsers(all);
        return keepSession();
      });
    }).then(changed);
  },

  login: function(u, pass){
    if (SERVER){
      if (!db) return Promise.reject('network');
      return db.auth.signInWithPassword({ email:slug(u) + '@slii.local', password:pass }).then(function(r){
        if (r.error) throw (r.error.status >= 400 && r.error.status < 500 && r.error.status !== 429 ? 'badlogin' : 'network');
        return openProfile(r.data.user.id);
      }).then(changed);
    }
    if (!ok()) return Promise.reject('unsupported');
    var me = users()[norm(u)];
    if (!me) return Promise.reject('nouser');
    return derive(pass, unb64(me.salt)).then(function(d){
      if (d.check !== me.check) throw 'badpass';
      return decrypt(d.key, me).then(function(data){
        cur = { u:me.name, key:d.key, data:Object.assign(emptyData(), data) };
        return keepSession();
      });
    }).then(changed);
  },

  resume: function(){
    if (SERVER){
      if (!db) return Promise.resolve(false);
      return db.auth.getSession().then(function(r){
        if (!r.data.session) return false;
        return openProfile(r.data.session.user.id).then(function(){ changed(); return true; });
      }).catch(function(){ cur = null; return false; });
    }
    if (!ok()) return Promise.resolve(false);
    var s; try { s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch(e){ s = null; }
    if (!s) return Promise.resolve(false);
    var me = users()[norm(s.u)];
    if (!me) return Promise.resolve(false);
    return crypto.subtle.importKey('raw', unb64(s.k), 'AES-GCM', true, ['encrypt','decrypt'])
      .then(function(key){ return decrypt(key, me).then(function(data){
        cur = { u:me.name, key:key, data:Object.assign(emptyData(), data) }; changed(); return true; }); })
      .catch(function(){ return false; });
  },

  logout: function(){
    cur = null;
    try { sessionStorage.removeItem(SESSION_KEY); } catch(e){}
    if (db) db.auth.signOut({ scope:'local' });
    changed();
  },

  /* ---- nhân viên ---- */
  employees: function(){ return cur ? cur.data.employees.slice() : []; },
  depts: function(){
    var out = [];
    (cur ? cur.data.employees : []).forEach(function(e){ if (e.dept && out.indexOf(e.dept) === -1) out.push(e.dept); });
    return out;
  },
  findEmployee: function(name, dept){
    if (!cur) return null;
    var n = norm(name), d = norm(dept);
    var list = cur.data.employees.filter(function(e){ return norm(e.name) === n; });
    if (!list.length) return null;
    if (d){ var hit = list.filter(function(e){ return norm(e.dept) === d; })[0]; if (hit) return hit; }
    return list.length === 1 || !d ? list[0] : null;
  },
  upsertEmployee: function(name, dept){
    var e = Store.findEmployee(name, dept);
    if (e){ if (dept && !e.dept) e.dept = dept.trim(); return e; }
    e = { id:uid(), name:String(name).trim(), dept:String(dept||'').trim() };
    cur.data.employees.push(e);
    return e;
  },

  /* ---- mục tiêu ---- */
  saveGoal: function(g){
    if (!cur) return Promise.reject('nologin');
    return mutate(function(){
      var e = Store.upsertEmployee(g.name, g.dept);
      var rec = { id:uid(), empId:e.id, smart:g.smart, ctx:g.ctx, sentence:g.sentence, score:g.score, date:new Date().toISOString() };
      cur.data.goals.push(rec);
      return rec;
    });
  },
  goalsFor: function(name, dept){
    var e = Store.findEmployee(name, dept); if (!e) return [];
    return cur.data.goals.filter(function(g){ return g.empId === e.id; }).sort(function(a,b){ return a.date < b.date ? 1 : -1; });
  },

  /* ---- chẩn đoán ---- */
  saveDiag: function(d){
    if (!cur) return Promise.reject('nologin');
    return mutate(function(){
      var e = Store.upsertEmployee(d.name, d.dept);
      var rec = Object.assign({ id:uid(), empId:e.id, date:new Date().toISOString() }, d);
      delete rec.name; delete rec.dept;
      cur.data.diags.push(rec);
      return rec;
    });
  },
  diagsFor: function(name, dept){
    var e = Store.findEmployee(name, dept); if (!e) return [];
    return cur.data.diags.filter(function(g){ return g.empId === e.id; }).sort(function(a,b){ return a.date < b.date ? 1 : -1; });
  }
};

W.LDLH_STORE = Store;
})(window);
