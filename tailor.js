/* ==========================================================================
   Lãnh đạo Linh hoạt · Phân tích theo đúng ca cụ thể
   Gộp mô tả tự do + tick Năng lực (WHAT/HOW) + tick Cam kết (Động lực/Tự tin)
   thành: cấp độ D, lời giải thích cho từng trục, lưu ý chỗ chưa rõ,
   5–7 nhu cầu và 3–5 hành vi lãnh đạo may đo cho ca này.
   Chạy bằng bộ luật trong trình duyệt, không gọi API.
   ========================================================================== */
(function (W) {
'use strict';
var E = W.LDLH_ENGINE, K = W.LDLH_DATA;

var OVERLOAD = ['quá tải','choáng ngợp','ngộp','nhiều việc quá','không xuể','overwhelmed','overloaded','too much on'];

function shortTask(t){
  t = String(t||'').trim().replace(/\s+/g,' ');
  if (!t) return '';
  var cut = t.split(/[,.;]/)[0];
  if (cut.length > 70) cut = cut.slice(0, 67).replace(/\s+\S*$/,'') + '…';
  return cut.charAt(0).toLowerCase() + cut.slice(1);
}
function fillv(s, v){ return s.replace(/\{NAME\}/g, v.NAME).replace(/\{TASK\}/g, v.TASK); }
function quote(list){ return '"' + list.join('", "') + '"'; }
function levelOf(comp, comm){ var doing = comp > 0, steady = comm >= 0; return doing ? (steady ? 'D4' : 'D3') : (steady ? 'D1' : 'D2'); }

/* ---------------- ứng viên nhu cầu theo cấp độ ---------------- */
/* w: trọng số nền; b: các cờ làm tăng trọng số */
var NEEDS = {
  D1: [
    { w:10, vi:'Mục tiêu rõ ràng cho việc {TASK}: kết quả tốt trông như thế nào, đo bằng gì', en:'A clear goal for {TASK}: what good looks like and how it is measured' },
    { w:9, b:{howLow:3}, vi:'Chỉ dẫn từng bước làm gì và làm thế nào, kèm ví dụ mẫu hoặc biểu mẫu', en:'Step-by-step direction on what to do and how, with an example or template' },
    { w:8, b:{deadline:3}, vi:'Mốc thời gian và các điểm kiểm tra cụ thể', en:'Timelines and specific checkpoints' },
    { w:6, b:{motHigh:3}, vi:'Ghi nhận sự hăng hái và những kỹ năng {NAME} mang từ việc khác sang', en:'Acknowledgment of {NAME}’s enthusiasm and transferable skills' },
    { w:6, b:{monkey:2, overrate:3}, vi:'Giới hạn rõ: việc gì tự quyết, việc gì phải hỏi bạn trước', en:'Clear boundaries: what to decide alone and what to check with you first' },
    { w:5, b:{howLow:2, quality:3}, vi:'Cơ hội làm thử trên một phần nhỏ rồi nhận phản hồi ngay', en:'A chance to try a small part first and get feedback straight away' },
    { w:5, b:{quality:3}, vi:'Phản hồi thường xuyên về tiến độ, nhất là ở những lần làm đầu', en:'Frequent feedback on progress, especially on the first attempts' },
    { w:4, b:{overload:4, deadline:1}, vi:'Biết thứ tự ưu tiên của việc này so với các việc khác', en:'Knowing how this ranks against their other work' },
    { w:4, b:{whatLow:3}, vi:'Một kế hoạch học từng bước: cần học gì trước, học từ ai', en:'A step-by-step learning plan: what to learn first and from whom' }
  ],
  D2: [
    { w:9, b:{motLow:3}, vi:'Một người lắng nghe những băn khoăn của {NAME} trước khi chỉ thêm', en:'Someone to listen to {NAME}’s concerns before more direction' },
    { w:9, vi:'Mục tiêu và vai trò rõ hơn cho việc {TASK}', en:'Clearer goals and roles for {TASK}' },
    { w:7, vi:'Lời giải thích vì sao việc này quan trọng và vì sao làm theo cách này', en:'An explanation of why this matters and why it is done this way' },
    { w:7, b:{howLow:3, quality:3}, vi:'Hướng dẫn thêm đúng phần còn vướng, không dạy lại từ đầu', en:'More direction on exactly the part that is stuck, not a restart' },
    { w:6, vi:'Được tham gia giải quyết vấn đề và đưa ra phương án', en:'Being involved in solving the problem and proposing options' },
    { w:6, b:{motLow:2, confLow:3}, vi:'Trấn an, động viên và ghi nhận từng tiến bộ nhỏ', en:'Reassurance, encouragement and recognition of each small step forward' },
    { w:5, b:{quality:3}, vi:'Phản hồi cụ thể về công việc: chỗ nào đạt, chỗ nào chưa', en:'Specific feedback on the work: what meets the bar and what does not' },
    { w:4, b:{overload:3, motLow:2}, vi:'Góc nhìn: khó khăn ở chặng này là bình thường, ai học việc mới cũng qua', en:'Perspective: struggling at this stage is normal for anyone learning something new' },
    { w:3, b:{overload:4, deadline:2}, vi:'Biết việc nào ưu tiên trước để bớt quá tải', en:'Knowing what comes first so the load feels manageable' }
  ],
  D3: [
    { w:9, vi:'Cơ hội thể hiện năng lực ở việc {TASK}', en:'Opportunities to show their competence on {TASK}' },
    { w:8, vi:'Cơ hội nói ra cảm xúc và những điều còn băn khoăn', en:'Opportunities to express feelings and concerns' },
    { w:7, vi:'Một người để thử ý tưởng (sounding board), không phải người ra đáp án', en:'A sounding board to test ideas with, not someone who hands out answers' },
    { w:7, vi:'Những câu hỏi hay để {NAME} tự tìm cách, thay vì chỉ dẫn', en:'Good questions that let {NAME} find the way, instead of direction' },
    { w:5, b:{confLow:4, underrate:4}, vi:'Được nhắc lại những lần đã làm tốt việc tương tự', en:'Reminders of times they have done similar work well' },
    { w:5, b:{confLow:3}, vi:'Sự tin tưởng và động viên từ bạn', en:'Your trust and encouragement' },
    { w:3, b:{motLow:5, regression:5}, vi:'Làm mục tiêu thú vị hoặc thử thách hơn để kéo động lực lên', en:'Making the goal more interesting or challenging to lift motivation' },
    { w:6, vi:'Ghi nhận năng lực và đóng góp của {NAME}', en:'Recognition of {NAME}’s competence and contributions' },
    { w:3, b:{monkey:3}, vi:'Góp ý khi được hỏi, giúp một tay khi thật sự cần', en:'Input when asked, a hand only when truly needed' }
  ],
  D4: [
    { w:9, vi:'Sự tin tưởng: để {NAME} tự quyết cách làm việc {TASK}', en:'Trust: letting {NAME} decide how to do {TASK}' },
    { w:8, vi:'Được ghi nhận là người đóng góp chính, là chuyên gia', en:'Recognition as a key contributor and expert' },
    { w:7, vi:'Quyền tự chủ và tiếng nói trong các quyết định liên quan', en:'Autonomy and a voice in related decisions' },
    { w:6, vi:'Một mục tiêu và mốc xem lại hai bên đã chốt, dù thưa', en:'A goal and a review point agreed by both of you, however infrequent' },
    { w:5, vi:'Cơ hội sáng tạo và đổi mới cách làm', en:'Opportunities to create and innovate' },
    { w:5, b:{motLow:3}, vi:'Cơ hội dạy và kèm người khác', en:'Opportunities to teach and mentor others' },
    { w:3, b:{motLow:4, regression:4}, vi:'Cơ hội phát triển: một thử thách mới vừa tầm', en:'Room to grow: a fresh, fitting challenge' },
    { w:3, vi:'Nguồn lực khi {NAME} yêu cầu', en:'Resources when {NAME} asks for them' }
  ]
};

/* ---------------- ứng viên hành vi lãnh đạo theo phong cách ---------------- */
var BEH = {
  S1: [
    { w:10, vi:['Đặt mục tiêu','Nói rõ với {NAME} mục tiêu của việc {TASK} và thế nào là làm tốt, có một ví dụ mẫu càng tốt.'], en:['Set the goal','Tell {NAME} the goal for {TASK} and what good looks like, ideally with an example.'] },
    { w:9, b:{howLow:3}, vi:['Chỉ ra và nói cách làm','Đi qua từng bước, làm mẫu phần khó nhất trước rồi để {NAME} làm lại.'], en:['Show and tell how','Walk through each step, demonstrate the hardest part first, then let {NAME} try.'] },
    { w:8, b:{deadline:3}, vi:['Thiết lập thời hạn','Chốt hạn chót và hai, ba mốc kiểm tra ngắn ở giữa.'], en:['Set timelines','Agree the deadline and two or three short checkpoints in between.'] },
    { w:6, b:{quality:4}, vi:['Giám sát sát ở lần đầu','Xem kết quả ngay sau lần làm đầu tiên và sửa sớm khi lệch.'], en:['Monitor closely at first','Check the output right after the first attempt and correct early.'] },
    { w:5, b:{monkey:3, overrate:4}, vi:['Làm rõ vai trò','Nói rõ việc gì {NAME} tự quyết, việc gì phải hỏi bạn trước.'], en:['Clarify roles','Make clear what {NAME} decides alone and what needs your sign-off first.'] },
    { w:4, b:{motHigh:3}, vi:['Ghi nhận sự hăng hái','Một câu ghi nhận ngắn để giữ lửa, rồi quay lại cách làm.'], en:['Acknowledge the enthusiasm','A short word of recognition to keep the energy, then back to the how.'] }
  ],
  S2: [
    { w:10, b:{motLow:3}, vi:['Lắng nghe trước','Mở đầu bằng việc nghe {NAME} nói đang vướng ở đâu và đang thấy thế nào, rồi mới chỉ thêm.'], en:['Listen first','Open by hearing where {NAME} is stuck and how they feel, then add direction.'] },
    { w:8, vi:['Đưa ra lý do','Giải thích vì sao việc {TASK} quan trọng và vì sao nên làm theo cách này.'], en:['Provide the rationale','Explain why {TASK} matters and why this approach works.'] },
    { w:8, b:{howLow:3, quality:3}, vi:['Chỉ dẫn lại phần còn vướng','Chỉ lại đúng phần chưa làm được, kèm ví dụ, không dạy lại từ đầu.'], en:['Re-direct the stuck part','Re-teach only what is not working yet, with an example, not from scratch.'] },
    { w:6, vi:['Hỏi ý kiến','Hỏi {NAME} đề xuất cách làm trước, sau đó bạn bổ sung và cùng chốt.'], en:['Ask for input','Ask {NAME} to propose an approach first, then add yours and agree together.'] },
    { w:6, b:{motLow:2, confLow:3}, vi:['Ghi nhận tiến bộ nhỏ','Khen cụ thể từng bước tiến để kéo động lực và sự tự tin lên.'], en:['Recognise small wins','Praise each specific step forward to rebuild motivation and confidence.'] },
    { w:5, b:{deadline:3}, vi:['Hẹn mốc kiểm tra','Hẹn mốc xem lại ngắn và đều đặn cho tới khi việc chạy ổn.'], en:['Set check-ins','Book short, regular check-ins until the work runs smoothly.'] }
  ],
  S3: [
    { w:10, vi:['Tạo điều kiện tự giải quyết vấn đề','Hỏi "Em định làm thế nào?" và để {NAME} tự đưa ra phương án.'], en:['Facilitate self-reliant problem solving','Ask "How do you plan to do it?" and let {NAME} come up with the options.'] },
    { w:9, vi:['Lắng nghe','Nghe điều {NAME} còn băn khoăn, đừng vội đưa đáp án.'], en:['Listen','Hear what {NAME} is still unsure about; hold back the answer.'] },
    { w:5, b:{confLow:4, underrate:4}, vi:['Nhắc lại thành công trước đây','Nhắc những lần {NAME} đã làm tốt việc tương tự để củng cố sự tự tin.'], en:['Recall past successes','Remind {NAME} of times they did similar work well to build confidence.'] },
    { w:4, b:{motLow:5, regression:5}, vi:['Làm mục tiêu hấp dẫn hơn','Hỏi điều gì sẽ làm việc này thú vị hơn, hoặc thêm một phần thử thách mới.'], en:['Make the goal more engaging','Ask what would make the work more interesting, or add a new challenge.'] },
    { w:7, vi:['Ghi nhận và khích lệ','Ghi nhận cụ thể năng lực và đóng góp của {NAME} ở việc này.'], en:['Acknowledge and encourage','Recognise {NAME}’s specific competence and contribution on this task.'] },
    { w:4, b:{monkey:4}, vi:['Hạn chế chỉ cách làm','Chỉ góp ý khi được hỏi. Thêm chỉ đạo lúc này dễ làm {NAME} thấy không được tin.'], en:['Hold back on direction','Give input only when asked. Extra direction now reads as lack of trust.'] }
  ],
  S4: [
    { w:10, vi:['Chốt mục tiêu và mốc xem lại','Cùng {NAME} chốt kết quả cần đạt của việc {TASK} và một mốc xem lại thưa.'], en:['Agree goal and review point','Agree with {NAME} the outcome for {TASK} and an infrequent review point.'] },
    { w:9, vi:['Trao quyền','Để {NAME} tự quyết cách làm và nguồn lực cần dùng.'], en:['Empower','Let {NAME} decide the approach and the resources to use.'] },
    { w:8, vi:['Ghi nhận chuyên môn','Nói rõ bạn trân trọng điều gì ở chuyên môn và đóng góp của {NAME}.'], en:['Recognise expertise','Say what you value in {NAME}’s expertise and contribution.'] },
    { w:6, vi:['Hỏi mức tham gia','Hỏi {NAME} muốn bạn tham gia ở khâu nào, ở mức nào, rồi làm đúng như vậy.'], en:['Ask how involved to be','Ask {NAME} where and how much they want you involved, then stick to it.'] },
    { w:4, b:{motLow:4, regression:4}, vi:['Thử thách mới','Mời {NAME} kèm người khác hoặc nhận một phần khó hơn.'], en:['Offer a new challenge','Invite {NAME} to mentor someone or take on a harder piece.'] }
  ]
};

function pick(list, flags, n, lang, v){
  return list.map(function(c, i){
    var w = c.w; if (c.b) Object.keys(c.b).forEach(function(f){ if (flags[f]) w += c.b[f]; });
    return { c:c, w:w, i:i };
  }).sort(function(a,b){ return b.w - a.w || a.i - b.i; })
    .slice(0, n)
    .sort(function(a,b){ return a.i - b.i; })
    .map(function(x){ var t = x.c[lang]; return Array.isArray(t) ? [fillv(t[0], v), fillv(t[1], v)] : fillv(t, v); });
}

/* ---------------- phân tích chính ---------------- */
function analyze(inp){
  var L = inp.lang === 'en', lang = L ? 'en' : 'vi';
  var text = (inp.desc || '') + ' ' + (inp.task || '');
  var d = E.diagnose(text, lang), ev = d.evidence;
  var issues = E.readSituation(text, lang).issues.map(function(i){ return i.key; });
  var w = inp.what || 0, h = inp.how || 0, m = inp.mot || 0, c = inp.conf || 0;
  var compTicks = w + h, commTicks = m + c;
  var comp = d.scores.comp, comm = d.scores.comm;

  /* tick Năng lực: 5–7 ô kéo lên làm việc, 1–2 ô kéo về học việc */
  if (compTicks) comp += compTicks >= 5 ? 4 : (compTicks >= 3 ? 1 : -3);
  /* tick Cam kết: 7–8 ô = cam kết cao, 5–6 = khá, 3–4 = biến động, 1–2 = thấp */
  if (commTicks) comm += commTicks >= 7 ? 4 : (commTicks >= 5 ? 1 : (commTicks >= 3 ? -2 : -4));

  var level = levelOf(comp, comm), DL = K.dLevels[level], info = DL[lang];
  var nameV = (inp.name || '').trim(), taskV = shortTask(inp.task);
  var v = { NAME: nameV || (L ? 'this person' : 'người này'), TASK: taskV || (L ? 'this task' : 'này') };

  var flags = {
    whatLow: compTicks > 0 && w <= 1, howLow: compTicks > 0 && h <= 1,
    motLow: (commTicks > 0 && m <= 2) || ev.commLow.length > 0,
    motHigh: (commTicks > 0 && m >= 3) || ev.commHigh.length > 0,
    confLow: (commTicks > 0 && c <= 2) || ev.commVar.length > 0,
    overload: E.norm(text) && OVERLOAD.some(function(k){ return E.norm(text).indexOf(E.norm(k)) > -1; })
  };
  issues.forEach(function(k){ flags[k] = true; });

  /* ---- giải thích trục Năng lực ---- */
  var compLines = [];
  if (compTicks){
    compLines.push(L
      ? 'You ticked ' + w + '/4 WHAT items (knows what to do) and ' + h + '/3 HOW items (knows how to do it).'
      : 'Bạn tick ' + w + '/4 ô WHAT (biết việc gì cần làm) và ' + h + '/3 ô HOW (biết làm như thế nào).');
    if (w >= 3 && h <= 1) compLines.push(L ? 'They know what the goal needs more than how to get there.' : 'Người này hiểu mục tiêu cần gì hơn là biết cách làm.');
  } else compLines.push(L ? 'No WHAT/HOW items ticked, so this axis rests on your description only.' : 'Chưa tick ô WHAT/HOW nào, nên trục này chỉ dựa vào phần mô tả của bạn.');
  if (ev.doesAlone.length) compLines.push((L ? 'Works without direction: ' : 'Tự làm được, không cần chỉ dẫn: ') + quote(ev.doesAlone));
  if (ev.compHigh.length)  compLines.push((L ? 'Signs of competence: ' : 'Có dấu hiệu năng lực: ') + quote(ev.compHigh));
  if (ev.compLow.length)   compLines.push((L ? 'Still learning: ' : 'Đang học việc: ') + quote(ev.compLow));
  if (ev.needsDir.length)  compLines.push((L ? 'Needs direction: ' : 'Cần chỉ dẫn: ') + quote(ev.needsDir));
  compLines.push((L ? 'Typical signs at this level: ' : 'Dấu hiệu thường gặp ở cấp độ này: ') + info.signs.slice(0, 2).join('; ').toLowerCase() + '.');

  /* ---- giải thích trục Cam kết ---- */
  var commLines = [];
  if (commTicks){
    commLines.push(L
      ? 'You ticked ' + m + '/4 Motivation items and ' + c + '/4 Confidence items.'
      : 'Bạn tick ' + m + '/4 ô Động lực và ' + c + '/4 ô Tự tin.');
    if (m >= 3 && c <= 2) commLines.push(L ? 'Motivation is there, but confidence is not steady yet.' : 'Động lực có, nhưng sự tự tin chưa vững.');
    else if (m <= 2 && c >= 3) commLines.push(L ? 'Confident, but motivation for this goal is dropping (common when a strong performer regresses).' : 'Tự tin, nhưng động lực với mục tiêu này đang giảm (hay gặp khi người giỏi thoái trào).');
  } else commLines.push(L ? 'No Motivation/Confidence items ticked, so this axis rests on your description only.' : 'Chưa tick ô Động lực/Tự tin nào, nên trục này chỉ dựa vào phần mô tả của bạn.');
  if (ev.commHigh.length) commLines.push((L ? 'High commitment: ' : 'Cam kết cao: ') + quote(ev.commHigh));
  if (ev.commLow.length)  commLines.push((L ? 'Low commitment: ' : 'Cam kết thấp: ') + quote(ev.commLow));
  if (ev.commVar.length)  commLines.push((L ? 'Variable commitment: ' : 'Cam kết biến động: ') + quote(ev.commVar));
  commLines.push((L ? 'Typical signs at this level: ' : 'Dấu hiệu thường gặp ở cấp độ này: ') + info.signs.slice(3, 5).join('; ').toLowerCase() + '.');

  /* ---- chỗ chưa rõ ---- */
  var compText = ev.compHigh.length + ev.doesAlone.length + ev.compLow.length + ev.needsDir.length;
  var commText = ev.commHigh.length + ev.commLow.length + ev.commVar.length;
  var compConflict = (ev.compHigh.length + ev.doesAlone.length) > 0 && (ev.compLow.length + ev.needsDir.length) > 0;
  var commConflict = ev.commHigh.length > 0 && (ev.commLow.length + ev.commVar.length) > 0;
  var compUnclear = Math.abs(comp) <= 2 || compConflict || (!compText && !compTicks);
  var commUnclear = (comm >= -2 && comm <= 1) || commConflict || (!commText && !commTicks);
  var asks = [], alts = [];
  if (compUnclear){
    alts.push(levelOf(-comp || (comp > 0 ? -1 : 1), comm));
    asks = asks.concat(L ? [
      'Has this person completed this exact task before? How many times, and how did it go?',
      'Do they need you to show each step, or only to review the final result?',
      'Last time, which part did you have to correct?'
    ] : [
      'Người này đã từng làm trọn đúng việc này chưa, mấy lần, kết quả ra sao?',
      'Họ cần bạn chỉ từng bước, hay chỉ cần bạn duyệt kết quả cuối?',
      'Lần gần nhất bạn phải sửa lại phần nào?'
    ]);
    if (!compTicks) asks.push(L ? 'Tick the WHAT/HOW items in section 2.' : 'Tick các ô WHAT/HOW ở mục 2.');
  }
  if (commUnclear){
    alts.push(levelOf(comp, comm >= 0 ? -1 : 1));
    asks = asks.concat(L ? [
      'When they took on this task, did they seem excited, worried or indifferent? What did they say?',
      'When it gets hard, do they push through, ask you straight away, or stall?',
      'Has their energy for this task gone up or down lately, and why?'
    ] : [
      'Khi nhận việc này họ nói gì, thể hiện thế nào: hào hứng, lo lắng hay thờ ơ?',
      'Khi gặp khó họ tự xoay xở, hỏi bạn ngay, hay chững lại?',
      'Gần đây động lực của họ với việc này tăng hay giảm, vì sao?'
    ]);
    if (!commTicks) asks.push(L ? 'Tick the Motivation/Confidence items in section 3.' : 'Tick các ô Động lực/Tự tin ở mục 3.');
  }
  alts = alts.filter(function(x, i){ return x !== level && alts.indexOf(x) === i; });
  var ambText;
  if (!compUnclear && !commUnclear){
    ambText = L ? 'What you entered is clear enough for this conclusion.' : 'Dữ kiện bạn nhập đủ rõ cho kết luận này.';
  } else {
    var parts = [];
    if (compUnclear) parts.push(compConflict
      ? (L ? 'your description shows both competence and still-learning signs' : 'mô tả vừa có dấu hiệu làm được việc vừa có dấu hiệu đang học việc')
      : (!compText && !compTicks
        ? (L ? 'there is not enough on competence' : 'chưa đủ thông tin về năng lực')
        : (L ? 'competence sits close to the line between learning and doing' : 'năng lực đang sát ranh giới giữa học việc và làm được việc')));
    if (commUnclear) parts.push(commConflict
      ? (L ? 'commitment shows both high and low signs' : 'cam kết vừa có dấu hiệu cao vừa có dấu hiệu thấp')
      : (!commText && !commTicks
        ? (L ? 'there is not enough on motivation and confidence' : 'chưa đủ thông tin về động lực và sự tự tin')
        : (L ? 'commitment sits close to the line between steady and variable' : 'cam kết đang sát ranh giới giữa ổn định và biến động')));
    ambText = (L ? 'Not fully clear: ' : 'Chỗ chưa rõ: ') + parts.join(L ? '; ' : '; ') + '. ' +
      (alts.length ? (L ? 'So this could also be ' : 'Vì vậy có thể là ') + level + (L ? ' or ' : ' hoặc ') + alts.join(L ? ' or ' : ' hoặc ') + '. ' : '') +
      (L ? 'Add these details below to settle it:' : 'Bạn hãy bổ sung các thông tin sau để làm rõ:');
  }

  var confN = compText + commText + (compTicks ? 2 : 0) + (commTicks ? 2 : 0);
  var confidence = confN === 0 ? 'none' : (confN <= 2 ? 'low' : (confN <= 5 ? 'medium' : 'high'));
  if ((compUnclear || commUnclear) && confidence === 'high') confidence = 'medium';

  return {
    level: level, style: DL.style, scores: { comp: comp, comm: comm }, flags: flags, confidence: confidence,
    compLines: compLines, commLines: commLines,
    ambiguity: { unclear: compUnclear || commUnclear, text: ambText, asks: asks, alts: alts },
    needs: pick(NEEDS[level], flags, 6, lang, v),
    behaviors: pick(BEH[DL.style], flags, 4, lang, v)
  };
}

W.LDLH_TAILOR = { analyze: analyze, shortTask: shortTask };
})(window);
