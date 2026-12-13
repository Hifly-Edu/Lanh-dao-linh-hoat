/* ==========================================================================
   Tự kiểm tra bài tập về nhà
   · Phần 1: tải 3 file bài tập
   · Phần 2: nộp file .docx đã làm → đọc, rà và trả phiếu nhận xét
   Quy ước nhận xét: KHÔNG điểm số · KHÔNG xếp loại · chỉ Phù hợp / Cần chỉnh
   ========================================================================== */
(function (W) {
'use strict';

var FILES = {
  bt1:{ file:'assets/bt/BT1-Xac-dinh-D-va-S.docx',
        vi:['Bài tập 1','Xác định D và S theo từng nhiệm vụ','Mỗi nhân viên 3–5 nhiệm vụ chính: chẩn đoán cấp độ D, chọn phong cách S tương ứng và viết 3–5 hành động lãnh đạo cụ thể.'],
        en:['Assignment 1','Diagnosing D and S task by task','For each team member, 3\u20135 key tasks: diagnose the D level, choose the matching S style, and write 3\u20135 concrete leadership actions.'] },
  bt2:{ file:'assets/bt/BT2-Cau-doi-thoai-GROW.docx',
        vi:['Bài tập 2','Câu đối thoại GROW trong hội thoại 1:1','Liệt kê câu bạn đã nói hiệu quả và chưa hiệu quả, kèm bối cảnh, bước GROW, cặp D–S và điều đã thực sự xảy ra sau đó.'],
        en:['Assignment 2','GROW lines in the 1:1 conversation','List the lines that worked and the ones that didn\u2019t, with the context, the GROW step, the D\u2013S pair and what actually happened next.'] },
  bt3:{ file:'assets/bt/BT3-Rang-buoc-trach-nhiem.docx',
        vi:['Bài tập 3','Đối thoại ràng buộc trách nhiệm','Viết kịch bản G–R–O–W trước khi role-play, rồi ghi lại 3 câu hiệu quả, câu sẽ ngừng dùng và phần suy ngẫm.'],
        en:['Assignment 3','The accountability conversation','Write the G\u2013R\u2013O\u2013W script before the role-play, then record 3 lines that worked, the lines you will stop using, and your reflection.'] }
};

/* ---------- đọc .docx trong trình duyệt ---------- */
function xmlText(node){
  var out = [];
  (function walk(n){
    if (n.nodeType === 3) return;
    var ln = n.localName;
    if (ln === 't') out.push(n.textContent);
    else if (ln === 'tab') out.push(' ');
    else if (ln === 'br' || ln === 'p') { for (var i=0;i<n.childNodes.length;i++) walk(n.childNodes[i]); out.push('\n'); return; }
    for (var j=0;j<n.childNodes.length;j++) walk(n.childNodes[j]);
  })(node);
  return out.join('').replace(/\n{2,}/g,'\n').trim();
}

function parseDocx(arrayBuffer){
  if (!W.JSZip) return Promise.reject(new Error('NO_JSZIP'));
  return W.JSZip.loadAsync(arrayBuffer).then(function(zip){
    var f = zip.file('word/document.xml');
    if (!f) throw new Error('NOT_DOCX');
    var hdr = zip.file(/word\/header\d*\.xml/)[0];
    return Promise.all([f.async('string'), hdr ? hdr.async('string') : Promise.resolve('')]);
  }).then(function(parts){
    var doc = new DOMParser().parseFromString(parts[0], 'application/xml');
    var headerText = parts[1] ? xmlText(new DOMParser().parseFromString(parts[1],'application/xml').documentElement) : '';
    var body = doc.getElementsByTagName('*');
    var bodyEl = null;
    for (var i=0;i<body.length;i++){ if (body[i].localName === 'body'){ bodyEl = body[i]; break; } }
    if (!bodyEl) throw new Error('NOT_DOCX');

    var blocks = [], inExample = false, tables = [], allText = [];
    for (var c = 0; c < bodyEl.childNodes.length; c++){
      var n = bodyEl.childNodes[c];
      if (n.nodeType !== 1) continue;
      var ln = n.localName;
      if (ln === 'p'){
        var tx = xmlText(n);
        if (!tx) continue;
        allText.push(tx);
        if (/VÍ DỤ MẪU/i.test(tx)) inExample = true;
        else if (/^(BÀI LÀM CỦA BẠN|[A-E]\.\s|SUY NGẪM|Câu đối thoại)/i.test(tx)) inExample = false;
        blocks.push({ kind:'p', text:tx, example:inExample });
      } else if (ln === 'tbl'){
        var rows = [], trs = n.childNodes;
        for (var r = 0; r < trs.length; r++){
          if (trs[r].nodeType !== 1 || trs[r].localName !== 'tr') continue;
          var cells = [], tcs = trs[r].childNodes;
          for (var k = 0; k < tcs.length; k++){
            if (tcs[k].nodeType === 1 && tcs[k].localName === 'tc') cells.push(xmlText(tcs[k]));
          }
          rows.push(cells);
        }
        var flat = rows.map(function(x){ return x.join(' '); }).join(' ');
        if (/VÍ DỤ MẪU/i.test(flat)) inExample = true;
        else if (/^(A\.|B\.|C\.|D\.|E\.)/i.test(flat.trim())) inExample = false;
        var tbl = { kind:'tbl', rows:rows, example:inExample };
        blocks.push(tbl);
        if (!inExample) tables.push(tbl);
        if (!inExample) allText.push(flat);
      }
    }

    var all = allText.join('\n');
    var type = /BT1|XÁC ĐỊNH D\s*&?\s*S|Bài tập về nhà 1/i.test(headerText + ' ' + all) ? 'bt1'
             : /BT3|RÀNG BUỘC TRÁCH NHIỆM|Bài tập về nhà 3/i.test(headerText + ' ' + all) ? 'bt3'
             : /BT2|ĐỐI THOẠI GROW|Bài tập về nhà 2/i.test(headerText + ' ' + all) ? 'bt2' : null;

    /* thông tin học viên lấy từ bảng đầu */
    var info = { name:'', role:'', date:'' };
    blocks.some(function(b){
      if (b.kind !== 'tbl') return false;
      b.rows.forEach(function(row){
        for (var i=0;i<row.length-1;i++){
          var lbl = row[i].toLowerCase();
          if (/họ và tên/.test(lbl) && !info.name) info.name = row[i+1].trim();
          if (/chức danh/.test(lbl) && !info.role) info.role = row[i+1].trim();
          if (/ngày nộp/.test(lbl) && !info.date) info.date = row[i+1].trim();
        }
      });
      return !!(info.name || info.role || info.date);
    });

    return { type:type, info:info, blocks:blocks, tables:tables, text:all, headerText:headerText };
  });
}

/* ---------- các kiểm tra dựa trên bảng người học đã điền ---------- */
function ok(part, note){ return { part:part, status:'ok', note:note, quote:'', before:'', after:'' }; }
function fix(part, q, note, before, after){ return { part:part, status:'fix', quote:q||'', note:note, before:before||'', after:after||'' }; }

function filledRows(tables, minCols){
  var out = [];
  tables.forEach(function(t){
    t.rows.forEach(function(r, i){
      if (i === 0) return;                               // dòng tiêu đề
      if (r.length < (minCols || 4)) return;
      var content = r.slice(1).join('').replace(/\s/g,'');
      // bỏ các ô mẫu chỉ còn nhãn gợi ý
      var real = r.slice(1).join(' ').replace(/Bối cảnh \(nhân viên[^)]*\):|Câu nói:/gi,'').replace(/\s/g,'');
      if (content.length > 8 && real.length > 8) out.push(r);
    });
  });
  return out;
}

function structural(type, p, L){
  var r = [], rows, T = p.text;

  if (type === 'bt1'){
    rows = filledRows(p.tables, 6);
    r.push(rows.length >= 3
      ? ok(L?'Number of tasks filled in':'Số nhiệm vụ đã điền',
          (L?'You filled in ':'Bạn đã điền ')+rows.length+(L?' task rows \u2014 enough to see a pattern across tasks.':' dòng nhiệm vụ — đủ để nhìn ra khuôn mẫu giữa các nhiệm vụ.'))
      : fix(L?'Number of tasks filled in':'Số nhiệm vụ đã điền', rows.length+' '+(L?'rows':'dòng'),
          L?'The exercise asks for 3\u20135 key tasks per person. With fewer, you can\u2019t see how the same person sits at different levels on different tasks \u2014 which is the whole point.'
           :'Bài tập cần 3–5 nhiệm vụ chính cho mỗi người. Ít hơn thì chưa thấy được cùng một người ở các cấp độ khác nhau trên các nhiệm vụ khác nhau — mà đó mới là điều bài này muốn chỉ ra.',
          '', L?'Add two more real tasks for the same person, one you\u2019d hand over and one you\u2019d still teach.'
               :'Thêm hai nhiệm vụ thật nữa của cùng người đó: một việc bạn sẽ giao trọn, một việc bạn vẫn phải dạy.'));

    var mism = [], noEvid = [], noTime = [];
    rows.forEach(function(row){
      var d = (row[3]||'').match(/D([1-4])/i), st = (row[5]||'').match(/S([1-4])/i);
      if (d && st && d[1] !== st[1]) mism.push('D'+d[1]+'→S'+st[1]+' ('+(row[2]||'').slice(0,28)+')');
      if ((row[4]||'').replace(/\s/g,'').length < 15) noEvid.push((row[2]||'').slice(0,28));
      if (!/(\d{1,2}[\/.-]\d{1,2})|tuần|tháng|ngày|thứ\s*[2-7]|hằng|mỗi|weekly|monthly/i.test(row[6]||'')) noTime.push((row[2]||'').slice(0,28));
    });
    r.push(!mism.length && rows.length
      ? ok(L?'Style matched to level':'Phong cách tương thích cấp độ', L?'Every row pairs the level with its matching style.':'Mọi dòng đều ghép cấp độ với đúng phong cách tương thích.')
      : fix(L?'Style matched to level':'Phong cách tương thích cấp độ', mism.join(' · '),
          L?'D1\u2192S1, D2\u2192S2, D3\u2192S3, D4\u2192S4. A different pairing needs a reason from the evidence: a high D with a low S is over-supervision, a low D with a high S is under-supervision.'
           :'D1→S1, D2→S2, D3→S3, D4→S4. Ghép khác thì phải có lý do từ bằng chứng: D cao mà S thấp là giám sát quá mức, D thấp mà S cao là buông lỏng.',
          mism[0] || '', mism.length ? 'D'+mism[0].charAt(1)+' → S'+mism[0].charAt(1) : ''));
    r.push(!noEvid.length && rows.length
      ? ok(L?'Evidence for the diagnosis':'Bằng chứng chẩn đoán', L?'Each row carries visible evidence, not just a label.':'Mỗi dòng đều có bằng chứng nhìn thấy được, không chỉ có nhãn.')
      : fix(L?'Evidence for the diagnosis':'Bằng chứng chẩn đoán', noEvid.slice(0,2).join(' · '),
          L?'Evidence must separate competence (what they have already done) from commitment (motivation and confidence). Competence is not potential.'
           :'Bằng chứng phải tách Năng lực (việc họ đã làm được) khỏi Cam kết (động lực và sự tự tin). Năng lực không phải tiềm năng.',
          L?'Does this task well.':'Làm việc này tốt.',
          L?'Competence: ran this report twice, both accepted first time. Commitment: hesitates before deciding, asks me to confirm.'
           :'Năng lực: đã làm báo cáo này 2 lần, cả 2 lần đạt ngay vòng đầu. Cam kết: còn do dự khi quyết, hay hỏi lại tôi.'));
    r.push(!noTime.length && rows.length
      ? ok(L?'Actions you can check':'Hành động kiểm chứng được', L?'Your actions carry a timing, so you can tell whether they happened.':'Hành động của bạn có mốc thời gian, nên kiểm được là đã làm hay chưa.')
      : fix(L?'Actions you can check':'Hành động kiểm chứng được', noTime.slice(0,2).join(' · '),
          L?'Each action needs what you will do, by when, and how you will see it happened. "Follow up more" cannot be checked.'
           :'Mỗi hành động cần đủ: làm gì, đến khi nào, và làm sao bạn thấy được. "Theo dõi thêm" thì không kiểm chứng được.',
          L?'Follow up more.':'Theo dõi thêm.',
          L?'15-minute check-in every Tuesday 9am for 4 weeks; he emails me the draft the day before.'
           :'Gặp 15 phút sáng thứ Ba hằng tuần trong 4 tuần; hôm trước đó bạn ấy gửi bản nháp qua email.'));
  }

  if (type === 'bt2' || type === 'bt3'){
    rows = filledRows(p.tables, 5);
    var want = type === 'bt2' ? 2 : 3;
    r.push(rows.length >= want
      ? ok(L?'Number of lines recorded':'Số câu đã ghi',
          (L?'You recorded ':'Bạn đã ghi ')+rows.length+(L?' lines with their context.':' câu kèm bối cảnh.'))
      : fix(L?'Number of lines recorded':'Số câu đã ghi', rows.length+' '+(L?'lines':'câu'),
          type==='bt3' ? (L?'This exercise asks for exactly 3 lines that worked, plus 1\u20133 you will stop using.'
                           :'Bài này cần đúng 3 câu hiệu quả, kèm 1–3 câu bạn sẽ ngừng dùng.')
                       : (L?'This exercise asks for 1\u20133 lines that worked and 1\u20133 that didn\u2019t.'
                           :'Bài này cần 1–3 câu hiệu quả và 1–3 câu chưa hiệu quả.'),
          '', L?'Add the next line you actually said in a 1:1 this month, with its context.'
               :'Thêm một câu bạn thật sự đã nói trong buổi 1:1 tháng này, kèm bối cảnh.'));

    var noStep = [], noPair = [], noQuote = [];
    rows.forEach(function(row){
      var line = row[1] || '';
      if (!/["“”]/.test(line)) noQuote.push(line.slice(0,30));
      if (!/\b(G|R|O|W)\b|chốt lại/i.test((row[2]||'') + ' ' + line)) noStep.push(line.slice(0,30));
      if (!/D[1-4]/i.test(row[3]||'') || !/S[1-4]/i.test(row[4]||'')) noPair.push(line.slice(0,30));
    });
    r.push(!noQuote.length && rows.length
      ? ok(L?'The line is quoted verbatim':'Câu nói ghi nguyên văn', L?'You wrote the sentences as they were said, which is what makes them reviewable.':'Bạn ghi nguyên văn câu đã nói — nhờ vậy mới soi lại được.')
      : fix(L?'The line is quoted verbatim':'Câu nói ghi nguyên văn', noQuote.slice(0,2).join(' · '),
          L?'Put the sentence in quotation marks, exactly as it came out of your mouth \u2014 not a summary of it.'
           :'Viết câu trong ngoặc kép, đúng như bạn đã nói ra — không tóm tắt lại.',
          L?'I asked about his progress.':'Tôi có hỏi về tiến độ của bạn ấy.',
          L?'"Compared with the goal, where are you now?"':'"So với mục tiêu, em đang ở đâu rồi?"'));
    r.push(!noPair.length && rows.length
      ? ok(L?'D\u2013S pair named on each line':'Có cặp D–S cho từng câu', L?'Each line says which level the person was at and which style you used.':'Mỗi câu đều nêu người nghe ở cấp độ nào và bạn dùng phong cách nào.')
      : fix(L?'D\u2013S pair named on each line':'Có cặp D–S cho từng câu', noPair.slice(0,2).join(' · '),
          L?'Without the D and the S, the choice of wording can\u2019t be judged \u2014 the same sentence is right for one level and wrong for another.'
           :'Không có D và S thì không xét được cách chọn lời — cùng một câu đúng với cấp độ này nhưng sai với cấp độ khác.',
          '', L?'Step O · person at D3 · style S3':'Bước O · người ở D3 · phong cách S3'));
    if (noStep.length)
      r.push(fix(L?'GROW step for each line':'Bước GROW của từng câu', noStep.slice(0,2).join(' · '),
        L?'Say which letter of G-R-O-W the line belongs to, so you can see which steps you lean on and which you skip.'
         :'Nêu câu đó thuộc chữ nào của G-R-O-W, để thấy bạn hay dùng bước nào và hay bỏ qua bước nào.',
        '', L?'Step R \u2014 facing the current reality':'Bước R — đối diện thực trạng'));
  }

  if (type === 'bt3'){
    var hasAll = ['\\bG\\b','\\bR\\b','\\bO\\b','\\bW\\b'].every(function(k){ return new RegExp(k).test(T); });
    var scale  = /(1\s*(đến|to|-|–)\s*10)|thang điểm/i.test(T);
    var we     = /chúng ta|phần của tôi|phần của bạn/i.test(T);
    var planB  = /kế hoạch b|phương án dự phòng/i.test(T);
    var but    = /(tốt|giỏi|ghi nhận)[^.!?]{0,60}\bnhưng\b/i.test(T);
    r.push(hasAll && scale && we
      ? ok(L?'The G\u2013R\u2013O\u2013W script':'Kịch bản G–R–O–W', L?'All four steps are there, with a 1\u201310 self-rating and responsibility shared as "we".':'Đủ bốn bước, có thang 1–10 và nhận trách nhiệm bằng chữ "chúng ta".')
      : fix(L?'The G\u2013R\u2013O\u2013W script':'Kịch bản G–R–O–W',
          (L?'Missing: ':'Còn thiếu: ') + [[hasAll,L?'one of the four steps':'một trong bốn bước'],[scale,L?'the 1\u201310 commitment rating':'thang cam kết 1–10'],[we,L?'the shared "we"':'chữ "chúng ta"']].filter(function(x){return !x[0];}).map(function(x){return x[1];}).join(', '),
          L?'R needs the fact as behavior with a figure, a 1\u201310 commitment rating (below 7, go back to O), and "we" when looking at what each side did.'
           :'Chữ R cần sự thật nêu bằng hành vi kèm con số, thang cam kết 1–10 (dưới 7 thì quay lại O), và chữ "chúng ta" khi nhìn phần của mỗi bên.',
          L?'You keep missing deadlines.':'Em cứ trễ hạn suốt.',
          L?'The report was due Wednesday; the last three came Friday. From 1 to 10, how committed are you? My part is that I didn\u2019t ask early enough \u2014 what is yours?'
           :'Theo kế hoạch báo cáo xong thứ Tư; ba lần gần nhất đều sang thứ Sáu. Từ 1 đến 10 em cam kết mức nào? Phần của tôi là chưa hỏi sớm — còn phần của em?'));
    if (but)
      r.push(fix(L?'The word "but" after praise':'Chữ "nhưng" sau lời khen','',
        L?'"But" erases everything in front of it. Use a full stop, or "and".':'Chữ "nhưng" xóa sạch vế đứng trước nó. Hãy dùng dấu chấm, hoặc chữ "và".',
        L?'You did well on content, but the deadline slipped.':'Phần nội dung em làm tốt, nhưng trễ hạn.',
        L?'You did well on content. The deadline is the part I want us to look at today.':'Phần nội dung em làm tốt. Hôm nay tôi muốn mình cùng nhìn phần thời hạn.'));
    if (!planB)
      r.push(fix(L?'Plan B':'Kế hoạch B','',
        L?'Agree now what happens if the result does not come \u2014 deciding it in advance keeps the next conversation calm.'
         :'Chốt trước điều gì xảy ra nếu kết quả không như mong đợi — quyết trước thì buổi sau sẽ nhẹ hơn.',
        '', L?'If the draft still isn\u2019t ready by Wednesday, you message me that morning and we cut the scope.'
             :'Nếu đến thứ Tư bản nháp vẫn chưa xong, em nhắn tôi sáng đó và mình cắt bớt phạm vi.'));
  }
  return r;
}

/* ---------- chấm: gộp kiểm tra cấu trúc + kiểm tra câu chữ ---------- */
function grade(parsed, lang){
  var L = lang === 'en', type = parsed.type;
  if (!type) return null;
  var items = structural(type, parsed, L);
  var narrative = W.LDLH_REVIEW.run(type, parsed.text, lang);
  // chỉ lấy các mục "cần chỉnh" của phần câu chữ, tránh lặp với kiểm tra cấu trúc
  var seen = {}; items.forEach(function(i){ seen[i.part] = 1; });
  narrative.items.forEach(function(i){
    if (seen[i.part]) return;
    // trích dẫn từ bản rà câu chữ cắt ngang bảng nên khó đọc; chỉ giữ Trước → Sau
    items.push({ part:i.part, status:i.status, note:i.note, quote:'', before:i.before, after:i.after });
  });

  var good = items.filter(function(i){ return i.status==='ok'; });
  var bad  = items.filter(function(i){ return i.status==='fix'; });
  var meta = FILES[type][lang] || FILES[type].vi;

  return {
    type: type, title: meta[0] + ' · ' + meta[1], info: parsed.info, items: items,
    counts: { ok:good.length, fix:bad.length },
    bright: good.length ? good.slice(0,2).map(function(g){ return g.part + ' — ' + g.note; }) : narrative.bright,
    tryThis: narrative.tryThis,
    summary: {
      good: good.length ? good.slice(0,2).map(function(g){ return g.part; }).join('; ')
                        : (L?'You put real situations on paper rather than textbook ones.':'Bạn đã viết ra tình huống thật thay vì ví dụ sách vở.'),
      fix:  bad.length  ? bad.slice(0,2).map(function(x){ return x.part; }).join('; ')
                        : (L?'Nothing structural to adjust.':'Không còn chỗ nào cần chỉnh về mặt cấu trúc.')
    }
  };
}

W.LDLH_HOMEWORK = { FILES:FILES, parseDocx:parseDocx, grade:grade };
})(window);
