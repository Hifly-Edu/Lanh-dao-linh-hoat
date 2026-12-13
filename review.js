/* ==========================================================================
   Lãnh đạo Linh hoạt · Tự rà bài tập về nhà (BT1 · BT2 · BT3)
   Quy ước lấy từ quy trình nhận xét bài tập Servier:
   KHÔNG điểm số · KHÔNG xếp hạng · KHÔNG mức Đạt/Chưa đạt.
   Chỉ hai trạng thái: "Phù hợp" và "Cần chỉnh", kèm trích dẫn và Trước → Sau.
   ========================================================================== */
(function (W) {
'use strict';
var N = W.LDLH_ENGINE.norm;

function has(text, list){
  var t = ' ' + N(text) + ' ';
  for (var i = 0; i < list.length; i++){ if (t.indexOf(N(list[i])) > -1) return list[i]; }
  return null;
}
function countRe(text, re){ return (text.match(re) || []).length; }
/* lấy một đoạn trích thật từ bài của học viên quanh từ khóa */
function quote(text, cue, span){
  if (!cue) return '';
  var t = N(text), i = t.indexOf(N(cue));
  if (i < 0) return '';
  span = span || 60;
  var a = Math.max(0, i - 12), b = Math.min(text.length, i + span);
  return (a > 0 ? '…' : '') + text.slice(a, b).trim() + (b < text.length ? '…' : '');
}

var VAGUE_ACT = ['theo doi them','ho tro khi can','quan tam hon','sat sao hon','dong hanh cung','giup do them','nhac nho them','follow up more','support when needed','keep an eye'];

/* ---------- BT1 · Xác định D và S theo từng nhiệm vụ ---------- */
function bt1(x, L){
  var r = [], T = x;
  var dMentions = (T.match(/\bD[1-4]\b/gi) || []);
  var sMentions = (T.match(/\bS[1-4]\b/gi) || []);
  var taskWords = has(T, ['nhiệm vụ','công việc','đầu việc','mục tiêu','task','goal','assignment']);
  var labelPerson = /\b([A-ZĐÀ-Ỹ][a-zà-ỹ]{1,12})\s+(là|is a?)\s*D[1-4]\b/i.test(T);
  var compWord = has(T, ['năng lực','kỹ năng','kinh nghiệm','đã từng làm','competence','skill','experience','has done']);
  var commWord = has(T, ['cam kết','động lực','tự tin','nhiệt tình','commitment','motivation','confidence','enthusiasm']);
  var dates = countRe(T, /(\d{1,2}[\/.-]\d{1,2})|(thứ\s*[2-7cn])|(tuần|tháng|ngày|weekly|monthly|by \w+day)/gi);
  var verify = has(T, ['báo cáo','email','số liệu','tracker','checklist','biên bản','tôi sẽ thấy','kiểm chứng','report','figures','i will see','evidence']);
  var vague = has(T, VAGUE_ACT);

  /* 1 · D gắn với nhiệm vụ */
  r.push(!labelPerson && taskWords && dMentions.length
    ? ok(L?'D tied to each task':'Gắn D với từng nhiệm vụ',
        L?'You named the task alongside the level, which is exactly how the model is meant to be used.'
         :'Bạn có nêu tên nhiệm vụ kèm cấp độ — đúng cách mô hình được dùng.')
    : fix(L?'D tied to each task':'Gắn D với từng nhiệm vụ',
        labelPerson ? quote(T, (T.match(/\b[A-ZĐÀ-Ỹ][a-zà-ỹ]{1,12}\s+là\s*D[1-4]\b/i)||[''])[0]) : (taskWords ? '' : (L?'(no task named)':'(chưa nêu tên nhiệm vụ)')),
        L?'A development level belongs to a goal, not to a person. The same person can be D4 on one task and D1 on another.'
         :'Cấp độ phát triển gắn với một mục tiêu, không gắn với con người. Cùng một người có thể D4 việc này nhưng D1 việc khác.',
        L?'Minh is a D3' : 'Minh là D3',
        L?'On drafting the promotional brief, Minh is at D3' : 'Ở nhiệm vụ soạn brief tài liệu quảng bá, Minh đang ở D3'));

  /* 2 · tách Năng lực và Cam kết */
  r.push(compWord && commWord
    ? ok(L?'Competence and commitment separated':'Tách Năng lực và Cam kết',
        (L?'You gave evidence on both axes ("':'Bạn có bằng chứng cho cả hai trục ("') + compWord + '", "' + commWord + '").')
    : fix(L?'Competence and commitment separated':'Tách Năng lực và Cam kết', '',
        L?'The diagnosis needs both axes with visible evidence. Competence is what they have already done, not what they could do.'
         :'Chẩn đoán cần đủ hai trục với bằng chứng nhìn thấy được. Năng lực là việc họ đã làm được, không phải tiềm năng.',
        L?'She is capable' : 'Bạn ấy có năng lực',
        L?'Competence: has run this report twice, both accepted first time. Commitment: hesitates before deciding, asks me to confirm.'
         :'Năng lực: đã làm báo cáo này 2 lần, cả 2 lần đạt ngay vòng đầu. Cam kết: còn do dự khi quyết, hay hỏi lại tôi để xác nhận.'));

  /* 3 · S tương thích D */
  var pairs = [], mis = [];
  var re = /D([1-4])[^\n]{0,60}?S([1-4])|S([1-4])[^\n]{0,60}?D([1-4])/gi, m;
  while ((m = re.exec(T)) !== null){
    var d = m[1] || m[4], s = m[2] || m[3];
    if (d && s){ pairs.push([d, s]); if (d !== s) mis.push('D'+d+' → S'+s); }
  }
  r.push(pairs.length && !mis.length
    ? ok(L?'Style matched to level':'Phong cách tương thích cấp độ',
        L?'Each level is paired with its matching style.':'Mỗi cấp độ đi với đúng phong cách tương thích.')
    : (mis.length
      ? fix(L?'Style matched to level':'Phong cách tương thích cấp độ', mis.join(', '),
          L?'D1→S1, D2→S2, D3→S3, D4→S4. A different pairing needs a reason from the evidence: a high D with a low S is over-supervision; a low D with a high S is under-supervision.'
           :'D1→S1, D2→S2, D3→S3, D4→S4. Chọn khác thì phải có lý do từ bằng chứng: D cao mà S thấp là giám sát quá mức; D thấp mà S cao là buông lỏng.',
          mis[0], mis[0].split(' → ')[0] + ' → S' + mis[0].charAt(1))
      : fix(L?'Style matched to level':'Phong cách tương thích cấp độ', '',
          L?'No D–S pair found yet. Write the level and the style you will use side by side for each task.'
           :'Chưa thấy cặp D–S nào. Hãy viết cấp độ và phong cách bạn sẽ dùng cạnh nhau cho từng nhiệm vụ.',
          L?'I will support him more':'Tôi sẽ hỗ trợ bạn ấy nhiều hơn',
          L?'D2 → S2 Coaching: I tell and ask, and explain the why':'D2 → S2 Kèm cặp: tôi vừa nói vừa hỏi, và giải thích vì sao')));

  /* 4 · hành động cụ thể */
  r.push(dates >= 1 && verify && !vague
    ? ok(L?'Concrete leadership actions':'Hành động lãnh đạo cụ thể',
        L?'Your actions carry a timing and a way to verify them.':'Hành động của bạn có mốc thời gian và cách kiểm chứng.')
    : fix(L?'Concrete leadership actions':'Hành động lãnh đạo cụ thể',
        vague ? quote(T, vague) : '',
        L?'Each action needs three things: what you will do, by when, and how you will see it happened. "Follow up more" and "support when needed" cannot be checked.'
         :'Mỗi hành động cần đủ ba thứ: làm gì, đến khi nào, và làm sao bạn thấy được. "Theo dõi thêm", "hỗ trợ khi cần" thì không kiểm chứng được.',
        L?'Follow up more':'Theo dõi thêm',
        L?'15-minute check-in every Tuesday at 9am for 4 weeks; he sends me the draft by email before each one'
         :'Gặp 15 phút sáng thứ Ba hằng tuần trong 4 tuần; trước mỗi buổi bạn ấy gửi tôi bản nháp qua email'));
  return r;
}

/* ---------- BT2 · Câu đối thoại GROW ---------- */
function bt2(x, L){
  var r = [], T = x;
  var verbatim = /["“”'].{8,}["“”']/.test(T);
  var step = /\b(G|R|O|W|Goal|Reality|Options|Way)\b/i.test(T);
  var pair = /\bD[1-4]\b/i.test(T) && /\bS[1-4]\b/i.test(T);
  var reaction = has(T, ['bạn ấy nói','em ấy nói','nhân viên nói','sau đó bạn','phản ứng','đã làm','im lặng rồi','trả lời rằng','they said','he said','she said','then they','reacted','went on to']);
  var onlyVague = has(T, ['hiệu quả hơn','tốt hơn','tích cực hơn','works better','more effective','better']);
  var replacement = has(T, ['câu thay thế','thay bằng','lần sau tôi sẽ nói','đổi thành','instead i would say','replace with','next time i would say']);
  var openQ = /(điều gì|như thế nào|bạn thấy|bạn nghĩ|what|how|which)\s*[^.?!]{0,60}\?/i.test(T);
  var closedOnly = !openQ && /\?/.test(T);

  r.push(verbatim
    ? ok(L?'Verbatim quote':'Câu nói nguyên văn', L?'You wrote the line as it was actually said — that is what makes it reviewable.':'Bạn ghi nguyên văn câu đã nói — nhờ vậy mới soi được.')
    : fix(L?'Verbatim quote':'Câu nói nguyên văn','',
        L?'Write the sentence inside quotation marks, exactly as it came out of your mouth — not a summary of it.'
         :'Viết câu trong ngoặc kép, đúng như bạn đã nói ra — không tóm tắt lại.',
        L?'I asked about his progress':'Tôi có hỏi về tiến độ của bạn ấy',
        L?'"Compared with the goal, where are you now?"':'"So với mục tiêu, em đang ở đâu rồi?"'));

  r.push(step && pair
    ? ok(L?'GROW step and D–S pair named':'Có bước GROW và cặp D–S', L?'The line is placed in the framework and matched to a level and style.':'Câu nói đã được đặt đúng vào khung và gắn với cấp độ, phong cách.')
    : fix(L?'GROW step and D–S pair named':'Có bước GROW và cặp D–S','',
        L?'Say which letter of G-R-O-W the line belongs to, and which D the person was at, so the choice of wording can be judged.'
         :'Nêu câu đó thuộc chữ nào của G-R-O-W, và người nghe đang ở D nào, thì mới xét được cách chọn lời.',
        L?'"What options do you have?"':'"Em có những phương án nào?"',
        L?'Step O · person at D3 · style S3: "What options do you have?"':'Bước O · người ở D3 · phong cách S3: "Em có những phương án nào?"'));

  r.push(reaction && !(onlyVague && !reaction)
    ? ok(L?'Effect described as an observed reaction':'Tác dụng nêu bằng phản ứng quan sát được', L?'You wrote what they actually said or did next.':'Bạn ghi lại điều họ thực sự nói hoặc làm sau đó.')
    : fix(L?'Effect described as an observed reaction':'Tác dụng nêu bằng phản ứng quan sát được',
        onlyVague ? quote(T, onlyVague) : '',
        L?'"It worked better" is a judgement, not evidence. Write what the person said or did right after the line.'
         :'"Hiệu quả hơn" là nhận định, chưa phải bằng chứng. Hãy ghi người đó đã nói gì hoặc làm gì ngay sau câu đó.',
        L?'It worked better':'Hiệu quả hơn',
        L?'He went quiet for a few seconds, then said: "Actually I haven’t checked the source list yet" — and offered to redo it that afternoon'
         :'Bạn ấy im vài giây rồi nói: "Thật ra em chưa rà danh mục nguồn" — và xin làm lại ngay chiều đó'));

  r.push(replacement
    ? ok(L?'Replacement line for the one to stop':'Có câu thay thế cho câu cần dừng', L?'You did the harder half: naming what you will say instead.':'Bạn đã làm phần khó hơn: nói rõ lần sau sẽ nói gì thay vào.')
    : fix(L?'Replacement line for the one to stop':'Có câu thay thế cho câu cần dừng','',
        L?'For every line you want to stop using, write the sentence that replaces it. Without that, the habit comes back under pressure.'
         :'Với mỗi câu bạn muốn dừng, hãy viết câu thay thế. Không có câu thay thế thì lúc áp lực, thói quen cũ sẽ quay lại.',
        L?'I should stop saying "just do it my way"':'Tôi nên bỏ câu "cứ làm theo cách của anh đi"',
        L?'Instead: "This one is tight on compliance, so I’m asking you to send me the draft first. What would make that easier for you?"'
         :'Thay bằng: "Việc này dính Compliance nên anh đề nghị em gửi bản nháp trước. Làm thế nào để việc đó nhẹ cho em?"'));

  if (closedOnly)
    r.push(fix(L?'Open questions for D3–D4':'Câu hỏi mở cho D3–D4','',
      L?'The questions here can be answered yes or no. For D3 and D4, open the question and then stay silent.'
       :'Các câu hỏi ở đây trả lời có/không là xong. Với D3 và D4, hãy hỏi mở rồi im lặng chờ.',
      L?'"Can you handle it?"':'"Em làm được không?"',
      L?'"What is the real challenge here?" (then 3–5 seconds of silence)':'"Thách thức thật sự ở đây là gì?" (rồi im lặng 3–5 giây)'));
  return r;
}

/* ---------- BT3 · Đối thoại ràng buộc trách nhiệm ---------- */
function bt3(x, L){
  var r = [], T = x;
  var g = has(T,['mục tiêu mình đã chốt','nhắc đích','mục tiêu đã thống nhất','goal we agreed','the goal is']);
  var ack = has(T,['tôi biết bạn đã','tôi ghi nhận','cảm ơn bạn đã','anh biết em đã','i know you','i appreciate','thank you for']);
  var noBlame = has(T,['không bàn ai đúng ai sai','không kết tội','không đổ lỗi','not here to work out who','no blame','not about who is right']);
  var fact = /(\d+\s*(lần|ngày|tuần|bản|%|times|days|weeks))|theo kế hoạch|according to the plan/i.test(T);
  var scale = /(1\s*(đến|to|-|–)\s*10)|thang điểm 1|scale of 1/i.test(T);
  var we = has(T,['chúng ta','phần của tôi','phần của bạn','we both','my part','your part']);
  var pushD = has(T,['tôi đề nghị','tôi cần bạn','bạn có thể cân nhắc','bạn có ý tưởng gì','i\'m asking you','i need you to','you might consider','what ideas do you have']);
  var chooseOne = has(T,['bạn chọn cách nào','chọn một hướng','which do you choose','which option']);
  var wBeh = has(T,['bước cụ thể','sẽ làm gì','quay phim','specific steps','what would i see']);
  var wNum = /(\d+\s*(lần|tuần|bản|báo cáo|%|times|weeks|reports))/i.test(T);
  var wTime = /(\d{1,2}[\/.-]\d{1,2})|(\d{1,2}\s*h)|thứ\s*[2-7]|trước ngày|before |by \w+day/i.test(T);
  var wVerify = has(T,['qua email','báo cáo','số liệu','tôi sẽ thấy','thư mục chung','by email','report','figures','i will see']);
  var planB = has(T,['kế hoạch b','phương án dự phòng','plan b','fallback']);
  var sumUp = has(T,['tóm lại','bạn nhắc lại giúp tôi','sum up','say it back']);
  var butAfterPraise = /(tốt|giỏi|ghi nhận|good|well done|appreciate)[^.!?]{0,60}\bnhưng\b|\bbut\b/i.test(T);
  var silence = has(T,['im lặng','3–5 giây','3-5 giây','silence','pause']);

  r.push(g && ack && noBlame
    ? ok('G · ' + (L?'Goal':'Xác định mục tiêu'), L?'You acknowledge first, restate the agreed goal, and say plainly that this is not about blame.':'Bạn công nhận trước, nhắc lại đích đã chốt, và nói rõ không bàn chuyện đúng sai.')
    : fix('G · ' + (L?'Goal':'Xác định mục tiêu'), ack ? quote(T, ack) : '',
        L?'G needs three moves: acknowledge something real they did, restate the agreed goal and date, and say explicitly you are not assigning blame.'
         :'Chữ G cần đủ ba việc: công nhận một điều thật họ đã làm, nhắc lại mục tiêu và mốc đã chốt, và nói rõ bạn không kết tội.',
        L?'We need to talk about why this is late.':'Mình cần nói chuyện về việc tại sao trễ.',
        L?'I know you put real effort into the content. The goal we agreed is the brief clearing Medical on the first pass, before the 20th. I’m not here to work out who was right — I’m here to work out how we get there.'
         :'Tôi biết em đã nỗ lực ở phần nội dung. Mục tiêu mình đã chốt là brief qua Medical ngay vòng đầu, trước ngày 20. Tôi không bàn ai đúng ai sai, tôi bàn cách để đạt kết quả.'));

  r.push(fact && scale && we
    ? ok('R · ' + (L?'Reality':'Đối diện thực trạng'), L?'Facts stated as behavior, a 1–10 self-rating, and the responsibility shared as "we".':'Sự thật nêu bằng hành vi, có thang 1–10 và nhận trách nhiệm bằng chữ "chúng ta".')
    : fix('R · ' + (L?'Reality':'Đối diện thực trạng'), fact ? '' : (L?'(no verifiable fact)':'(chưa có sự thật kiểm chứng được)'),
        L?'R needs: the fact as observable behavior with a figure, a 1–10 commitment self-rating (below 7, go back to O), and "we" when looking at what each side did.'
         :'Chữ R cần: sự thật nêu bằng hành vi kèm con số, tự đánh giá cam kết 1–10 (dưới 7 thì quay lại O), và chữ "chúng ta" khi nhìn phần của mỗi bên.',
        L?'You keep missing deadlines.':'Em cứ trễ hạn suốt.',
        L?'According to the plan the brief was due on the 20th; the last two were returned, about 5 days late each. On a scale of 1 to 10, how committed are you to this? My part is that I didn’t ask about progress early enough — what is yours?'
         :'Theo kế hoạch brief phải xong ngày 20; hai bản gần nhất đều bị trả, trễ khoảng 5 ngày. Từ 1 đến 10 em tự đánh giá mức cam kết của mình thế nào? Phần của tôi là chưa hỏi thăm tiến độ sớm — còn phần của em là gì?'));

  r.push(pushD && chooseOne
    ? ok('O · ' + (L?'Options':'Khám phá giải pháp'), L?'You widen the options and then close on one choice.':'Bạn mở rộng lựa chọn rồi chốt lại một hướng.')
    : fix('O · ' + (L?'Options':'Khám phá giải pháp'), '',
        L?'Open with a general question, then push in the way the level needs — request or require for D1–D2, suggest or draw out for D3–D4 — and finish by having them choose one.'
         :'Mở bằng câu hỏi chung, rồi thôi thúc theo mức D — D1–D2 đề nghị/yêu cầu, D3–D4 đề xuất/khơi gợi — và kết bằng việc để họ chọn một hướng.',
        L?'So just make sure it doesn’t happen again.':'Thôi em cố gắng đừng để lặp lại nữa.',
        L?'What more can we do to get there? … For this one I’m asking you to build the source list before you write. Of the ways we named, which do you choose, and why?'
         :'Chúng ta có thể làm gì hơn nữa để đạt kết quả? … Việc này tôi đề nghị em lập danh mục nguồn trước khi viết. Trong các cách vừa nêu, em chọn cách nào? Vì sao?'));

  var wGot = [wBeh, wNum, wTime, wVerify].filter(Boolean).length;
  r.push(wGot === 4 && sumUp
    ? ok('W · ' + (L?'Way forward':'Lên kế hoạch hành động'), L?'The commitment carries all four criteria and you ask them to say it back.':'Cam kết đủ cả bốn tiêu chí và bạn có yêu cầu họ nhắc lại.')
    : fix('W · ' + (L?'Way forward':'Lên kế hoạch hành động'),
        (L?'Criteria present: ':'Tiêu chí đã có: ') + wGot + '/4' +
        ' (' + [[wBeh,L?'behavior':'hành vi'],[wNum,L?'number':'con số'],[wTime,L?'milestone':'mốc'],[wVerify,L?'verification':'cách kiểm chứng']]
          .filter(function(p){ return !p[0]; }).map(function(p){ return (L?'missing ':'thiếu ')+p[1]; }).join(', ') + ')',
        L?'A commitment is only usable when all four are visible: behavior, number, milestone, and how it is verified. Then ask them to repeat it in their own words.'
         :'Một cam kết chỉ dùng được khi thấy đủ bốn thứ: hành vi, con số, mốc, cách kiểm chứng. Rồi mời họ nhắc lại bằng lời của chính họ.',
        L?'I’ll try to be more careful.':'Em sẽ cố gắng cẩn thận hơn.',
        L?'I’ll send you the draft with the source list before 3pm every Wednesday, for 4 weeks running, starting this week; you can check by email.'
         :'Em sẽ gửi chị bản nháp kèm danh mục nguồn trước 15h thứ Tư, 4 tuần liên tiếp, bắt đầu từ tuần này; chị kiểm tra qua email.'));

  if (butAfterPraise)
    r.push(fix(L?'The word "but" after praise':'Chữ "nhưng" sau lời khen','',
      L?'"But" erases everything in front of it. Use a full stop, or "and".'
       :'Chữ "nhưng" xóa sạch vế đứng trước nó. Hãy dùng dấu chấm, hoặc chữ "và".',
      L?'You did well on content, but the deadline slipped.':'Phần nội dung em làm tốt, nhưng trễ hạn.',
      L?'You did well on content. The deadline is the part I want us to look at today.':'Phần nội dung em làm tốt. Hôm nay tôi muốn mình cùng nhìn phần thời hạn.'));
  if (!planB)
    r.push(fix(L?'Plan B':'Kế hoạch B','',
      L?'Agree now what happens if the result does not come — deciding it in advance keeps the next conversation calm.'
       :'Chốt trước điều gì xảy ra nếu kết quả không như mong đợi — quyết trước thì buổi nói chuyện sau sẽ nhẹ hơn.',
      '', L?'If the source list still isn’t ready by Wednesday, you message me that morning and we cut the scope to two sections.'
          :'Nếu đến thứ Tư danh mục nguồn vẫn chưa xong, em nhắn tôi ngay sáng đó và mình cắt phạm vi còn 2 phần.'));
  if (!silence)
    r.push(fix(L?'Silence after a key question':'Khoảng im lặng sau câu hỏi quan trọng','',
      L?'Mark where you will stay silent. Three to five seconds is what lets the other person own the answer.'
       :'Đánh dấu chỗ bạn sẽ im lặng. Ba đến năm giây chính là khoảng để người kia tự nhận câu trả lời.',
      '', L?'"What is the real obstacle here?" (silence, 3–5 seconds, let them speak first)'
          :'"Trở ngại thật sự ở đây là gì?" (im lặng 3–5 giây, để họ nói trước)'));
  return r;
}

function ok(part, note){ return { part:part, status:'ok', note:note, quote:'', before:'', after:'' }; }
function fix(part, q, note, before, after){ return { part:part, status:'fix', quote:q||'', note:note, before:before||'', after:after||'' }; }

/* ---------- điểm sáng & việc làm thử ---------- */
function bright(items, text, L){
  var good = items.filter(function(i){ return i.status === 'ok'; });
  if (good.length) return good.slice(0,2).map(function(g){ return g.part + ' — ' + g.note; });
  var firstWords = (text || '').trim().split(/\s+/).slice(0,14).join(' ');
  return [ L ? 'You wrote a real situation down rather than a textbook one ("' + firstWords + '…"). That is the part most people skip, and it is what makes the rest worth reviewing.'
             : 'Bạn đã viết ra một tình huống thật thay vì một ví dụ sách vở ("' + firstWords + '…"). Đó là phần nhiều người bỏ qua, và cũng là phần khiến bài đáng rà lại.' ];
}
function tryThis(items, L){
  var f = items.filter(function(i){ return i.status === 'fix'; })[0];
  if (!f) return L ? 'Take one of the lines you wrote into a real one-on-one this week, and note down what the person said right after it.'
                   : 'Tuần này hãy mang một câu bạn đã viết vào một buổi 1:1 thật, và ghi lại người đó nói gì ngay sau câu đó.';
  return (L ? 'Before your next one-on-one, rewrite just this one part — ' : 'Trước buổi 1:1 gần nhất, chỉ viết lại đúng phần này — ')
       + f.part + (L ? ' — using the "After" wording, in your own context.' : ' — theo cách viết ở cột "Sau", bằng bối cảnh của chính bạn.');
}

W.LDLH_REVIEW = {
  types: {
    vi:[['bt1','BT1 · Xác định D và S theo nhiệm vụ','Dán phần bạn đã viết: nhân viên, nhiệm vụ, cấp độ D, phong cách S và các hành động lãnh đạo.'],
        ['bt2','BT2 · Câu đối thoại GROW','Dán câu bạn đã dùng, bối cảnh, bước GROW, cặp D–S, tác dụng hoặc tác hại và câu thay thế.'],
        ['bt3','BT3 · Đối thoại ràng buộc trách nhiệm','Dán kịch bản G-R-O-W bạn đã viết, kèm phần chốt cam kết và suy ngẫm.']],
    en:[['bt1','HW1 · Diagnosing D and S by task','Paste what you wrote: the person, the task, the D level, the S style and your leadership actions.'],
        ['bt2','HW2 · GROW conversation lines','Paste the line you used, the context, the GROW step, the D–S pair, the effect or the harm, and your replacement line.'],
        ['bt3','HW3 · The accountability conversation','Paste the G-R-O-W script you wrote, with the commitment you closed on and your reflection.']]
  },
  run: function(type, text, lang){
    var L = lang === 'en', items = type === 'bt1' ? bt1(text, L) : (type === 'bt2' ? bt2(text, L) : bt3(text, L));
    return { type:type, items:items, bright:bright(items, text, L), tryThis:tryThis(items, L),
             counts:{ ok:items.filter(function(i){return i.status==='ok';}).length,
                      fix:items.filter(function(i){return i.status==='fix';}).length } };
  }
};
})(window);
