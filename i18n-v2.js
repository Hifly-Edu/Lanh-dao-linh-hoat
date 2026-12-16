/* Lãnh đạo Linh hoạt · chuỗi giao diện bổ sung (bản sửa 12/2026)
   Nạp sau i18n.js: ghi đè hoặc thêm khóa mới cho cả hai thứ tiếng. */
(function (W) {
'use strict';
var I = W.LDLH_I18N;
function merge(dst, src){
  Object.keys(src).forEach(function(k){
    if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === 'object') merge(dst[k], src[k]);
    else dst[k] = src[k];
  });
}

merge(I.vi, {
  nav:{ diag:'Chẩn đoán', coach:'Coaching các trường hợp đặc biệt',
        diagSub:['Chẩn đoán D','Phong cách S','Đối thoại 1:1'] },
  home:{ steps:[['01','Thiết lập Mục tiêu','Mục tiêu SMART, lưu riêng cho từng nhân viên'],
                ['02','Chẩn đoán & chọn phong cách phù hợp','Chẩn đoán D1–D4 · Phong cách S · Đối thoại 1:1'],
                ['03','Kịch bản coaching 1:1','Xử lý vấn đề · SBIA · Ràng buộc trách nhiệm · Nhận phản hồi 5A']] },
  auth:{ title:'Dữ liệu của riêng bạn', lede:'Đăng nhập để lưu mục tiêu và kết quả chẩn đoán của từng nhân viên. Dữ liệu được mã hóa và chỉ nằm trên máy / trình duyệt này.',
    tabLogin:'Đăng nhập', tabRegister:'Tạo tài khoản', user:'Tên đăng nhập', pass:'Mật khẩu', pass2:'Nhập lại mật khẩu',
    loginBtn:'Đăng nhập', registerBtn:'Tạo tài khoản', skip:'Dùng không đăng nhập (không lưu dữ liệu)',
    note:'Lưu ý: app không lưu mật khẩu của bạn ở đâu cả. Quên mật khẩu thì không mở lại được dữ liệu đã lưu. Đổi sang máy hoặc trình duyệt khác sẽ không thấy dữ liệu của máy này.',
    openBtn:'Đăng nhập', logout:'Đăng xuất', signedAs:'Đang dùng:', needLogin:'Bạn đăng nhập để lưu nhé.', working:'Đang xử lý…',
    err:{ nouser:'Chưa có tài khoản này trên máy này.', badpass:'Mật khẩu chưa đúng.', exists:'Tên đăng nhập này đã có trên máy này.',
      'short-user':'Tên đăng nhập cần ít nhất 2 ký tự.', 'short-pass':'Mật khẩu cần ít nhất 6 ký tự.', mismatch:'Hai lần nhập mật khẩu chưa khớp.',
      unsupported:'Trình duyệt này chưa hỗ trợ lưu dữ liệu mã hóa. Bạn thử Chrome, Edge hoặc Safari bản mới.', other:'Có lỗi khi xử lý, bạn thử lại nhé.' } },
  emp:{ title:'Nhân viên', nameLabel:'Họ & tên nhân viên', namePh:'Ví dụ: Nguyễn Văn Minh', deptLabel:'Phòng ban', deptPh:'Ví dụ: Marketing',
    hint:'Chọn từ danh sách đã lưu hoặc gõ tên mới.' },
  goal:{ ctxLabel:'Bối cảnh chung', ctxPh:'Ai nhận mục tiêu này, vì sao việc này quan trọng lúc này, có ràng buộc gì…',
    sentenceLabel:'Câu mục tiêu', sentencePh:'Bấm "Ghép thành câu mục tiêu" hoặc tự viết câu mục tiêu vào đây.',
    btnReview:'Nhận xét câu mục tiêu', btnReset:'Xóa viết lại', btnSave:'Lưu mục tiêu của nhân viên',
    saved:'Đã lưu mục tiêu cho {name}.', needName:'Bạn nhập họ & tên nhân viên trước khi lưu nhé.', needSentence:'Bạn ghép hoặc viết câu mục tiêu trước khi lưu nhé.',
    savedTitle:'Mục tiêu đã lưu của nhân viên này', use:'Dùng lại' },
  diag:{ empTitle:'Nhân viên', btnViewGoals:'Xem lại mục tiêu đã viết', btnNewGoal:'Viết mới mục tiêu',
    noGoals:'Chưa có mục tiêu nào được lưu cho nhân viên này.', pickGoal:'Chọn mục tiêu này', needLoginGoals:'Bạn đăng nhập để xem mục tiêu đã lưu.',
    commitTitle:'Cam kết: Động lực và tự tin',
    commitLede:'Cam kết là sự kết hợp giữa động lực và sự tự tin của một người với đúng mục tiêu này. Khi một người có cam kết cao với mục tiêu, họ…',
    motTitle:'ĐỘNG LỰC', motSub:'Muốn làm',
    mot:['Hào hứng với mục tiêu','Tập trung vào mục tiêu','Có thái độ tích cực về mục tiêu','Say mê với mục tiêu'],
    confTitle:'TỰ TIN', confSub:'Tin mình làm được',
    conf2:['Tự tin vào bản thân','Độc lập','Tự lực','Sẵn sàng chủ động bắt đầu'],
    commitHint:'Đánh dấu những điều bạn thấy đúng với người này ở đúng mục tiêu trên. Số ô bạn tick sẽ được tính vào phần chẩn đoán cam kết.',
    commitCount:'Đã tick {n}/8',
    descLabel:'Mô tả tình huống cụ thể: người này đang làm việc này ra sao',
    descHint:'Phần này rất quan trọng: công cụ dựa vào đây để phân tích và nhận định. Hãy viết điều bạn đã thấy, đã nghe, kèm việc thật, con số thật.',
    btn:'Chẩn đoán và phong cách Lãnh đạo phù hợp', reset:'Xóa & viết lại', save:'Lưu',
    savedMsg:'Đã lưu chẩn đoán cho {name}.', notLogged:'Kết quả chưa được lưu vì bạn chưa đăng nhập.', needName:'Bạn nhập họ & tên nhân viên để lưu nhé.',
    resTitle:'Kết quả chẩn đoán D', ambTitle:'Lưu ý',
    adjust:'Bạn thấy chưa đúng? Hãy mô tả chi tiết hơn mục tiêu và tình huống cụ thể người này làm việc này',
    morePh:'Viết thêm điều bạn thấy. Phần này sẽ được nối vào mục 4 bên trên rồi chẩn đoán lại.',
    moreBtn:'Bổ sung và chẩn đoán lại', editAbove:'Sửa mục tiêu ở mục 1',
    needsTitle:'Người ở cấp độ này cần gì ở bạn', needsLede:'Chọn ra cho đúng ca này, từ những gì bạn đã nhập.',
    styleTitle:'Gợi ý phong cách lãnh đạo phù hợp', behTitle:'Hành vi lãnh đạo nên dùng với ca này',
    btnStarter:'Kịch bản Bắt đầu đối thoại', btnFollow:'Kịch bản 1:1 review nhiệm vụ',
    needDiagFirst:'Bạn bấm "Chẩn đoán và phong cách Lãnh đạo phù hợp" trước, kết quả sẽ hiện ở đây.' },
  guide:{ videoTitle:'Video hướng dẫn sử dụng app', videoBtn:'Xem video Hướng dẫn sử dụng app', videoSoon:'Video hướng dẫn sử dụng app sẽ được cập nhật tại đây.' }
});

merge(I.en, {
  nav:{ diag:'Diagnosing', coach:'Coaching special cases',
        diagSub:['Diagnose D','Style S','1:1 conversation'] },
  home:{ steps:[['01','Goal Setting','SMART goals, saved for each team member'],
                ['02','Diagnose & choose the right style','Diagnose D1–D4 · Style S · 1:1 conversation'],
                ['03','1:1 coaching scripts','Problem solving · SBIA · Accountability · Receiving feedback 5A']] },
  auth:{ title:'Your own data', lede:'Sign in to save goals and diagnoses for each team member. Data is encrypted and stays on this device / browser only.',
    tabLogin:'Sign in', tabRegister:'Create account', user:'Username', pass:'Password', pass2:'Repeat password',
    loginBtn:'Sign in', registerBtn:'Create account', skip:'Continue without signing in (nothing is saved)',
    note:'Note: the app never stores your password. If you forget it, saved data cannot be opened. Another device or browser will not see this device’s data.',
    openBtn:'Sign in', logout:'Sign out', signedAs:'Signed in:', needLogin:'Please sign in to save.', working:'Working…',
    err:{ nouser:'No such account on this device.', badpass:'Wrong password.', exists:'This username already exists on this device.',
      'short-user':'Username needs at least 2 characters.', 'short-pass':'Password needs at least 6 characters.', mismatch:'The two passwords do not match.',
      unsupported:'This browser cannot store encrypted data. Try a recent Chrome, Edge or Safari.', other:'Something went wrong, please try again.' } },
  emp:{ title:'Team member', nameLabel:'Team member’s full name', namePh:'e.g. Minh Nguyen', deptLabel:'Department', deptPh:'e.g. Marketing',
    hint:'Pick from your saved list or type a new name.' },
  goal:{ ctxLabel:'General context', ctxPh:'Who gets this goal, why it matters now, any constraints…',
    sentenceLabel:'Goal statement', sentencePh:'Press "Assemble the goal statement" or write the goal statement here.',
    btnReview:'Review the goal statement', btnReset:'Clear and rewrite', btnSave:'Save this team member’s goal',
    saved:'Goal saved for {name}.', needName:'Please enter the team member’s name before saving.', needSentence:'Please assemble or write the goal statement before saving.',
    savedTitle:'Saved goals for this team member', use:'Use again' },
  diag:{ empTitle:'Team member', btnViewGoals:'See saved goals', btnNewGoal:'Write a new goal',
    noGoals:'No goals saved for this team member yet.', pickGoal:'Use this goal', needLoginGoals:'Sign in to see saved goals.',
    commitTitle:'Commitment: Motivation and confidence',
    commitLede:'Commitment is a combination of a person’s motivation and confidence on this specific goal. When a person is highly committed to a goal, they are…',
    motTitle:'MOTIVATION', motSub:'Wants to do it',
    mot:['Energized about the goal','Focused on the goal','Positive about the goal','Passionate about the goal'],
    confTitle:'CONFIDENCE', confSub:'Believes they can',
    conf2:['Self-assured','Independent','Self-reliant','Willing to initiate'],
    commitHint:'Tick what is true of this person on this specific goal. The number of ticks counts toward the commitment diagnosis.',
    commitCount:'Ticked {n}/8',
    descLabel:'Describe the specific situation: how this person is doing on this task',
    descHint:'This part matters most: the tool reads it to analyse and conclude. Write what you have seen and heard, with the real task and real figures.',
    btn:'Diagnose and match the leadership style', reset:'Clear & rewrite', save:'Save',
    savedMsg:'Diagnosis saved for {name}.', notLogged:'Not saved because you are not signed in.', needName:'Enter the team member’s name to save.',
    resTitle:'Diagnosis: development level D', ambTitle:'Note',
    adjust:'Doesn’t look right? Describe the goal and this person’s specific situation on it in more detail',
    morePh:'Add what you have observed. It will be added to section 4 above and diagnosed again.',
    moreBtn:'Add and diagnose again', editAbove:'Edit the goal in section 1',
    needsTitle:'What this person needs from you', needsLede:'Picked for this case, from what you entered.',
    styleTitle:'Suggested leadership style', behTitle:'Leadership behaviours to use in this case',
    btnStarter:'Script: Starting the conversation', btnFollow:'Script: 1:1 task review',
    needDiagFirst:'Press "Diagnose and match the leadership style" first; the result will show here.' },
  guide:{ videoTitle:'How-to video for the app', videoBtn:'Watch the how-to video', videoSoon:'The how-to video will be added here.' }
});
})(window);
