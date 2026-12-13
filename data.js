/* ==========================================================================
   Lãnh đạo Linh hoạt · Knowledge base
   Kho nội dung chương trình Lãnh đạo Linh hoạt
          (bản tiếng Việt và bản tiếng Anh) + bộ Conversation Starter GROW
   ========================================================================== */
window.LDLH_DATA = {

/* ---------- 1. CẤP ĐỘ PHÁT TRIỂN D1–D4 ---------- */
dLevels: {
  D1: {
    key:'D1', style:'S1', color:'#e8403a',
    vi:{ name:'Người mới bắt đầu, nhiệt tình',
      competence:'Năng lực thấp', commitment:'Cam kết cao',
      signs:['Mới làm quen với mục tiêu hoặc nhiệm vụ','Thiếu kinh nghiệm','Không biết là mình đang không biết điều gì','Hăng hái học hỏi, hiếu kỳ, sẵn sàng nhận sự chỉ đạo','Tự tin về kỹ năng chung và cho rằng việc học không có gì khó'],
      needs:['Ghi nhận kỹ năng chuyển giao, sự nhiệt tình và tinh thần chủ động','Mục tiêu rõ ràng','Mốc thời gian và điểm kiểm tra','Thứ tự ưu tiên và vai trò rõ ràng','Giới hạn quyền tự chủ / thẩm quyền','Kế hoạch học tập từng bước','Chỉ dẫn làm gì và làm thế nào; được đào tạo','Ví dụ cụ thể / biểu mẫu','Cơ hội thực hành','Nhiều phản hồi về tiến độ'],
      risk:'Để D1 tự mò cách làm là rủi ro lớn nhất: họ chưa biết mình chưa biết gì, nên sẽ làm sai mà không nhận ra.' },
    en:{ name:'Enthusiastic Beginner',
      competence:'Low competence', commitment:'High commitment',
      signs:['New to the goal or task','Inexperienced','Doesn’t know what they don’t know','Eager to learn; curious; open to direction','Confident in general skills and assumes learning will be easy'],
      needs:['Acknowledgment of transferable skills, enthusiasm and initiative','Clear goals','Timelines and checkpoints','Priorities and clear roles','Boundaries of autonomy / authority','A step-by-step learning plan','Direction on what to do and how; training','Concrete examples / templates','Opportunities to practise','Frequent feedback on progress'],
      risk:'Leaving a D1 to figure things out alone is the biggest risk: they don’t know what they don’t know, so they go wrong without noticing.' }
  },
  D2: {
    key:'D2', style:'S2', color:'#f08030',
    vi:{ name:'Người học, vỡ mộng',
      competence:'Năng lực thấp đến một phần', commitment:'Cam kết thấp',
      signs:['Có một số kiến thức và kỹ năng; đang học; năng lực chưa đủ','Không biết phải làm tiếp như thế nào','Tiến độ và hiệu suất thiếu ổn định','Nản lòng và thất vọng; có thể sẵn sàng bỏ cuộc','Choáng ngợp, bối rối, lo lắng, sợ mắc sai lầm'],
      needs:['Người lắng nghe những băn khoăn','Mục tiêu và vai trò rõ ràng hơn','Góc nhìn (perspective)','Lời giải thích vì sao; lý do','Cơ hội tham gia giải quyết vấn đề và ra quyết định','Các phương án; lời khuyên','Hướng dẫn thêm về cách làm','Huấn luyện (coaching) để hoàn thiện kỹ năng','Phản hồi về công việc','Trấn an và động viên'],
      risk:'D2 là chỗ dễ nhầm nhất: cam kết tụt xuống thấp hơn cả D1. Nhiều quản lý tưởng là "thái độ" nên chỉ động viên suông, trong khi D2 cần CẢ chỉ đạo CẢ hỗ trợ.' },
    en:{ name:'Disillusioned Learner',
      competence:'Low to some competence', commitment:'Low commitment',
      signs:['Has some knowledge and skills; still learning; not yet competent','Unsure how to move forward','Progress and performance are inconsistent','Discouraged and frustrated; may be ready to give up','Overwhelmed, confused, worried, afraid of making mistakes'],
      needs:['Someone to listen to their concerns','Clearer goals and roles','Perspective','An explanation of why; the rationale','Chances to be involved in problem solving and decision making','Options; advice','More direction on how to do it','Coaching to build skills','Feedback on their work','Reassurance and encouragement'],
      risk:'D2 is the easiest to misread: commitment dips below D1. Many leaders treat it as an attitude problem and give a pep talk, when D2 needs BOTH direction AND support.' }
  },
  D3: {
    key:'D3', style:'S3', color:'#f5c33b',
    vi:{ name:'Người có đóng góp, có khả năng, nhưng thận trọng',
      competence:'Năng lực trung bình đến cao', commitment:'Cam kết biến động',
      signs:['Năng lực đã được kiểm chứng; có kinh nghiệm','Có những đóng góp hiệu quả','Nhìn chung rất khéo léo và lão luyện','Đôi khi do dự, không chắc chắn, thiếu dứt khoát','Không phải lúc nào cũng tự tin; biết tự phản biện','Có thể buồn chán hoặc thờ ơ'],
      needs:['Cơ hội thể hiện năng lực','Cơ hội bày tỏ cảm xúc và băn khoăn','Cơ hội thử nghiệm ý tưởng; có người để trao đổi (sounding board)','Những câu hỏi hay về công việc đang làm','Sự tin tưởng và động viên','Ý kiến về ý tưởng nếu được hỏi; giúp hoàn thành việc nếu cần','Nhắc lại những thành công trước đây','Ghi nhận mức độ năng lực và đóng góp cao','Gợi ý để mục tiêu thú vị hoặc thử thách hơn (nếu động lực thấp)'],
      risk:'Nếu D2 đi lên D3: sự tự tin có thể không ổn định. Nếu D4 thoái trào xuống D3: động lực có thể không ổn định. Thêm chỉ đạo cho D3 là xúc phạm họ.' },
    en:{ name:'Capable, but Cautious, Contributor',
      competence:'Moderate to high competence', commitment:'Variable commitment',
      signs:['Proven competence; experienced','Makes effective contributions','Generally skilled and seasoned','Sometimes hesitant, unsure, tentative','Not always confident; self-critical','May be bored or apathetic'],
      needs:['Opportunities to show their competence','Opportunities to express feelings and concerns','Opportunities to test ideas; a sounding board','Good questions about the work they are doing','Trust and encouragement','Input on ideas if asked; help to get the work done if needed','Reminders of past successes','Recognition of their high competence and contributions','Suggestions to make the goal more interesting or challenging (if motivation is low)'],
      risk:'Moving D2→D3: confidence may be unstable. Regressing D4→D3: motivation may be unstable. Adding direction to a D3 reads as an insult.' }
  },
  D4: {
    key:'D4', style:'S4', color:'#8cc63f',
    vi:{ name:'Người tự lực, đạt được thành tựu',
      competence:'Năng lực cao', commitment:'Cam kết cao',
      signs:['Tài năng vẹn toàn; luôn đủ năng lực','Được người khác công nhận như một chuyên gia','Tự lực; tự trị','Tự tin bằng lý trí; quả quyết','Giàu nghị lực; truyền cảm hứng cho người khác'],
      needs:['Sự tin tưởng','Được ghi nhận là người đóng góp / chuyên gia','Cơ hội sáng tạo và đổi mới','Quyền tự chủ; ảnh hưởng','Cơ hội phát triển','Cơ hội dạy và dẫn dắt (mentor) người khác','Nguồn lực để làm việc ở D4, nếu có yêu cầu','Được trân trọng vì những đóng góp'],
      risk:'Ủy thác không phải là bỏ mặc. Với D4 bạn vẫn chốt mục tiêu và mốc xem lại — chỉ là thưa hơn và để họ tự quyết cách làm.' },
    en:{ name:'Self-Reliant Achiever',
      competence:'High competence', commitment:'High commitment',
      signs:['Highly skilled; consistently competent','Recognised by others as an expert','Self-reliant; autonomous','Justifiably confident; decisive','Energetic; inspires others'],
      needs:['Trust','Recognition as a contributor / expert','Opportunities to create and innovate','Autonomy; influence','Opportunities to grow','Opportunities to teach and mentor others','Resources to work at D4, if requested','Appreciation for their contributions'],
      risk:'Delegating is not abdicating. With a D4 you still agree the goal and a review point — just less often, and you let them choose how.' }
  }
},

/* ---------- 2. PHONG CÁCH LÃNH ĐẠO S1–S4 ---------- */
styles: {
  S1:{ key:'S1', d:'D1', color:'#e8403a',
    vi:{ name:'Chỉ đạo', profile:'Hành vi chỉ đạo CAO và hành vi hỗ trợ THẤP', intent:'Dạy việc, cho thấy kết quả tốt trông như thế nào', ratio:'Nói nhiều, hỏi để kiểm tra (khoảng 80% nói – 20% hỏi)',
      keywords:['Xác định','Lập kế hoạch / Ưu tiên','Chỉ đạo','Hướng dẫn / Giải thích','Kiểm tra / Giám sát','Đưa phản hồi'] },
    en:{ name:'Directing', profile:'HIGH Directive and LOW Supportive Behavior', intent:'Teach the task, show what good looks like', ratio:'Tells more, asks to check (about 80% telling – 20% asking)',
      keywords:['Define','Plan / Prioritize','Direct','Instruct / explain','Check / monitor','Give feedback'] } },
  S2:{ key:'S2', d:'D2', color:'#f08030',
    vi:{ name:'Kèm cặp / Huấn luyện', profile:'Hành vi chỉ đạo CAO và hành vi hỗ trợ CAO', intent:'Tiếp sức lại trước khi dạy lại', ratio:'Vừa nói vừa hỏi, giải thích vì sao (khoảng 50% – 50%)',
      keywords:['Hỏi / Lắng nghe','Phối hợp','Khuyến khích phản hồi','Chỉ đạo','Kiểm tra và giám sát','Ăn mừng thắng lợi nhỏ'] },
    en:{ name:'Coaching', profile:'HIGH Directive and HIGH Supportive Behavior', intent:'Re-energize before reteaching', ratio:'Tells and asks, explains the why (about 50% – 50%)',
      keywords:['Ask / Listen','Collaborate','Encourage feedback','Direct','Check and monitor','Celebrate small wins'] } },
  S3:{ key:'S3', d:'D3', color:'#f5c33b',
    vi:{ name:'Hỗ trợ', profile:'Hành vi hỗ trợ CAO và hành vi chỉ đạo THẤP', intent:'Xây dựng sự tự tin', ratio:'Hỏi nhiều hơn nói (khoảng 20% nói – 80% hỏi)',
      keywords:['Khám phá / Hỏi','Khuyến khích tự giải quyết vấn đề','Điều hướng lại','Chia sẻ phản hồi','Hỗ trợ và động viên','Khen ngợi'] },
    en:{ name:'Supporting', profile:'HIGH Supportive and LOW Directive Behavior', intent:'Build confidence', ratio:'Asks more than tells (about 20% telling – 80% asking)',
      keywords:['Explore / ask','Encourage self-reliant problem solving','Redirect','Share feedback','Support and encourage','Praise'] } },
  S4:{ key:'S4', d:'D4', color:'#8cc63f',
    vi:{ name:'Ủy thác', profile:'Hành vi hỗ trợ THẤP và hành vi chỉ đạo THẤP', intent:'Trao quyền, ghi nhận chuyên môn', ratio:'Hỏi nhiều, nghe nhiều, chỉ vào cuộc khi được nhờ',
      keywords:['Cho phép / Tin tưởng','Xác nhận','Trao quyền','Khẳng định','Ghi nhận','Thử thách'] },
    en:{ name:'Delegating', profile:'LOW Supportive and LOW Directive Behavior', intent:'Empower, recognise expertise', ratio:'Asks a lot, listens a lot, steps in only when asked',
      keywords:['Allow / Trust','Confirm','Empower','Affirm','Acknowledge','Challenge'] } }
},

/* ---------- 3. HÀNH VI CHỈ ĐẠO / HỖ TRỢ ---------- */
behaviors: {
  directive: {
    vi:[['Đặt mục tiêu','Nói rõ mục tiêu là gì và thế nào là làm tốt.'],['Chỉ ra và nói cách làm','Giải thích các bước cần theo, cho thấy kết quả tốt trông như thế nào.'],['Thiết lập thời hạn','Làm rõ hạn chót và các mốc trung gian.'],['Xác định ưu tiên','Cho biết việc này quan trọng đến đâu so với các việc khác.'],['Làm rõ vai trò','Ai chịu trách nhiệm gì, quyền tự chủ đến đâu, quyết định đưa ra theo cách nào.'],['Lập kế hoạch hành động','Sắp xếp một kế hoạch học và làm từng bước.'],['Giám sát, theo dõi kết quả','Bảo đảm mục tiêu theo dõi được, kiểm tra thưa hay dày tùy cấp độ phát triển.']],
    en:[['Setting goals','Say clearly what the goal is and what good looks like.'],['Showing and telling how','Explain the steps to follow, show what a good result looks like.'],['Setting timelines','Make the deadline and interim milestones clear.'],['Setting priorities','Say how important this is compared with other work.'],['Clarifying roles','Who is responsible for what, how much autonomy, how decisions get made.'],['Action planning','Lay out a step-by-step plan to learn and to do.'],['Monitoring and tracking','Make the goal trackable, then check in more or less often depending on development level.']],
    note:{vi:'Chỉ đạo thấp ≠ không chỉ đạo. Với người ở D3, D4 bạn vẫn đặt mục tiêu và theo dõi, nhưng ít hơn và để họ tự quyết cách làm.', en:'Low directive ≠ no direction. With D3 and D4 you still set goals and track, just less often, and you let them choose how.'}
  },
  supportive: {
    vi:[['Lắng nghe','Nghe điều họ lo (việc hay chuyện riêng), rồi diễn đạt lại hoặc phản ánh cảm xúc của họ.'],['Tạo điều kiện tự giải quyết vấn đề','Hỏi "cái gì", "như thế nào" để họ tự xác định vấn đề, nghĩ phương án và chọn giải pháp.'],['Hỏi ý kiến','Cho họ tham gia quyết định bằng cách xin ý kiến và đề xuất.'],['Đưa ra lý do','Giải thích vì sao, giúp họ nhìn rộng hơn.'],['Ghi nhận và khích lệ','Nói lời trân trọng, trấn an.'],['Chia sẻ thông tin về tổ chức','Cởi mở thông tin để ý tưởng được trao đổi tự do.'],['Chia sẻ thông tin về bản thân','Kể trải nghiệm và suy nghĩ của mình để tạo tin cậy và gần gũi.']],
    en:[['Listening','Hear what worries them (work or personal), then paraphrase or reflect their feelings.'],['Facilitating self-reliant problem solving','Ask "what" and "how" so they define the problem, generate options and choose.'],['Asking for input','Involve them in decisions by asking for their views and suggestions.'],['Providing rationale','Explain why, help them see the bigger picture.'],['Acknowledging and encouraging','Say what you appreciate; reassure.'],['Sharing information about the organisation','Be open with information so ideas flow freely.'],['Sharing information about yourself','Share your experience and thinking to build trust and closeness.']],
    note:{vi:'Hỗ trợ thấp ≠ không hỗ trợ. Với người ở D1, bạn vẫn lắng nghe và ghi nhận; chỉ là họ đang cần chỉ dẫn nhiều hơn.', en:'Low supportive ≠ no support. With a D1 you still listen and acknowledge; they simply need more direction right now.'}
  }
},

/* ---------- 4. SMART ---------- */
smart: {
  vi:[['S','Cụ thể','Mục tiêu hoặc nhiệm vụ chính xác là gì? Kết quả cần có là gì?'],['M','Đo lường được','Làm sao bạn biết được mình đã đạt được mục tiêu này?'],['A','Khả thi','Nguồn lực và khả năng hiện tại đáp ứng mục tiêu này ở mức độ nào? Ai có thể hỗ trợ bạn?'],['R','Phù hợp','Mục tiêu này quan trọng với bạn như thế nào? Khi đạt được, bạn cảm thấy thế nào?'],['T','Có thời hạn','Bạn kỳ vọng mục tiêu hoàn thành vào thời điểm nào? Tiến độ được đo lường và theo dõi thế nào?']],
  en:[['S','Specific','What exactly is the goal or task? What result is needed?'],['M','Measurable','How will you know you have achieved this goal?'],['A','Attainable','To what extent do current resources and abilities support this goal? Who can help you?'],['R','Relevant','Why does this goal matter to you? How will you feel when you achieve it?'],['T','Time-bound','When do you expect the goal to be completed? How will progress be measured and tracked?']],
  indicators:{ vi:[['Thời gian','Đến khi nào'],['Số lượng','Bao nhiêu'],['Chất lượng','Tốt đến mức nào'],['% thay đổi','Từ X% lên Y%'],['Chi phí','Bao nhiêu tiền']],
               en:[['Time','By when'],['Quantity','How many'],['Quality','How good'],['% change','From X% to Y%'],['Cost','How much']] },
  tests:{ vi:[['Phép thử người thứ ba','Đưa câu mục tiêu cho một người ngoài đọc. Họ mô tả lại có giống ý bạn không?'],['Phép thử đạt / chưa đạt','Đến hạn, hai bên nhìn cùng một bằng chứng có kết luận giống nhau không?']],
          en:[['The third-person test','Give the goal statement to an outsider. Do they describe it back the way you meant it?'],['The met / not-met test','At the deadline, looking at the same evidence, do both sides reach the same conclusion?']] },
  examples:{ vi:['Tăng tỷ lệ đơn hàng giao đúng hạn và đủ số lượng cho nhà phân phối từ 88% lên 95% trong 6 tháng tới, trước ngày 30/6/2027, đo lường qua báo cáo giao hàng hằng tháng của bộ phận Supply Chain.','Hoàn thiện và nộp 3 hồ sơ thay đổi (variation) của sản phẩm lên Cục Quản lý Dược trước ngày 31/3/2027, đạt 100% checklist nội bộ ngay lần nộp đầu, theo dõi qua bảng tracker cập nhật hằng tuần.'],
             en:['Increase on-time, in-full deliveries to distributors from 88% to 95% over the next 6 months, by 30 June 2027, measured through Supply Chain’s monthly delivery report.','Complete and submit 3 product variation dossiers to the Drug Administration before 31 March 2027, passing 100% of the internal checklist on first submission, tracked through a weekly tracker.'] }
},

/* ---------- 5. CHẨN ĐOÁN ---------- */
diagnose: {
  fiveQuestions:{ vi:[['Mục tiêu hoặc nhiệm vụ cụ thể là gì?',''],['Kiến thức và kỹ năng chuyên môn liên quan có tốt hay không?','NĂNG LỰC · kiến thức & kỹ năng liên quan đến nhiệm vụ'],['Kỹ năng mềm của cá nhân có đủ tốt không?','NĂNG LỰC · kiến thức & kỹ năng mềm'],['Cá nhân có động lực (thích, nhiệt tình…) với nhiệm vụ như thế nào?','CAM KẾT · động lực'],['Mức độ tự tin vào năng lực và tính cách của cá nhân như thế nào?','CAM KẾT · mức độ tự tin']],
    en:[['What is the specific goal or task?',''],['Are the relevant technical knowledge and skills good?','COMPETENCE · task-related knowledge & skills'],['Are the person’s soft skills good enough?','COMPETENCE · soft knowledge & skills'],['How motivated (interested, enthusiastic…) is the person about the task?','COMMITMENT · motivation'],['How confident is the person in their abilities and character?','COMMITMENT · confidence']] },
  rule:{ vi:'Làm việc → D4, D3 · Học việc → D2, D1 · Cam kết cao / ổn định → D4, D1 · Cam kết thấp / biến động → D3, D2',
         en:'Doing → D4, D3 · Learning → D2, D1 · High / steady commitment → D4, D1 · Low / variable commitment → D3, D2' },
  warning:{ vi:'Cấp độ phát triển là theo từng mục tiêu: cùng một người có thể ở D4 với việc này nhưng D1 với việc khác!',
            en:'Development level is goal-specific: the same person can be D4 on one task and D1 on another!' }
},

/* ---------- 6. GROW ---------- */
grow: {
  frame:{ vi:[['G','Xác định mục tiêu',['Hôm nay bạn muốn tập trung vào điều gì? Làm sao bạn biết mình đã đạt?','Điều gì quan trọng nhất cần nói lúc này?'],'Cùng hiểu đích đến'],
              ['R','Đối diện thực trạng',['So với mục tiêu, bạn đang ở đâu? Điều gì hiệu quả, điều gì chưa?','Thách thức thật sự là gì?'],'Thấy rõ thực trạng'],
              ['O','Khám phá giải pháp',['Bạn có những cách nào? Ưu và nhược điểm của từng cách?','Cách nào phù hợp nhất với bạn?'],'Có nhiều lựa chọn'],
              ['W','Lên kế hoạch hành động & hỗ trợ',['Bước đầu tiên bạn sẽ làm là gì? Bạn có thể gặp rào cản nào?','Từ 1 đến 10, bạn cam kết ở mức nào?','Bạn tóm lại giúp tôi điều đã thống nhất. Mình gặp lại khi nào?'],'Cam kết hành động']],
          en:[['G','Clarify the goal',['What would you like to focus on today? How will you know you’ve achieved it?','What’s most important to discuss right now?'],'Shared understanding of the destination'],
              ['R','Face the current reality',['Compared with the goal, where are you now? What’s working, what isn’t?','What’s the real challenge?'],'A clear view of reality'],
              ['O','Explore solutions',['What options do you have? What are the pros and cons of each?','Which one suits you best?'],'Several options'],
              ['W','Plan action & support',['What’s the first step you’ll take? What obstacles might you face?','On a scale of 1 to 10, how committed are you?','Can you sum up what we’ve agreed? When shall we meet again?'],'Commitment to action']] },
  note:{ vi:'Cùng một khung G-R-O-W: S1 nói nhiều, hỏi để kiểm tra → S4 hỏi nhiều, nghe nhiều. Mỗi chữ chọn 1–2 câu, không cần hỏi hết.',
         en:'The same G-R-O-W framework: S1 tells more and asks to check → S4 asks more and listens more. Pick 1–2 lines per letter; you don’t need them all.' }
},

/* ---------- 7. SBIA ---------- */
sbia: {
  vi:{ title:'Đưa phản hồi đúng cách: SBIA', purpose:'Mục đích: đạt mục tiêu chung, thẳng thắn nhưng tôn trọng',
    rows:[['S','Situation','Tình huống, sự việc.'],['B','Behavior','Hành động của đối phương; cần nhấn thêm nếu có khuynh hướng lặp lại.'],['I','Impact','Mô tả rõ kết quả / hệ quả cụ thể của hành vi. Dùng từ "tôi" nêu góc nhìn cá nhân.'],['A','Ask','Đặt câu hỏi gợi mở để đối phương được giải thích; khiêm tốn và lắng nghe trọn vẹn.']],
    tips:[['Xin một buổi gặp riêng','Hỏi xem bạn có thể chia sẻ những quan sát của mình không.'],['Giọng điệu ấm áp, trung lập','Thân thiện. Tránh phán xét và đổ lỗi.'],['Nói thẳng, ngắn gọn','Chia sẻ điều bạn quan sát được. Không đưa vào phản hồi nghe lại từ người khác.'],['Đề nghị thay đổi rõ ràng','Nêu hành vi cụ thể và chia sẻ thay đổi đó trông như thế nào.']],
    keys:[['Tránh phạt sai lầm','Xem sai lầm là cơ hội học hỏi.'],['Phản hồi cụ thể','Kịp thời, trên hành vi và "sự thật" (số liệu, nhìn thấy, xác minh được); không đánh giá con người.'],['Tư duy mở','Nhìn từ góc độ của người nhận phản hồi.'],['Khẳng định tin tưởng','Cho người nhận biết bạn tin họ làm được.'],['Chú trọng hành động tương lai','Tập trung vào điều sẽ làm khác đi.'],['Đạt đồng thuận về sự thay đổi','Cùng chốt điều sẽ thay đổi và cách thực hiện.']],
    stat:'Người nhận phản hồi góp ý sẽ có động lực tốt hơn 20 lần so với không nhận được góp ý nào.' },
  en:{ title:'Giving feedback the right way: SBIA', purpose:'Purpose: achieve shared goals, candid yet respectful',
    rows:[['S','Situation','The situation or event.'],['B','Behavior','The other person’s actions; emphasise if there is a tendency to repeat.'],['I','Impact','Describe the specific results / consequences of the behavior. Use "I" to give your personal view.'],['A','Ask','Ask open questions so the other person can explain; be humble and listen fully.']],
    tips:[['Ask for a private meeting','Ask whether you may share your observations.'],['Warm, neutral tone','Friendly. Avoid judging and blaming.'],['Be direct and brief','Share what you observed. Don’t pass on second-hand feedback.'],['Request a clear change','Name the specific behavior and describe what the change looks like.']],
    keys:[['Don’t punish mistakes','Treat mistakes as learning opportunities.'],['Be specific','Timely, on behavior and facts (figures, seen, verifiable); don’t judge the person.'],['Open mind','See it from the receiver’s point of view.'],['Affirm your trust','Let them know you believe they can do it.'],['Focus on future action','Focus on what will be done differently.'],['Agree on the change','Agree together what will change and how.']],
    stat:'People who receive corrective feedback are 20 times more motivated than people who receive none.' }
},

/* ---------- 8. 5A — NHẬN PHẢN HỒI (thứ tự theo slide: Acknowledge · Agree · Ask · Analyze · Act) ---------- */
a5: {
  vi:{ title:'Nhận phản hồi: 5A', colour:['#1f4e9c','#c8102e','#00a05a','#f08030','#7b4fd3'],
    rows:[['Acknowledge','THỪA NHẬN','Thừa nhận phản hồi của đối phương với thái độ trân trọng.','Cảm ơn anh/chị đã nói thẳng với em. Em ghi nhận điều này.'],
          ['Agree','ĐỒNG THUẬN','Đồng thuận với những điểm mà bạn cho rằng nó phản ánh đúng về bạn.','Phần (…) thì đúng là em chưa làm tốt. Em đồng ý với anh/chị ở điểm đó.'],
          ['Ask','ĐẶT CÂU HỎI','Đặt câu hỏi để làm rõ thêm ở những điểm bạn chưa thực sự đồng tình.','Anh/chị kể giúp em một ví dụ cụ thể được không? Lúc đó em đã làm gì khiến anh/chị thấy như vậy?'],
          ['Analyze','PHÂN ĐỊNH RÕ','Nhìn lại, phân định rõ điều thực sự quan trọng và cần ưu tiên thay đổi ở thời điểm này.','Trong những điều anh/chị nói, điều quan trọng nhất em cần đổi ngay là (…).'],
          ['Act','CAM KẾT THAY ĐỔI','Hãy can đảm! Nói cho đối phương biết bạn học được gì từ phản hồi và chia sẻ cam kết thay đổi của bạn.','Em học được (…). Từ tuần sau em sẽ (…) và em sẽ báo lại anh/chị vào (…).']] },
  en:{ title:'Receiving feedback: 5A', colour:['#1f4e9c','#c8102e','#00a05a','#f08030','#7b4fd3'],
    rows:[['Acknowledge','ACKNOWLEDGE','Acknowledge the other person\u2019s feedback with appreciation.','Thank you for telling me straight. I\u2019ve taken that on board.'],
          ['Agree','AGREE','Agree with the points you believe are a fair reflection of you.','On (\u2026) you\u2019re right, I haven\u2019t done that well. I agree with you there.'],
          ['Ask','ASK','Ask questions to clarify the points you don\u2019t yet agree with.','Could you give me a specific example? What did I do at that moment that made you see it that way?'],
          ['Analyze','ANALYZE','Look back and work out what really matters and should be the priority to change now.','Of everything you said, the most important thing for me to change right now is (\u2026).'],
          ['Act','ACT / COMMIT','Be brave! Tell them what you learned and share your commitment to change.','What I\u2019ve learned is (\u2026). From next week I will (\u2026) and I\u2019ll report back to you on (\u2026).']] }
},

/* ---------- 9. ĐỐI THOẠI RÀNG BUỘC TRÁCH NHIỆM ---------- */
accountability: {
  vi:{ title:'Đối thoại ràng buộc trách nhiệm',
    subtitle:'Khi nhân viên làm sai hoặc chưa thực hiện lời hứa, và chưa nhận trách nhiệm',
    useWhen:'Kết quả chưa đạt, lời hứa chưa được thực hiện, hoặc sau mỗi chặng của kế hoạch',
    remember:['Hỏi để nhân viên tự nhận trách nhiệm, không làm thay, không kết tội','Sự thật trước, cảm xúc sau','Nói "chúng ta" khi nhìn lại phần của mình','Câu đầu công nhận, câu cuối là câu hỏi, tránh chữ "nhưng"'],
    G:{ cap:'Nhắc đích, không đổ lỗi', lines:[['Công nhận trước khi vào việc','Tôi biết bạn đã nỗ lực ở {{WELL}}. Hôm nay tôi muốn cùng bạn nhìn lại phần {{TASK}}.'],['Nhắc đích đã chốt','Mục tiêu mình đã chốt là {{GOAL}} trước {{DEADLINE}}. Hôm nay mình xem lại tiến độ và chọn bước tiếp theo.'],['Nói rõ không kết tội','Tôi không bàn ai đúng ai sai, tôi bàn cách để đạt kết quả.'],['Mời bạn đặt trọng tâm','Hôm nay bạn muốn dành thời gian cho điều gì nhất?']] },
    R:{ cap:'Sự thật trước, cảm xúc sau · "chúng ta"', lines:[['Nêu sự thật bằng hành vi','Theo kế hoạch, {{TASK}} phải xong vào {{DEADLINE}}; đến nay {{FACT}}.'],['Nhìn lại tiến độ','Với tiến độ hiện tại, bạn đã làm được gì so với kỳ vọng ban đầu? Bạn cảm thấy thế nào?'],['Tìm điều ngoài dự tính','Điều gì xảy ra nằm ngoài dự tính? Trở ngại nào đang cản bạn? (Im lặng 3–5 giây, nghe tiếp)'],['Tự đánh giá mức cam kết','Bạn tự đánh giá mức cam kết của mình với mục tiêu này từ 1 đến 10? Điều gì giúp con số đó cao hơn 2 điểm?'],['Nhận trách nhiệm cùng nhau','Nhìn nhận thật sự, mỗi chúng ta đã làm gì (vô thức hay có ý thức) dẫn đến tình huống này? Phần của tôi là (…). Còn phần của bạn là gì?'],['Nhìn dấu hiệu sớm','Chúng ta đã chưa làm gì kịp thời khi có dấu hiệu?'],['Nhìn hậu quả','Nếu việc này tiếp diễn, hậu quả sẽ là gì? Với kết quả, với đội nhóm, với chính bạn: {{IMPACT}}.']] },
    O:{ cap:'Thôi thúc theo mức D của nhân viên', lines:[['Mở bằng câu hỏi chung','Chúng ta có thể làm gì hơn nữa để có kết quả mong muốn? Bạn và tôi phối hợp thế nào?'],['Mở rộng lựa chọn','Còn cách nào khác nữa? Nếu không bị giới hạn gì, bạn sẽ làm gì?'],['Chọn một hướng','Trong các cách vừa nêu, bạn chọn cách nào? Vì sao?']],
        push:{ D1:[['Đề nghị','Tôi đề nghị bạn làm (hành động cụ thể).'],['Yêu cầu','Để làm tốt việc này, tôi cần bạn (hành vi cụ thể).']],
               D2:[['Đề nghị','Tôi đề nghị bạn làm (hành động cụ thể).'],['Yêu cầu','Để làm tốt việc này, tôi cần bạn (hành vi cụ thể).']],
               D3:[['Đề xuất','Bạn có thể cân nhắc thêm (ý tưởng).'],['Khơi gợi','Bạn có ý tưởng gì để đạt kết quả này?']],
               D4:[['Đề xuất','Bạn có thể cân nhắc thêm (ý tưởng).'],['Khơi gợi','Bạn có ý tưởng gì để đạt kết quả này?']] } },
    W:{ cap:'Cam kết đủ 4 tiêu chí: hành vi · con số · mốc · cách kiểm chứng', lines:[['Hành vi: làm gì, thấy được','Bạn sẽ thực hiện những bước cụ thể nào? Nếu quay phim lại, tôi sẽ thấy bạn làm gì?'],['Con số: bao nhiêu, mấy lần','Làm bao nhiêu, mấy lần, đạt mức nào thì tính là xong?'],['Mốc: khi nào bắt đầu, xong','Thời hạn từng bước là khi nào? Mình xem lại vào ngày (…)?'],['Cách kiểm chứng: ai thấy, bằng cách nào','Làm thế nào để chúng ta cùng đo được tiến độ? Tôi sẽ thấy điều đó qua (email, báo cáo, số liệu…)?'],['Kế hoạch B','Kế hoạch B nếu kết quả không như mong đợi?'],['Hỗ trợ và mức cam kết','Bạn cần hỗ trợ gì? Cam kết đạt mục tiêu từ 1 đến 10? Nếu dưới 7: Điều gì khiến con số chưa cao hơn? (Quay lại O, cắt nhỏ bước)'],['Tóm lại','Hãy cùng tóm lại, đâu là những hành động bạn sẽ làm? Bạn nhắc lại giúp tôi: làm gì, bao nhiêu, khi nào, và tôi sẽ thấy bằng cách nào.']] },
    commitCriteria:[['1 · Hành vi','Làm gì, nói thấy được','VD: gửi bản nháp cho chị'],['2 · Con số','Bao nhiêu, mấy lần','VD: 4 tuần liên tiếp'],['3 · Mốc','Bắt đầu và xong khi nào','VD: trước 15h thứ Tư'],['4 · Cách kiểm chứng','Ai thấy, bằng cách nào','VD: qua email cho chị']],
    vagueExamples:[['Em sẽ cố gắng hơn.','Em sẽ gửi bản nháp báo cáo tuần cho chị trước 15h thứ Tư, 4 tuần liên tiếp, bắt đầu từ tuần này; chị kiểm tra qua email.'],['Em sẽ báo cáo đúng hạn.','Em nộp 100% báo cáo tháng trước 17h ngày 5, bắt đầu từ tháng sau; em tải lên thư mục chung và nhắn chị khi xong.'],['Em sẽ phối hợp tốt hơn với bên Marketing.','Em họp 15 phút với trưởng nhóm Marketing sáng thứ Ba hằng tuần, 6 tuần liên tục, bắt đầu từ tuần sau; em gửi chị biên bản 3 dòng sau mỗi buổi.']],
    reactions:[['defensive','Thanh minh, đổ ra hoàn cảnh','Tôi hiểu (hoàn cảnh) làm việc này khó hơn. Trong phần bạn kiểm soát được, bước nhỏ nhất bạn có thể làm là gì?'],['apology','Xin lỗi rồi không đổi','Cảm ơn bạn đã nhận phần của mình. Để lần sau khác đi, bạn sẽ làm gì khác ở (bước cụ thể)?'],['nod','Gật cho xong','Tôi thấy bạn đồng ý rất nhanh. Bạn nhắc lại giúp tôi: bạn sẽ làm gì, khi nào, và điều gì có thể cản bạn?'],['monkey','Nhờ làm hộ','Tôi hiểu bạn muốn tôi giúp. Bạn đã thử gì rồi? Nếu tôi không ở đây, bạn sẽ chọn cách nào?']],
    reviewQuestions:['Bạn đã học được gì?','Trải nghiệm này tác động thế nào đến sự phát triển của bạn?','Bạn muốn làm gì khác đi?','Tôi có thể hỗ trợ bạn thế nào?'],
    checklist:['Mở bằng một câu công nhận, và kết bằng một câu hỏi','Không dùng chữ "nhưng", không kết tội','Im lặng 3–5 giây sau câu hỏi quan trọng; coachee nói nhiều hơn coach','Chốt W đủ 4 tiêu chí và hỏi mức cam kết 1–10'] },

  en:{ title:'The accountability conversation',
    subtitle:'When someone has gone wrong or not kept a promise, and has not yet taken responsibility',
    useWhen:'The result is not there, a promise was not kept, or after each stage of the plan',
    remember:['Ask so the person takes responsibility themselves; don’t do it for them, don’t accuse','Facts first, feelings second','Say "we" when looking back at your own part','Open with acknowledgment, close with a question, avoid the word "but"'],
    G:{ cap:'Name the destination, don’t assign blame', lines:[['Acknowledge before getting into it','I know you put real effort into {{WELL}}. Today I’d like us to look back at {{TASK}} together.'],['Restate the agreed goal','The goal we agreed is {{GOAL}} by {{DEADLINE}}. Today let’s review progress and choose the next step.'],['Be explicit: no blame','I’m not here to work out who was right or wrong; I’m here to work out how we get the result.'],['Invite them to set the focus','What would you most like to spend this time on?']] },
    R:{ cap:'Facts first, feelings second · "we"', lines:[['State the facts as behavior','According to the plan, {{TASK}} was due on {{DEADLINE}}; as of now, {{FACT}}.'],['Review progress','At the current pace, what have you achieved compared with the original expectation? How do you feel about it?'],['Find the unplanned','What happened that you didn’t plan for? What obstacle is holding you back? (Silence 3–5 seconds, keep listening)'],['Self-rate commitment','On a scale of 1 to 10, how committed are you to this goal? What would make that number 2 points higher?'],['Take responsibility together','Looking at this honestly, what did each of us do — knowingly or not — that led here? My part is (…). What is yours?'],['Look at the early signs','What did we fail to do in time when the early signs appeared?'],['Look at the consequences','If this continues, what will the consequences be — for the result, for the team, and for you: {{IMPACT}}.']] },
    O:{ cap:'Push according to the person’s D level', lines:[['Open with a general question','What more can we do to get the result we want? How should you and I work together on this?'],['Widen the options','What other ways are there? If nothing were holding you back, what would you do?'],['Choose one direction','Of the options we’ve named, which do you choose? Why?']],
        push:{ D1:[['Request','I’m asking you to do (specific action).'],['Require','To do this well, I need you to (specific behavior).']],
               D2:[['Request','I’m asking you to do (specific action).'],['Require','To do this well, I need you to (specific behavior).']],
               D3:[['Suggest','You might also consider (idea).'],['Draw out','What ideas do you have for getting this result?']],
               D4:[['Suggest','You might also consider (idea).'],['Draw out','What ideas do you have for getting this result?']] } },
    W:{ cap:'A commitment meeting all 4 criteria: behavior · number · milestone · how it is verified', lines:[['Behavior: what, visibly','What specific steps will you take? If I filmed it, what would I see you doing?'],['Number: how much, how often','How much, how many times, to what level counts as done?'],['Milestone: when it starts and ends','What is the deadline for each step? Shall we review on (…)?'],['Verification: who sees it, how','How will we both be able to measure progress? I’ll see it through (email, report, figures…)?'],['Plan B','What is plan B if the result isn’t what we hoped?'],['Support and commitment level','What support do you need? On a scale of 1 to 10, how committed are you? Below 7: What is keeping the number down? (Go back to O, break the step down)'],['Sum up','Let’s sum up: what are the actions you will take? Say it back to me — what, how much, by when, and how I will see it.']] },
    commitCriteria:[['1 · Behavior','What you do, visibly','e.g. send me the draft'],['2 · Number','How much, how often','e.g. 4 weeks running'],['3 · Milestone','When it starts and ends','e.g. before 3pm Wednesday'],['4 · Verification','Who sees it, how','e.g. by email to me']],
    vagueExamples:[['I’ll try harder.','I’ll send you the draft weekly report before 3pm every Wednesday for 4 weeks running, starting this week; you can check by email.'],['I’ll report on time.','I’ll submit 100% of monthly reports before 5pm on the 5th, starting next month; I’ll upload to the shared folder and message you when it’s done.'],['I’ll coordinate better with Marketing.','I’ll hold a 15-minute meeting with the Marketing team lead every Tuesday morning for 6 weeks, starting next week; I’ll send you 3 lines of notes after each one.']],
    reactions:[['defensive','Explaining it away, blaming circumstances','I understand (circumstance) made this harder. Within the part you control, what is the smallest step you could take?'],['apology','Apologises but nothing changes','Thank you for owning your part. To make next time different, what will you do differently at (specific step)?'],['nod','Nods it away','I notice you agreed very quickly. Say it back to me: what will you do, by when, and what might get in your way?'],['monkey','Asks you to do it for them','I understand you’d like my help. What have you tried? If I weren’t here, which way would you go?']],
    reviewQuestions:['What have you learned?','How has this experience affected your development?','What would you like to do differently?','How can I support you?'],
    checklist:['Opened with acknowledgment, closed with a question','Didn’t use the word "but", didn’t accuse','3–5 seconds of silence after key questions; the coachee spoke more than the coach','Closed W with all 4 criteria and asked for a 1–10 commitment level'] }
},

/* ---------- 10. CONVERSATION STARTER THEO PHONG CÁCH ---------- */
starters: {
  S1:{ vi:{ intent:'Dạy việc và cho thấy kết quả tốt trông thế nào', how:'Nói rõ, hỏi để kiểm tra đã hiểu chưa',
        G:['Hôm nay mình thống nhất việc cần làm. Kết quả tôi cần là {{GOAL}}, trước {{DEADLINE}}.','Làm tốt nghĩa là {{STANDARD}}. Bạn nhắc lại giúp tôi để chắc mình cùng hiểu một điều.'],
        R:['Bạn đã làm việc nào giống thế này chưa? Phần nào bạn đã nắm, phần nào còn mới?','Theo bạn, bước nào sẽ khó nhất với bạn?'],
        O:['Để tôi chỉ cách làm. Bước 1 là (…), bước 2 là (…). Đây là mẫu đạt yêu cầu.','Chỗ nào chưa rõ, bạn hỏi tôi ngay bây giờ.'],
        W:['Bạn làm đến {{CHECKPOINT}} rồi gửi tôi xem.','Bạn nói lại giúp tôi: bạn sẽ làm gì, đến khi nào? Mình gặp lại vào (…).'] },
      en:{ intent:'Teach the task and show what good looks like', how:'Tell clearly, ask to check understanding',
        G:['Let’s agree today what needs doing. The result I need is {{GOAL}}, by {{DEADLINE}}.','Doing it well means {{STANDARD}}. Say it back to me so I know we understand the same thing.'],
        R:['Have you done anything like this before? What do you already have, what is new?','Which step do you think will be hardest for you?'],
        O:['Let me show you how. Step 1 is (…), step 2 is (…). Here is a sample that meets the standard.','Anything unclear, ask me right now.'],
        W:['Work through to {{CHECKPOINT}} then send it to me.','Say it back to me: what will you do, by when? Let’s meet again on (…).'] } },
  S2:{ vi:{ intent:'Tiếp sức lại trước khi dạy lại', how:'Vừa hỏi vừa nói, giải thích vì sao',
        G:['Dạo này việc {{TASK}} với bạn thế nào? Điều gì đang làm bạn nặng đầu nhất?','Mục tiêu mình đã chốt là {{GOAL}}, trước {{DEADLINE}}. Mình cùng nhìn lại nhé.'],
        R:['Tôi biết việc này khó hơn bạn nghĩ. Phần {{WELL}} bạn làm tốt; phần {{GAP}} còn chật vật.','Điều gì khiến bạn thấy nản nhất ở việc này?'],
        O:['Bạn còn cách nào khác không? Đây là hướng tôi thấy có thể thử.','Sau khi nghe ý bạn, tôi chọn hướng này, và đây là lý do vì sao.'],
        W:['Từ 1 đến 10, bạn tự tin đến đâu? Điều gì giúp tăng thêm 2 điểm?','Tôi tin bạn làm được. Mình xem lại vào (…) nhé.'] },
      en:{ intent:'Re-energize before reteaching', how:'Ask and tell, explain the why',
        G:['How is {{TASK}} going for you these days? What is weighing on you most?','The goal we agreed is {{GOAL}}, by {{DEADLINE}}. Let’s look at it together.'],
        R:['I know this is harder than you expected. You’ve done {{WELL}} well; {{GAP}} is still a struggle.','What is the most discouraging part of this for you?'],
        O:['What other ways can you see? Here is a direction I think is worth trying.','Having heard you, I’d choose this direction, and here is why.'],
        W:['On a scale of 1 to 10, how confident are you? What would add 2 points?','I believe you can do this. Let’s review on (…).'] } },
  S3:{ vi:{ intent:'Xây dựng sự tự tin', how:'Hỏi nhiều hơn nói; chỉ đưa ý tưởng khi được nhờ',
        G:['Hôm nay bạn muốn tập trung vào điều gì? Làm sao bạn biết mình đã đạt?','Mục tiêu {{GOAL}} của bạn đang đến đâu rồi?','Vậy bạn cần tôi lắng nghe, đúng không? Cách tôi hỗ trợ bạn tốt nhất là gì?'],
        R:['So với mục tiêu, bạn đang ở đâu? Điều gì đang phát huy hiệu quả? Điều gì chưa?','Thách thức thật sự ở đây là gì?','Việc này ảnh hưởng thế nào đến sự tự tin hay động lực của bạn?'],
        O:['Bạn có những phương án nào? Ưu và nhược điểm của từng phương án?','Phương án nào là tốt nhất? Nếu chọn phương án đó, bạn cần làm những bước nào?'],
        W:['Bước đầu tiên bạn sẽ làm là gì? Từ 1 đến 10, bạn cam kết ở mức nào?','Tôi tin là bạn có thể. Giống lần trước, bạn đã {{WELL}}.','Tôi luôn sẵn sàng lắng nghe. Cần tôi lúc nào, bạn cứ gọi.'] },
      en:{ intent:'Build confidence', how:'Ask more than you tell; offer ideas only when asked',
        G:['What would you like to focus on today? How will you know you’ve achieved it?','Where is your goal, {{GOAL}}, up to now?','So you need me to listen, is that right? What is the best way for me to support you?'],
        R:['Compared with the goal, where are you? What is working? What isn’t?','What is the real challenge here?','How is this affecting your confidence or motivation?'],
        O:['What options do you have? What are the pros and cons of each?','Which option is best? If you take it, what steps will you need?'],
        W:['What is the first step you’ll take? On a scale of 1 to 10, how committed are you?','I believe you can. Just like last time, you {{WELL}}.','I’m always here to listen. Call me whenever you need.'] } },
  S4:{ vi:{ intent:'Trao quyền và ghi nhận chuyên môn', how:'Hỏi nhiều, nghe nhiều, chỉ vào cuộc khi được nhờ',
        G:['Bạn muốn nói về điều gì? Bạn cập nhật giúp tôi {{TASK}} đến đâu rồi?','Mục tiêu {{GOAL}} còn phù hợp với bạn không, hay cần điều chỉnh gì?'],
        R:['So với mục tiêu, bạn tự đánh giá mình đang ở đâu? Thách thức thật sự là gì?','Có gì tôi nên biết mà tôi chưa hỏi không?'],
        O:['Bạn có ý tưởng gì để việc này tốt hơn nữa?','Bạn muốn tôi tham gia ở mức nào, ở khâu nào?'],
        W:['Bước tiếp theo bạn dự định là gì? Bạn cần quyết định hay nguồn lực nào từ tôi?','Tôi trân trọng đóng góp của bạn ở {{WELL}}. Mình gặp lại khi nào thì hợp lý?'] },
      en:{ intent:'Empower and recognise expertise', how:'Ask a lot, listen a lot, step in only when asked',
        G:['What would you like to talk about? Can you update me on where {{TASK}} is?','Is the goal {{GOAL}} still right for you, or does it need adjusting?'],
        R:['Compared with the goal, where do you rate yourself? What is the real challenge?','Is there anything I should know that I haven’t asked about?'],
        O:['What ideas do you have to make this even better?','How much do you want me involved, and at which point?'],
        W:['What is your next step? What decision or resource do you need from me?','I appreciate your contribution on {{WELL}}. When would it make sense to meet again?'] } }
},

/* ---------- 11. THOÁI TRÀO & BẤT ĐỒNG D ---------- */
extras: {
  regression:{ vi:{ title:'Cải thiện thoái trào', def:'Nhân viên / đội ngũ đã từng có năng lực và mức độ cam kết cao hơn trong quá khứ nhưng hiệu suất đang giảm.',
      steps:[['1 · Bắt đầu với S3','Đặt câu hỏi mở · Lắng nghe · Dẫn dắt giúp nhân viên tự giải quyết vấn đề · Để nhân viên tự trải nghiệm một thời gian'],['2 · Nếu không hiệu quả, dùng S2 và đặt lại mục tiêu','Chỉ thị (tell-show) · Giám sát chặt chẽ · Khen ngợi nếu có tiến bộ · Thường xuyên đưa phản hồi'],['3 · Tăng cường quan sát và giám sát','Cảnh báo hậu quả nếu tiếp tục làm việc không hiệu quả']] },
    en:{ title:'Addressing regression', def:'A person or team who had higher competence and commitment in the past but whose performance is now declining.',
      steps:[['1 · Start with S3','Ask open questions · Listen · Guide them to solve the problem themselves · Let them experience it for a while'],['2 · If that doesn’t work, use S2 and reset the goal','Tell-show · Monitor closely · Praise any progress · Give feedback frequently'],['3 · Step up observation and monitoring','Warn of the consequences if performance does not improve']] } },
  disagreement:{ vi:{ title:'Xử lý bất đồng về cấp độ D',
      common:'Hai nguyên nhân chung: không hiểu hết yêu cầu công việc, và không được nhận phản hồi liên tục để nhận ra trạng thái của mình.',
      cases:[['D2 nghĩ mình là D3','Tự đánh giá cao hơn thực tế. Thường là nhóm tuyển ngang: kỹ năng mềm tốt và nghĩ rằng kỹ năng chuyên môn hiện tại "đủ xài".'],['D3 nghĩ mình là D2','Tự đánh giá thấp hơn thực tế. Giai đoạn sa sút tinh thần: kỹ năng khá thành thục nhưng thất bại trong một thời gian dài.']],
      steps:[['1 · Rà soát mục tiêu','Quay lại việc cụ thể và tiêu chuẩn đã chốt, chưa bàn "ai đúng" · Hỏi bạn muốn được hỗ trợ ở mức nào · Mời bạn đưa bằng chứng, so với chuẩn'],['2 · Thỏa thuận','Ghi nhận phần đã đồng ý với nhau · Việc ít quan trọng: cho thử theo cách của bạn (1–2 tuần), rồi cùng xem lại · Việc quan trọng và gấp: đề nghị làm theo cách lãnh đạo đề xuất'],['3 · Bắt đầu lại','Chốt mốc xem lại và tiêu chuẩn để so sánh · Hội thoại 1:1 thường xuyên, phản hồi hai chiều · Đạt chuẩn thì giao thêm quyền tự quyết']],
      note:'Nhớ: bàn bằng bằng chứng, không bàn bằng nhãn.' },
    en:{ title:'Handling disagreement about development level',
      common:'Two shared causes: not fully understanding what the job requires, and not getting continuous feedback to recognise their own state.',
      cases:[['A D2 who thinks they are D3','Rates themselves above reality. Often a lateral hire: good soft skills, assumes current technical skills are "good enough".'],['A D3 who thinks they are D2','Rates themselves below reality. A low-morale phase: skills are fairly solid but they have been failing for a while.']],
      steps:[['1 · Review the goal','Go back to the specific task and the agreed standard, without debating who is right · Ask how much support they want · Invite them to bring evidence, against the standard'],['2 · Agree','Note what you already agree on · Low-stakes task: let them try their way (1–2 weeks), then review together · High-stakes and urgent: ask them to do it the way you propose'],['3 · Start again','Set a review point and the standard for comparison · Frequent 1:1s, two-way feedback · When the standard is met, hand over more autonomy']],
      note:'Remember: argue with evidence, not with labels.' } },
  monkey:{ vi:{ title:'Con khỉ trên vai tôi', intro:'Những việc bạn đã làm thay, sửa hộ hoặc quyết hộ nhân viên.',
      reasons:['Gấp','Tôi làm nhanh hơn','Sợ sai','Thương nhân viên','Chưa tin'],
      questions:['Điều gì đã xảy ra? Lý do nào lặp lại nhiều nhất?','Mỗi lần làm thay, điều gì xảy ra với nhân viên, và với thời gian của bạn?','Tuần tới có việc nào bạn sẽ hỏi "Bạn nghĩ sao?" trước khi tự làm?'] },
    en:{ title:'The monkey on my shoulder', intro:'The things you did for, fixed for, or decided for your team member.',
      reasons:['It was urgent','I’m faster','Afraid of mistakes','Felt sorry for them','Didn’t trust them yet'],
      questions:['What happened? Which reason comes up most often?','Each time you do it for them, what happens to them, and to your time?','Which task next week will you ask "What do you think?" about before doing it yourself?'] } }
},

/* ---------- 12. PHÂN TÍCH & XỬ LÝ VẤN ĐỀ (KHUNG G-R-O-W) ---------- */
problemSolving: {
  vi:{
    title:'Phân tích & Xử lý vấn đề theo khung G-R-O-W',
    subtitle:'Đặt câu hỏi theo G-R-O-W để nhân viên nhìn đúng thực trạng, phân tích nguyên nhân gốc rễ và tự xây kế hoạch xử lý',
    useWhen:'Khi công việc gặp sự cố, tắc nghẽn, phát sinh lỗi lặp lại, hoặc nhân viên mang vấn đề đến hỏi cách xử lý',
    remember:[
      'Đi đúng trình tự G – R – O – W: làm rõ đích đến trước, đối diện thực trạng & nguyên nhân rồi mới bàn giải pháp',
      'Hỏi để nhân viên tự phân tích và đề xuất phương án — tránh nhận "con khỉ" làm thay',
      'Điều chỉnh tỷ lệ hỏi – chỉ dẫn theo cấp độ D của nhân viên ở đúng nhiệm vụ này'
    ],
    steps:[
      { k:'G', t:'Xác định mục tiêu (Goal)', cap:'Tầm nhìn · Ưu tiên · Cùng hiểu đích đến',
        lines:[
          ['Làm rõ đích đến','Với {{TASK}}, cụ thể bạn muốn đạt được điều gì sau buổi trao đổi hôm nay? Mục tiêu cần đạt là {{GOAL}} trước {{DEADLINE}}.'],
          ['Tiêu chuẩn đạt được','Làm thế nào bạn biết mình đã giải quyết xong và đạt mục tiêu này?'],
          ['Tầm nhìn & Ưu tiên','Tại sao việc xử lý dứt điểm vấn đề này lại quan trọng lúc này? Điều gì cần ưu tiên trước nhất?']
        ] },
      { k:'R', t:'Đối diện thực trạng (Reality)', cap:'Đánh giá lại · Trách nhiệm · Tìm nguyên nhân gốc rễ',
        lines:[
          ['Đánh giá đã làm gì','Với {{TASK}}, bạn đã làm những gì cho đến hiện tại? Cái gì đã hiệu quả, cái gì chưa hiệu quả?'],
          ['Nêu rõ vấn đề & sự thật','Theo dữ kiện hiện có là {{FACT}}, theo bạn vấn đề cốt lõi ở đây là gì? Nếu tiếp diễn, nó tác động thế nào đến {{IMPACT}}?'],
          ['Tìm nguyên nhân gốc rễ','Nguyên nhân thật sự dẫn đến tình trạng này là gì? Đâu là phần nguyên nhân nằm trong tầm kiểm soát của chúng ta?'],
          ['Nhìn nhận trách nhiệm','Nhìn lại toàn bộ quá trình, phần trách nhiệm của bạn trong tình huống này là gì, và phần của tôi là gì?']
        ] },
      { k:'O', t:'Khám phá giải pháp (Options)', cap:'Tư duy sáng tạo · Tư duy phát triển · Mở rộng lựa chọn',
        lines:[
          ['Mở rộng phương án','Để giải quyết nguyên nhân gốc rễ vừa nêu, bạn thấy có những phương án nào? Còn cách làm nào khác nữa không?'],
          ['Phân tích ưu – nhược điểm','Với từng phương án, ưu điểm, rủi ro và nguồn lực cần có là gì?'],
          ['Chọn phương án tối ưu','Trong các lựa chọn đó, phương án nào tối ưu nhất với bạn lúc này? Nếu tôi không ở đây, bạn sẽ chọn cách nào trước?']
        ] },
      { k:'W', t:'Lên kế hoạch hành động & hỗ trợ (Way forward)', cap:'Lên kế hoạch · Sự sẵn sàng · Tóm ý chính · Hỗ trợ & phối hợp',
        lines:[
          ['Lên kế hoạch cụ thể','Kế hoạch sắp tới của bạn là gì? Bước đầu tiên bạn sẽ làm là gì và hoàn thành trước {{DEADLINE}}?'],
          ['Lường trước khó khăn','Bạn dự đoán có thể gặp khó khăn hay rào cản gì khi triển khai? Bạn sẽ xử lý ra sao?'],
          ['Mức độ sẵn sàng','Từ 1 đến 10, mức độ sẵn sàng và cam kết của bạn với kế hoạch này là bao nhiêu? Điều gì giúp con số đó cao hơn?'],
          ['Hỗ trợ & phối hợp','Bạn cần tôi hỗ trợ gì? Chúng ta sẽ phối hợp và kiểm tra tiến độ với nhau như thế nào?'],
          ['Tóm lại điểm chính','Bạn tóm lại giúp tôi những điểm chính đã thống nhất: làm gì, khi nào xong và khi nào mình xem lại nhé.']
        ] }
    ],
    byD:{
      D1:'Với D1: dùng khung G-R-O-W nhưng bạn dẫn dắt rõ ở bước O và W — giải thích nguyên nhân và chỉ dẫn trực tiếp cách làm chuẩn.',
      D2:'Với D2: lắng nghe sự bối rối ở bước R trước, cùng phân tích nguyên nhân, gợi ý 2 phương án ở bước O rồi bạn chốt hướng và giải thích vì sao.',
      D3:'Với D3: hỏi mở xuyên suốt G-R-O-W để nhân viên tự phân tích gốc rễ và tự chọn phương án; chỉ góp ý thêm khi họ hỏi.',
      D4:'Với D4: để nhân viên chủ động tự phân tích, quyết định giải pháp và chỉ báo lại kế hoạch hành động hoặc nguồn lực cần bạn tháo gỡ.'
    },
    checklist:[
      'G: Đã làm rõ muốn đạt được gì, tiêu chuẩn đạt và vì sao quan trọng',
      'R: Đã đánh giá cái hiệu quả/chưa hiệu quả, chỉ ra đúng vấn đề và nguyên nhân gốc rễ',
      'O: Nhân viên tự nêu được nhiều phương án và chọn ra phương án tối ưu',
      'W: Đã chốt kế hoạch, rào cản, mức độ sẵn sàng (1–10), cách phối hợp và tóm ý chính'
    ]
  },
  en:{
    title:'Problem Analysis & Solving (G-R-O-W Framework)',
    subtitle:'Use G-R-O-W questions to help team members face reality, uncover root causes, and build their own action plan',
    useWhen:'When work hits a snag, an issue repeats, or a team member brings a problem asking you to fix it',
    remember:[
      'Follow G – R – O – W in order: clarify the goal first, examine reality and root causes before jumping to options',
      'Ask so they analyse and propose options — avoid taking the monkey onto your shoulder',
      'Adjust how much you ask vs. direct based on their D level on this specific task'
    ],
    steps:[
      { k:'G', t:'Clarify the Goal', cap:'Vision · Priorities · Shared destination',
        lines:[
          ['Define the outcome','On {{TASK}}, what specifically do you want to achieve from our conversation today? Our target is {{GOAL}} by {{DEADLINE}}.'],
          ['Success criteria','How will you know the problem is solved and the goal is met?'],
          ['Why it matters','Why is resolving this important right now? What is the top priority?']
        ] },
      { k:'R', t:'Face the Reality', cap:'Re-evaluate · Responsibility · Root cause',
        lines:[
          ['Review what was done','On {{TASK}}, what have you done so far? What worked and what didn’t?'],
          ['Name the problem & facts','Looking at the facts ({{FACT}}), what is the core problem here? If it continues, how does it affect {{IMPACT}}?'],
          ['Uncover root causes','What is the real root cause behind this? Which causes are within our control?'],
          ['Own responsibility','Looking back honestly, what is your part in how this happened, and what is mine?']
        ] },
      { k:'O', t:'Explore Options', cap:'Creative thinking · Growth mindset · Widen choices',
        lines:[
          ['Generate options','To tackle the root cause we named, what options do you have? What different ways could we try?'],
          ['Weigh pros and cons','For each option, what are the upsides, risks, and resources needed?'],
          ['Choose the best option','Which option is optimal right now? If I weren’t here, which one would you choose first?']
        ] },
      { k:'W', t:'Way Forward & Support', cap:'Action plan · Readiness · Summary · Support & coordination',
        lines:[
          ['Lock the plan','What is your plan going forward? What is your first concrete step and by {{DEADLINE}}?'],
          ['Anticipate obstacles','What difficulties might come up during execution, and how will you handle them?'],
          ['Check readiness','On a scale of 1 to 10, how ready and committed are you to this plan? What would raise that number?'],
          ['Support & coordination','What support do you need from me? How shall we coordinate and check progress?'],
          ['Summarise key points','Please sum up the key points we agreed: what you’ll do, by when, and when we’ll review.']
        ] }
    ],
    byD:{
      D1:'For D1: follow G-R-O-W while leading clearly in O and W — explain the cause and give direct instructions on the standard fix.',
      D2:'For D2: listen to their frustration in R first, analyse together, offer 2 options in O, then decide the direction and explain why.',
      D3:'For D3: ask open questions across G-R-O-W so they diagnose the root cause and choose the option; add input only if asked.',
      D4:'For D4: let them diagnose, decide the fix, and simply update you on the action plan or resources they need cleared.'
    },
    checklist:[
      'G: Clarified what to achieve, how to know it is met, and why it matters',
      'R: Reviewed what worked/didn’t, named the core problem and root cause',
      'O: Team member generated multiple options and chose the optimal one',
      'W: Agreed plan, obstacles, readiness (1–10), coordination, and summary'
    ]
  }
}

};
