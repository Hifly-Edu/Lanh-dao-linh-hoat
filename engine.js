/* ==========================================================================
   Lãnh đạo Linh hoạt · Rule-based engine
   Đọc văn bản tự do của học viên (tiếng Việt / tiếng Anh) và sinh gợi ý.
   Không gọi API, không tốn phí, chạy hoàn toàn trong trình duyệt.
   ========================================================================== */
(function (W) {
'use strict';

/* ---------- tiện ích ---------- */
function norm(s){
  return (s||'').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/đ/g,'d').replace(/\s+/g,' ').trim();
}
function hits(text, list){
  var t = ' ' + norm(text) + ' ', raw = ' ' + String(text||'').normalize('NFC').toLowerCase().replace(/\s+/g,' ') + ' ', found = [];
  list.forEach(function(k){
    var n = norm(k), hit;
    if (!n) return;
    if (n.length <= 4) {
      /* từ ngắn: so khớp nguyên từ và giữ dấu, để "sợ" không bắt nhầm "hồ sơ", "mới" không bắt nhầm "mọi" */
      var kw = k.normalize('NFC').toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      hit = new RegExp('(^|[^0-9a-z\u00c0-\u024f\u1e00-\u1eff])' + kw + '(?=$|[^0-9a-z\u00c0-\u024f\u1e00-\u1eff])').test(raw);
    } else {
      hit = t.indexOf(' '+n) > -1 || t.indexOf(n) > -1;
    }
    if (hit && found.indexOf(k) === -1) found.push(k);
  });
  return found;
}
function fill(tpl, vars){
  return String(tpl).replace(/\{\{(\w+)\}\}/g, function(_, k){
    var v = vars[k];
    return (v && String(v).trim()) ? String(v).trim() : (vars.__blank || '(…)');
  });
}

/* ==========================================================================
   A. TỪ ĐIỂN DẤU HIỆU
   ========================================================================== */
var LEX = {
  compHigh: ['thành thạo','thuần thục','có kinh nghiệm','nhiều kinh nghiệm','lão luyện','đã từng làm','làm nhiều lần','làm nhiều rồi','tự làm được','tự làm trọn','làm tốt','rất giỏi','giỏi','chuyên gia','đạt chuẩn','kiểm chứng','vững','nắm chắc','chủ động làm','không cần hướng dẫn','không cần chỉ','senior','experienced','skilled','proven','expert','seasoned','does it well','has done this','done it many times','independently','without direction','masters','competent','veteran'],
  compLow:  ['mới','mới vào','người mới','mới nhận việc','mới chuyển sang','chưa từng','chưa bao giờ','chưa biết','không biết cách','thiếu kinh nghiệm','ít kinh nghiệm','đang học','đang tập','còn lúng túng','còn vụng','sai nhiều','làm sai','bị trả lại','chưa đạt','cần hướng dẫn','cần chỉ','cần đào tạo','non','fresher','junior','new to','never done','inexperienced','learning','doesn\'t know how','does not know how','needs training','needs guidance','makes mistakes','rejected','below standard'],
  commHigh: ['nhiệt tình','hăng hái','hào hứng','háo hức','hăm hở','rất muốn','mong muốn','chủ động','xung phong','sẵn sàng','tự tin','quyết tâm','có động lực','đầy năng lượng','tích cực','eager','enthusiastic','excited','keen','motivated','confident','proactive','volunteers','driven','energetic','committed'],
  commLow:  ['nản','chán nản','nản lòng','thất vọng','vỡ mộng','mất động lực','không còn động lực','muốn bỏ','muốn nghỉ','bỏ cuộc','choáng ngợp','quá tải','lo lắng','sợ sai','sợ','bối rối','căng thẳng','uể oải','lơ là','mệt mỏi','buông','discouraged','frustrated','disillusioned','demotivated','wants to give up','overwhelmed','worried','afraid','anxious','confused','burnt out','checked out','stressed'],
  commVar:  ['do dự','thận trọng','dè dặt','e ngại','ngại','không chắc','chưa chắc','thiếu tự tin','không tự tin','lúc được lúc không','thất thường','không ổn định','tự phản biện','hay hỏi lại','chần chừ','buồn chán','thờ ơ','nhàm','hesitant','cautious','tentative','unsure','not always confident','self-critical','inconsistent','variable','bored','apathetic','second-guesses','holds back'],
  doesAlone:['tự làm được','tự chạy','tự xử lý','tự quyết','không cần tôi','không cần hướng dẫn','làm trọn','độc lập','independently','on their own','without me','self-sufficient','autonomous','handles it alone'],
  needsDir: ['cần tôi','cần hướng dẫn','cần chỉ','phải kèm','phải nhắc','hỏi tôi liên tục','phải sửa lại','tôi làm lại','needs me','needs direction','needs guidance','has to be reminded','i have to redo','asks me constantly']
};

var ISSUE = {
  deadline:   { vi:'Trễ hạn / chưa giao đúng thời điểm', en:'Missed deadline / late delivery',
                k:['trễ','muộn','chậm','quá hạn','không kịp','trễ hạn','deadline','late','overdue','missed the deadline','behind schedule','slipped'] },
  quality:    { vi:'Chất lượng công việc chưa đạt chuẩn', en:'Work quality below standard',
                k:['sai','lỗi','chất lượng','chưa đạt','bị trả lại','phải làm lại','thiếu sót','cẩu thả','sơ sài','error','mistake','quality','below standard','rejected','rework','sloppy','incomplete','inaccurate'] },
  promise:    { vi:'Hứa rồi không thực hiện', en:'Promised but did not deliver',
                k:['hứa','cam kết rồi','nói sẽ','đã hứa','không giữ lời','nói mà không làm','promised','said they would','committed but','didn\'t follow through','broke the commitment'] },
  defensive:  { vi:'Phòng vệ, thanh minh, đổ hoàn cảnh', en:'Defensive, explains it away, blames circumstances',
                k:['thanh minh','biện minh','đổ lỗi','đổ tại','viện cớ','lý do','tại vì','bào chữa','phòng vệ','không nhận','defensive','excuse','blames','justifies','makes excuses','denies','pushes back'] },
  monkey:     { vi:'Giao khoán ngược — nhờ sếp làm hộ', en:'Reverse delegation — asks you to do it',
                k:['nhờ tôi làm','làm hộ','làm thay','tôi phải làm','đẩy việc','giao khoán ngược','con khỉ','hỏi tôi suốt','ỷ lại','asks me to do it','does it for them','i end up doing','dumps it on me','reverse delegation','leans on me'] },
  collab:     { vi:'Phối hợp kém với đồng nghiệp / bộ phận khác', en:'Poor coordination with peers / other teams',
                k:['phối hợp','hợp tác','mâu thuẫn','xung đột','không nói chuyện','bộ phận khác','cross-team','conflict','coordination','doesn\'t communicate','friction','silo'] },
  attitude:   { vi:'Thái độ, cam kết đi xuống', en:'Attitude and commitment declining',
                k:['thái độ','không hợp tác','khó chịu','cãi','im lặng','rút lui','tiêu cực','attitude','uncooperative','negative','withdrawn','pushes back','resistant'] },
  overrate:   { vi:'Tự đánh giá cao hơn thực tế (D2 nghĩ mình D3)', en:'Over-rates themselves (a D2 who thinks they are D3)',
                k:['tự tin quá','nghĩ mình giỏi','không cần chị xem','không cần sếp','tự cho là','chủ quan','overconfident','thinks they\'re','doesn\'t need me to review','overrates'] },
  underrate:  { vi:'Tự đánh giá thấp hơn thực tế (D3 nghĩ mình D2)', en:'Under-rates themselves (a D3 who thinks they are D2)',
                k:['tự ti','không tin mình','sợ không làm được','hỏi lại nhiều','xin xác nhận','underrates','doesn\'t believe they can','keeps checking','seeks reassurance','imposter'] },
  regression: { vi:'Thoái trào — từng tốt, nay đi xuống', en:'Regression — used to be strong, now declining',
                k:['trước đây tốt','từng rất tốt','dạo này','gần đây sa sút','đi xuống','không còn như trước','sa sút','used to be','recently declined','slipping','not like before','dropped off'] }
};

/* ==========================================================================
   B. CHẨN ĐOÁN D TỪ VĂN BẢN TỰ DO
   ========================================================================== */
function diagnose(text, lang){
  var t = text || '';
  var ev = {
    compHigh: hits(t, LEX.compHigh), compLow: hits(t, LEX.compLow),
    commHigh: hits(t, LEX.commHigh), commLow: hits(t, LEX.commLow), commVar: hits(t, LEX.commVar),
    doesAlone: hits(t, LEX.doesAlone), needsDir: hits(t, LEX.needsDir)
  };
  /* bỏ cụm bị cụm dài hơn ở phía ngược lại "nuốt" mất:
     "không cần tôi" không phải "cần tôi", "không tự tin" không phải "tự tin" */
  function prune(a, b){
    var all = [];
    a.forEach(function(k){ ev[k].forEach(function(x){ all.push(norm(x)); }); });
    b.forEach(function(k){
      ev[k] = ev[k].filter(function(x){ var n = norm(x); return !all.some(function(y){ return y.length > n.length && y.indexOf(n) > -1; }); });
    });
  }
  prune(['compHigh','doesAlone'], ['compLow','needsDir']);
  prune(['compLow','needsDir'], ['compHigh','doesAlone']);
  prune(['commHigh'], ['commLow','commVar']);
  prune(['commLow','commVar'], ['commHigh']);
  // trục NĂNG LỰC: dương = làm được việc; âm = đang học việc
  var comp = ev.compHigh.length * 2 + ev.doesAlone.length * 3
           - ev.compLow.length * 2 - ev.needsDir.length * 3;
  // trục CAM KẾT: dương = cao/ổn định; âm = thấp/biến động
  var comm = ev.commHigh.length * 2 - ev.commLow.length * 3 - ev.commVar.length * 2;

  var doing = comp > 0;                 // LÀM VIỆC vs HỌC VIỆC
  var steady = comm >= 0;               // cam kết cao/ổn định vs thấp/biến động
  var level = doing ? (steady ? 'D4' : 'D3') : (steady ? 'D1' : 'D2');

  // độ tin cậy: càng nhiều bằng chứng, càng chắc
  var n = Object.keys(ev).reduce(function(a,k){ return a + ev[k].length; }, 0);
  var conf = n === 0 ? 'none' : (n <= 2 ? 'low' : (n <= 5 ? 'medium' : 'high'));

  // lý giải
  var why = [];
  var L = lang === 'en';
  if (ev.doesAlone.length) why.push((L?'Works without direction → ':'Tự làm được, không cần chỉ dẫn → ') + '"' + ev.doesAlone.join('", "') + '"');
  if (ev.compHigh.length)  why.push((L?'Competence present → ':'Có dấu hiệu năng lực → ') + '"' + ev.compHigh.join('", "') + '"');
  if (ev.compLow.length)   why.push((L?'Still learning → ':'Đang học việc → ') + '"' + ev.compLow.join('", "') + '"');
  if (ev.needsDir.length)  why.push((L?'Needs direction → ':'Cần chỉ dẫn → ') + '"' + ev.needsDir.join('", "') + '"');
  if (ev.commHigh.length)  why.push((L?'Commitment high → ':'Cam kết cao → ') + '"' + ev.commHigh.join('", "') + '"');
  if (ev.commLow.length)   why.push((L?'Commitment low → ':'Cam kết thấp → ') + '"' + ev.commLow.join('", "') + '"');
  if (ev.commVar.length)   why.push((L?'Commitment variable → ':'Cam kết biến động → ') + '"' + ev.commVar.join('", "') + '"');

  return { level: level, style: W.LDLH_DATA.dLevels[level].style,
           competenceAxis: doing ? 'doing' : 'learning',
           commitmentAxis: steady ? 'steady' : 'variable',
           scores: { comp: comp, comm: comm }, evidence: ev, why: why, confidence: conf };
}

/* ==========================================================================
   C. CHẤM MỤC TIÊU SMART (nhấn vào Specific & Relevant)
   ========================================================================== */
var VAGUE = ['tốt hơn','cải thiện','nâng cao','chủ động hơn','cố gắng','nỗ lực','hiệu quả hơn','tích cực hơn','quan tâm hơn','sát sao hơn','phối hợp tốt hơn','chuyên nghiệp hơn','tăng cường','đẩy mạnh','hoàn thiện hơn','nhanh hơn','thường xuyên hơn','better','improve','enhance','more proactive','try harder','be more','increase awareness','strengthen','optimise','optimize','more effective','more professional'];
var PURPOSE = ['để','nhằm','giúp','góp phần','gắn với','phục vụ','vì','hướng tới','liên quan trực tiếp','đóng góp vào','so that','in order to','to support','contributes to','linked to','aligned with','helps','drives','enables'];
var VERIFY  = ['đo lường qua','theo dõi qua','báo cáo','tracker','checklist','dashboard','biên bản','số liệu','thống kê','kiểm chứng','xác nhận qua','measured through','tracked through','report','verified by','evidenced by','dashboard'];

function scoreGoal(text, lang){
  var raw = (text||'').trim(), t = norm(raw), L = lang === 'en';
  var out = { raw: raw, parts: {}, total: 0, keywords: [], issues: [], strengths: [] };
  if (!raw) return null;

  var numbers   = raw.match(/\d+([.,]\d+)?\s*(%|triệu|tỷ|ty|k|người|bản|hồ sơ|báo cáo|lần|ngày|tuần|tháng|giờ|phút|khách|đơn|ca|điểm|usd|vnd|đ)?/gi) || [];
  var percents  = raw.match(/\d+([.,]\d+)?\s*%/g) || [];
  var fromTo    = /(từ|from)\s*\d+[^\d]{0,12}\d+|(\d+\s*%?\s*(->|→|lên|to)\s*\d+)/i.test(raw);
  var dates     = raw.match(/(\d{1,2}[\/.-]\d{1,2}([\/.-]\d{2,4})?)|(\d{4})|(q[1-4])|(quý\s*[1-4ivx]+)|(tháng\s*\d{1,2})|(tuần|hằng tuần|hàng tuần|hằng tháng|hàng tháng|mỗi tuần|mỗi tháng|weekly|monthly|quarterly|daily)/gi) || [];
  var byWhen    = /(trước ngày|trước|trong vòng|trong|hạn|đến hết|chậm nhất|by |before |within |no later than|due )/i.test(raw);
  var vagueFound= hits(raw, VAGUE);
  var purpose   = hits(raw, PURPOSE);
  var verify    = hits(raw, VERIFY);
  var words     = raw.split(/\s+/).filter(Boolean).length;

  /* ---- S · Cụ thể (trọng số cao) ---- */
  var s = 0, sNotes = [];
  if (words >= 12) { s += 1; } else { sNotes.push(L?'The sentence is short — an outsider may not picture the same thing.':'Câu còn ngắn — người ngoài đọc có thể hình dung khác bạn.'); }
  if (numbers.length) { s += 1; } else { sNotes.push(L?'No figure at all: add how many, how much, or to what level.':'Chưa có con số nào: thêm bao nhiêu, mức nào, số lượng bao nhiêu.'); }
  if (/(^|\s)(gửi|nộp|hoàn thành|giao|xây dựng|soạn|lập|tổ chức|đào tạo|triển khai|đạt|tăng|giảm|ký|chốt|ra mắt|submit|complete|deliver|build|draft|run|train|launch|reach|increase|reduce|sign|close|publish)/i.test(raw)) { s += 1; }
  else { sNotes.push(L?'No concrete action verb: say what will actually be produced or done.':'Chưa có động từ hành động cụ thể: nói rõ sẽ làm ra cái gì.'); }
  if (!vagueFound.length) { s += 1; }
  else { sNotes.push((L?'Vague wording: ':'Từ ngữ còn mơ hồ: ') + '"' + vagueFound.join('", "') + '" — ' + (L?'replace with an observable behavior.':'thay bằng hành vi quan sát được.')); }
  out.parts.S = { score: s, max: 4, notes: sNotes, weight: 'high' };

  /* ---- M · Đo lường được ---- */
  var m = 0, mNotes = [];
  if (numbers.length) m += 1; else mNotes.push(L?'Add a number so both sides can check the same evidence.':'Thêm con số để hai bên nhìn cùng một bằng chứng.');
  if (percents.length || fromTo) m += 1; else mNotes.push(L?'Consider a baseline → target (from X to Y).':'Cân nhắc mốc đầu → mốc đích (từ X lên Y).');
  if (verify.length) m += 1; else mNotes.push(L?'Say how progress is verified: report, tracker, figures.':'Nói rõ đo bằng gì: báo cáo, tracker, số liệu.');
  out.parts.M = { score: m, max: 3, notes: mNotes, weight: 'normal' };

  /* ---- A · Khả thi ---- */
  var a = 0, aNotes = [];
  if (words >= 8) a += 1;
  if (!/\b(100%|tất cả|toàn bộ|mọi|gấp \d+ lần|all |every |double |triple )/i.test(raw) || numbers.length) a += 1;
  if (/(nguồn lực|hỗ trợ|ngân sách|nhân sự|công cụ|đào tạo|resource|support|budget|headcount|tool|training)/i.test(raw)) a += 1;
  else aNotes.push(L?'Not stated what resources or support make this attainable.':'Chưa nói nguồn lực / hỗ trợ nào giúp mục tiêu khả thi.');
  if (percents.length && parseFloat(percents[0]) > 80 && /tăng|increase/i.test(raw) && !fromTo)
    aNotes.push(L?'That jump looks steep without a baseline — state the starting point.':'Mức tăng có vẻ dốc mà chưa có mốc xuất phát — nêu điểm bắt đầu.');
  out.parts.A = { score: a, max: 3, notes: aNotes, weight: 'normal' };

  /* ---- R · Phù hợp (trọng số cao) ---- */
  var r = 0, rNotes = [];
  if (purpose.length) { r += 2; out.strengths.push((L?'States the why: ':'Có nêu lý do: ') + '"' + purpose.join('", "') + '"'); }
  else rNotes.push(L?'No "why": add what this goal serves — the customer, the team, the strategy.':'Chưa có chữ "để": thêm mục tiêu này phục vụ điều gì — khách hàng, đội nhóm, chiến lược.');
  if (/(khách hàng|nhà phân phối|bệnh nhân|đội nhóm|phòng ban|công ty|tổ chức|doanh thu|chất lượng|tuân thủ|compliance|customer|distributor|patient|team|company|revenue|quality|business)/i.test(raw)) r += 1;
  else rNotes.push(L?'Not linked to anyone who benefits — name the customer, team or standard it serves.':'Chưa gắn với ai được hưởng lợi — nêu khách hàng, đội nhóm hay chuẩn mực nó phục vụ.');
  if (/(quan trọng|ưu tiên|trọng tâm|then chốt|matters|priority|critical|key)/i.test(raw)) r += 1;
  else rNotes.push(L?'Doesn’t say why it matters now — a D2 or D3 especially needs that rationale.':'Chưa nói vì sao quan trọng lúc này — D2 và D3 đặc biệt cần lý do này.');
  out.parts.R = { score: r, max: 4, notes: rNotes, weight: 'high' };

  /* ---- T · Có thời hạn ---- */
  var tt = 0, tNotes = [];
  if (dates.length) tt += 1; else tNotes.push(L?'No date at all — add a deadline.':'Chưa có mốc thời gian nào — thêm hạn chót.');
  if (byWhen) tt += 1; else tNotes.push(L?'Say "by/before" so the deadline is unambiguous.':'Dùng "trước ngày / trong vòng" để hạn chót không mơ hồ.');
  if (/(hằng tuần|hàng tuần|hằng tháng|hàng tháng|mỗi tuần|mỗi tháng|định kỳ|điểm kiểm tra|mốc|weekly|monthly|checkpoint|milestone|review point)/i.test(raw)) tt += 1;
  else tNotes.push(L?'No interim checkpoint — a D1 or D2 needs milestones, not just a final date.':'Chưa có điểm kiểm tra giữa chặng — D1 và D2 cần mốc trung gian, không chỉ hạn cuối.');
  out.parts.T = { score: tt, max: 3, notes: tNotes, weight: 'normal' };

  var got = s + m + a + r + tt, max = 4 + 3 + 3 + 4 + 3;
  out.total = Math.round(got / max * 100);
  out.verdict = out.total >= 80 ? 'good' : (out.total >= 55 ? 'partial' : 'weak');

  /* ---- gợi ý từ khóa còn thiếu ---- */
  var kw = [];
  if (!numbers.length)  kw.push(L?'a number (how many / how much / what level)':'một con số (bao nhiêu / mức nào)');
  if (!percents.length && !fromTo) kw.push(L?'from X to Y (a baseline and a target)':'từ X lên Y (mốc đầu và mốc đích)');
  if (!dates.length || !byWhen) kw.push(L?'before <date>':'trước ngày <ngày/tháng>');
  if (!/(hằng tuần|hàng tuần|hằng tháng|mỗi tuần|weekly|monthly|checkpoint)/i.test(raw)) kw.push(L?'a review point (weekly / monthly)':'điểm kiểm tra (hằng tuần / hằng tháng)');
  if (!verify.length)   kw.push(L?'measured through <report / tracker / figures>':'đo lường qua <báo cáo / tracker / số liệu>');
  if (!purpose.length)  kw.push(L?'so that / in order to <the benefit>':'để / nhằm <lợi ích mang lại>');
  if (vagueFound.length)kw.push(L?'replace "'+vagueFound[0]+'" with an observable behavior':'thay "'+vagueFound[0]+'" bằng hành vi quan sát được');
  out.keywords = kw;

  /* ---- bản viết lại gợi ý ---- */
  var skeleton = L
    ? '<Action verb> <exactly what> from <current figure> to <target figure>, by <date>, so that <who benefits / why it matters>, measured through <report / tracker>, reviewed <weekly / monthly>.'
    : '<Động từ hành động> <đúng cái gì> từ <số hiện tại> lên <số đích>, trước ngày <ngày>, nhằm <ai được lợi / vì sao quan trọng>, đo lường qua <báo cáo / tracker>, xem lại <hằng tuần / hằng tháng>.';
  out.skeleton = skeleton;
  return out;
}

/* ==========================================================================
   D. ĐỌC TÌNH HUỐNG COACHING 1:1
   ========================================================================== */
function readSituation(text, lang){
  var t = text || '', L = lang === 'en', found = [];
  Object.keys(ISSUE).forEach(function(key){
    var h = hits(t, ISSUE[key].k);
    if (h.length) found.push({ key: key, label: L ? ISSUE[key].en : ISSUE[key].vi, score: h.length, cues: h });
  });
  found.sort(function(a,b){ return b.score - a.score; });

  var d = diagnose(t, lang);

  // đoán vài dữ kiện trong câu chữ
  var nameM = t.match(/(?:nhân viên|nhân sự|bạn|em|anh|chị|cậu|employee|my report|teammate|direct report)\s+([A-ZĐÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĂĨŨƠƯẠ-Ỹ][a-zà-ỹ]{1,14})/i);
  var dateM = t.match(/(?:trước ngày|trước|hạn|by|before|due)\s*([\w\/\.\-]{2,12})/i);
  var pctM  = t.match(/\d+([.,]\d+)?\s*%/);

  return {
    issues: found,
    primary: found[0] || null,
    diagnosis: d,
    guess: {
      name:     nameM ? nameM[1] : '',
      deadline: dateM ? dateM[1] : '',
      figure:   pctM  ? pctM[0]  : ''
    },
    empty: !t.trim()
  };
}

/* ==========================================================================
   E. SINH KỊCH BẢN
   ========================================================================== */
function buildStarter(level, vars, lang){
  var style = W.LDLH_DATA.dLevels[level].style;
  var src = W.LDLH_DATA.starters[style][lang];
  var v = Object.assign({ __blank:'(…)' }, vars);
  return {
    style: style, level: level, intent: src.intent, how: src.how,
    steps: [['G', src.G], ['R', src.R], ['O', src.O], ['W', src.W]].map(function(p){
      return { letter: p[0], lines: p[1].map(function(l){ return fill(l, v); }) };
    })
  };
}

function buildFollowUp(level, vars, lang){
  var frame = W.LDLH_DATA.grow.frame[lang];
  var style = W.LDLH_DATA.dLevels[level].style;
  var L = lang === 'en';
  var v = Object.assign({ __blank:'(…)' }, vars);
  var openers = {
    G: L ? ['Last time we agreed: ' + (v.COMMIT || '(…)') + '. Let’s pick that up.',
            'What would you like to focus on in this follow-up?']
         : ['Lần trước mình đã chốt: ' + (v.COMMIT || '(…)') + '. Hôm nay mình nối tiếp chỗ đó.',
            'Buổi theo dõi này bạn muốn tập trung vào điều gì?'],
    R: L ? ['Against what we agreed, where are things now? What actually got done?',
            'What worked, and what got in the way?']
         : ['So với điều đã chốt, hiện giờ đến đâu rồi? Việc nào đã thực sự làm được?',
            'Điều gì đã hiệu quả, và điều gì cản trở?'],
    O: L ? ['Knowing that, what would you keep doing, and what would you change?',
            'What other way could we try for the next stretch?']
         : ['Biết vậy rồi, bạn sẽ giữ lại điều gì và đổi điều gì?',
            'Chặng tới mình có thể thử cách nào khác?'],
    W: L ? ['What is the next commitment — what, how much, by when, and how I’ll see it?',
            'On a scale of 1 to 10, how committed are you? When shall we review again?']
         : ['Cam kết tiếp theo là gì — làm gì, bao nhiêu, khi nào, và tôi sẽ thấy bằng cách nào?',
            'Từ 1 đến 10 bạn cam kết ở mức nào? Mình xem lại vào khi nào?']
  };
  var review = W.LDLH_DATA.accountability[lang].reviewQuestions;
  return {
    style: style, level: level,
    steps: frame.map(function(row){
      return { letter: row[0], title: row[1], lines: openers[row[0]].concat(row[2]), result: row[3] };
    }),
    review: review,
    note: W.LDLH_DATA.grow.note[lang]
  };
}

function buildAccountability(level, vars, lang){
  var A = W.LDLH_DATA.accountability[lang];
  var v = Object.assign({ __blank:'(…)' }, vars);
  var push = A.O.push[level] || A.O.push.D3;
  return {
    title: A.title, subtitle: A.subtitle, useWhen: A.useWhen, remember: A.remember,
    level: level,
    steps: [
      { letter:'G', cap:A.G.cap, lines:A.G.lines.map(function(x){ return [x[0], fill(x[1], v)]; }) },
      { letter:'R', cap:A.R.cap, lines:A.R.lines.map(function(x){ return [x[0], fill(x[1], v)]; }) },
      { letter:'O', cap:A.O.cap, lines:A.O.lines.concat(push).map(function(x){ return [x[0], fill(x[1], v)]; }) },
      { letter:'W', cap:A.W.cap, lines:A.W.lines.map(function(x){ return [x[0], fill(x[1], v)]; }) }
    ],
    commitCriteria: A.commitCriteria, vagueExamples: A.vagueExamples,
    reactions: A.reactions, checklist: A.checklist
  };
}

function buildSBIA(vars, lang){
  var S = W.LDLH_DATA.sbia[lang], L = lang === 'en';
  var v = Object.assign({ __blank:'(…)' }, vars);
  var corrective = L ? [
      ['S','Situation','On ' + (v.TASK||'(the task)') + ', recently…'],
      ['B','Behavior', v.FACT || '(state exactly what you saw or can verify — no labels)'],
      ['I','Impact','I’m concerned this affects ' + (v.IMPACT || '(the result and the team)') + '. Using "I", give your own view, not a verdict on them.'],
      ['A','Ask','Can you help me understand the reasons? What do you think should be done differently to fix this?']
    ] : [
      ['S','Tình huống','Về việc ' + (v.TASK||'(tên việc)') + ', thời gian gần đây…'],
      ['B','Hành vi', v.FACT || '(nêu đúng điều bạn quan sát được hoặc xác minh được — không dán nhãn)'],
      ['I','Tác động','Tôi e rằng điều này ảnh hưởng đến ' + (v.IMPACT || '(kết quả và đội nhóm)') + '. Dùng chữ "tôi" để nêu góc nhìn của mình, không phán xét con người.'],
      ['A','Hỏi','Bạn giúp tôi hiểu rõ hơn lý do được không? Theo bạn, nên làm khác đi thế nào để khắc phục tình trạng này?']
    ];
  var positive = L ? [
      ['S','Situation','On ' + (v.TASK||'(the task)') + ', recently…'],
      ['B','Behavior', v.WELL || '(name exactly what they did well, and whether it repeats)'],
      ['I','Impact','I see this having a positive effect on the team and on you. I imagine you gave this real priority and dedication.'],
      ['A','Ask','With your competence and especially your commitment, I believe we’ll go further. What made this success possible?']
    ] : [
      ['S','Tình huống','Về việc ' + (v.TASK||'(tên việc)') + ', thời gian gần đây…'],
      ['B','Hành vi', v.WELL || '(nêu đúng điều họ đã làm tốt, và có lặp lại hay không)'],
      ['I','Tác động','Tôi thấy điều này ảnh hưởng tích cực đến nhóm và đến bạn. Tôi đoán là bạn đã dành sự ưu tiên và tâm huyết cho việc này.'],
      ['A','Hỏi','Tôi tin với năng lực và đặc biệt là sự cam kết của bạn, nhóm mình sẽ còn tốt hơn nữa. Điều gì đã tạo nên thành công này?']
    ];
  return { title:S.title, purpose:S.purpose, rows:S.rows, tips:S.tips, keys:S.keys, stat:S.stat,
           positive:positive, corrective:corrective };
}

function build5A(vars, lang){
  var A = W.LDLH_DATA.a5[lang];
  return { title: A.title, rows: A.rows };
}


function buildProblemSolving(level, vars, lang){
  var P = W.LDLH_DATA.problemSolving[lang];
  var v = Object.assign({ __blank:'(…)' }, vars);
  return {
    title: P.title, subtitle: P.subtitle, useWhen: P.useWhen, remember: P.remember,
    level: level, byD: P.byD[level] || P.byD.D3, checklist: P.checklist,
    steps: P.steps.map(function(s){
      return {
        k: s.k, t: s.t, cap: s.cap,
        lines: s.lines.map(function(l){ return [l[0], fill(l[1], v)]; })
      };
    })
  };
}

function personalizeStarterLine(line, vars){
  var out = String(line || '');
  var goal = (vars && vars.GOAL && vars.GOAL.trim()) ? vars.GOAL.trim() : '';
  var task = (vars && vars.TASK && vars.TASK.trim()) ? vars.TASK.trim() : goal;
  if (task){
    out = out.replace(/\(tên việc\)/gi, task).replace(/\(the task\)/gi, task);
  }
  if (goal){
    out = out.replace(/\(tên mục tiêu\)/gi, goal).replace(/\(the goal\)/gi, goal);
  }
  return out;
}

W.LDLH_ENGINE = {
  diagnose: diagnose, scoreGoal: scoreGoal, readSituation: readSituation,
  buildStarter: buildStarter, buildFollowUp: buildFollowUp,
  buildAccountability: buildAccountability, buildSBIA: buildSBIA, build5A: build5A,
  buildProblemSolving: buildProblemSolving, personalizeStarterLine: personalizeStarterLine,
  ISSUE: ISSUE, fill: fill, norm: norm
};
})(window);
