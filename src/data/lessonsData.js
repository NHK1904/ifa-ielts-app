// Complete Lessons 1 - 11 Vocabulary, Collocations, and Grammar Rules
// Sourced from "t_ng_h_p_ch_v_t_v_ng_lesson_1_11.md"

export const LESSON_CURRICULUM = [
  {
    id: 1,
    title: "Lesson 1: Introduction & Pronunciation",
    subtitle: "Nhập môn, Bảng phiên âm quốc tế (IPA) & Quy tắc phát âm",
    grammarFocus: "IPA, Word Stress & Linking Sounds (phụ âm - nguyên âm, âm /j/)",
    keyRuleSummary: "Quy tắc nối âm: Nối phụ âm kết thúc với nguyên âm bắt đầu từ kế tiếp (e.g. 'spend a' -> /spen-də/), nối hai phụ âm giống nhau, nối âm biến đổi /t/ + /j/ -> /tʃ/."
  },
  {
    id: 2,
    title: "Lesson 2: Shopping",
    subtitle: "Mua sắm Online vs Offline & Kỹ năng Collocations",
    grammarFocus: "Collocations & Đoán nghĩa theo ngữ cảnh (Contextual Guessing)",
    keyRuleSummary: "Học từ vựng theo cụm từ cố định (Collocations) thay vì học từ đơn lẻ: make a purchase (mua hàng), compare prices (so sánh giá), relieve stress (xả stress)."
  },
  {
    id: 3,
    title: "Lesson 3: Tenses and Sports",
    subtitle: "Hiện tại đơn vs Hiện tại tiếp diễn & Thể thao",
    grammarFocus: "Present Simple (S + V(s/es)) vs Present Continuous (S + am/is/are + V-ing)",
    keyRuleSummary: "Dùng Hiện tại đơn cho thói quen, chân lý, lịch trình (e.g. 'I hit the gym twice a week'). Dùng Hiện tại tiếp diễn cho hành động diễn ra tại thời điểm nói hoặc xu hướng tạm thời."
  },
  {
    id: 4,
    title: "Lesson 4: Tenses and Learning",
    subtitle: "Quá khứ đơn vs Hiện tại hoàn thành & Học tập",
    grammarFocus: "Past Simple (S + V2/ed) vs Present Perfect (S + have/has + V3/ed)",
    keyRuleSummary: "Quá khứ đơn dùng khi thời điểm đã chấm dứt hoàn toàn (yesterday, last year, in 2022). Hiện tại hoàn thành dùng khi hành động bắt đầu trong quá khứ kéo dài đến hiện tại hoặc kết quả còn liên quan (since, for, already)."
  },
  {
    id: 5,
    title: "Lesson 5: Transport",
    subtitle: "Tương lai đơn vs Be going to & Giao thông",
    grammarFocus: "Future Simple (will + V) vs Be Going To + V vs Present Continuous",
    keyRuleSummary: "Will: Quyết định tại thời điểm nói, dự đoán không bằng chứng. Be going to: Dự định từ trước hoặc dự đoán có bằng chứng cụ thể. Present Cont: Kế hoạch đã chốt lịch, vé, người tham gia."
  },
  {
    id: 6,
    title: "Lesson 6: Healthy Lifestyles",
    subtitle: "Câu điều kiện Loại 0, 1, 2 & Lối sống lành mạnh",
    grammarFocus: "Zero, First & Second Conditionals",
    keyRuleSummary: "Type 0 (Chân lý): If + V(s/es), V(s/es). Type 1 (Có thể xảy ra): If + V(s/es), will + V. Type 2 (Giả định không thật ở hiện tại): If + V2/ed (were), would + V."
  },
  {
    id: 7,
    title: "Lesson 7: Friends and Relations",
    subtitle: "Câu bị động (Passive Voice) & Tình cảm gia đình, bạn bè",
    grammarFocus: "Passive Voice: S + be + V3/ed (+ by O)",
    keyRuleSummary: "Nhấn mạnh vào đối tượng chịu tác động. Hiện tại: am/is/are + V3/ed. Quá khứ: was/were + V3/ed. Modal verbs: modal + be + V3/ed."
  },
  {
    id: 8,
    title: "Lesson 8 & 9: Comparatives, Superlatives & Relative Clauses",
    subtitle: "So sánh hơn, so sánh nhất & Mệnh đề quan hệ",
    grammarFocus: "Comparatives/Superlatives & Relative Pronouns (who, which, that, whose, where)",
    keyRuleSummary: "So sánh hơn: adj-er than / more adj than. So sánh nhất: the adj-est / the most adj. Mệnh đề quan hệ: 'who' thay người (chủ ngữ), 'whom' thay tân ngữ, 'which' thay vật, 'whose' sở hữu."
  },
  {
    id: 10,
    title: "Lesson 10: Sentence Structures & Review",
    subtitle: "Cấu trúc câu: Simple, Compound, Complex & Công việc",
    grammarFocus: "Simple (Đơn), Compound (Ghép: FANBOYS), Complex (Phức: although/because/if/while)",
    keyRuleSummary: "Nâng Band Grammatical Range bằng cách kết hợp mệnh đề độc lập với liên từ phụ thuộc (Subordinating Conjunctions: Although, Because, While, So that)."
  },
  {
    id: 11,
    title: "Lesson 11: Friendship and Leisure time",
    subtitle: "Kỹ năng Reading (Skimming & Scanning) & Thời gian rảnh",
    grammarFocus: "Skimming (Đọc lướt ý chính), Scanning (Quét từ khóa & chi tiết)",
    keyRuleSummary: "Skimming: Đọc tiêu đề, câu đầu/cuối đoạn để hiểu đại ý trong 1-2 phút. Scanning: Dò nhanh mắt để tìm tên riêng, con số, thuật ngữ cụ thể."
  }
];

export const VOCABULARY_DATABASE = [
  // --- Lesson 1 ---
  {
    id: "v-1-1",
    lesson: 1,
    term: "purchase",
    ipa: "/ˈpɜː.tʃəs/",
    partOfSpeech: "verb / noun",
    vietnamese: "mua sắm; món đồ đã mua",
    example: "I usually make a purchase online after reading customer reviews.",
    collocation: "make a purchase"
  },
  {
    id: "v-1-2",
    lesson: 1,
    term: "satisfaction",
    ipa: "/ˌsæt.ɪsˈfæk.ʃən/",
    partOfSpeech: "noun",
    vietnamese: "sự hài lòng, thỏa mãn",
    example: "Completing tasks on time brings me a great sense of satisfaction.",
    collocation: "get a sense of satisfaction"
  },
  {
    id: "v-1-3",
    lesson: 1,
    term: "spend a fortune on",
    ipa: "/spend ə ˈfɔː.tʃuːn ɒn/",
    partOfSpeech: "phrase",
    vietnamese: "chi tiêu một khoản tiền khổng lồ vào cái gì",
    example: "He spent a fortune on high-end electronic gadgets.",
    collocation: "spend a fortune on sth"
  },
  {
    id: "v-1-4",
    lesson: 1,
    term: "be fond of",
    ipa: "/biː ˈfɒnd əv/",
    partOfSpeech: "phrase",
    vietnamese: "thích, say mê",
    example: "I am fond of listening to acoustic music in the evening.",
    collocation: "be fond of doing sth"
  },
  {
    id: "v-1-5",
    lesson: 1,
    term: "bargaining",
    ipa: "/ˈbɑː.ɡɪ.nɪŋ/",
    partOfSpeech: "noun",
    vietnamese: "việc mặc cả, trả giá",
    example: "Bargaining is common when shopping in traditional open-air markets.",
    collocation: "bargaining skills"
  },
  {
    id: "v-1-6",
    lesson: 1,
    term: "convenience",
    ipa: "/kənˈviː.ni.əns/",
    partOfSpeech: "noun",
    vietnamese: "sự tiện lợi",
    example: "Online shopping sites offer unmatched convenience for busy professionals.",
    collocation: "for convenience"
  },

  // --- Lesson 2 ---
  {
    id: "v-2-1",
    lesson: 2,
    term: "relieve stress",
    ipa: "/rɪˈliːv stres/",
    partOfSpeech: "phrase",
    vietnamese: "giải tỏa căng thẳng, áp lực",
    example: "Playing sports and walking around malls help me relieve stress effectively.",
    collocation: "relieve stress / pressure"
  },
  {
    id: "v-2-2",
    lesson: 2,
    term: "unwind",
    ipa: "/ˌʌnˈwaɪnd/",
    partOfSpeech: "verb",
    vietnamese: "thư giãn, xả hơi",
    example: "I like to unwind with a good movie after an eight-hour working day.",
    collocation: "unwind after work"
  },
  {
    id: "v-2-3",
    lesson: 2,
    term: "a keen shopper",
    ipa: "/ə kiːn ˈʃɒp.ər/",
    partOfSpeech: "phrase",
    vietnamese: "người rất thích mua sắm, tín đồ shopping",
    example: "I’m a keen shopper and often hunt for great bargains during sales.",
    collocation: "be a keen shopper"
  },
  {
    id: "v-2-4",
    lesson: 2,
    term: "compare prices",
    ipa: "/kəmˈpeər praɪsɪz/",
    partOfSpeech: "phrase",
    vietnamese: "so sánh giá cả giữa các nơi",
    example: "I always compare prices on multiple sites before placing an order.",
    collocation: "compare prices across shops"
  },
  {
    id: "v-2-5",
    lesson: 2,
    term: "window-shop",
    ipa: "/ˈwɪn.dəʊˌʃɒp/",
    partOfSpeech: "verb",
    vietnamese: "đi dạo ngắm đồ qua tủ kính mà không mua",
    example: "On rainy Sundays, we simply window-shop at the department store.",
    collocation: "go window-shopping"
  },
  {
    id: "v-2-6",
    lesson: 2,
    term: "great bargains",
    ipa: "/ɡreɪt ˈbɑː.ɡɪnz/",
    partOfSpeech: "phrase",
    vietnamese: "những món đồ mua được với giá rất hời",
    example: "Black Friday is the ideal occasion to snag great bargains on clothing.",
    collocation: "hunt for great bargains"
  },
  {
    id: "v-2-7",
    lesson: 2,
    term: "drive sb crazy",
    ipa: "/draɪv ... ˈkreɪ.zi/",
    partOfSpeech: "phrase",
    vietnamese: "khiến ai đó phát điên, bực mình",
    example: "Being stuck in bumper-to-bumper traffic jams drives me crazy.",
    collocation: "drive sb crazy / mad"
  },
  {
    id: "v-2-8",
    lesson: 2,
    term: "waterproof",
    ipa: "/ˈwɔː.tə.pruːf/",
    partOfSpeech: "adjective",
    vietnamese: "chống thấm nước",
    example: "I purchased a waterproof jacket for my upcoming camping trip.",
    collocation: "waterproof material / watch"
  },

  // --- Lesson 3 ---
  {
    id: "v-3-1",
    lesson: 3,
    term: "hit the gym",
    ipa: "/hɪt ðə dʒɪm/",
    partOfSpeech: "phrase",
    vietnamese: "đi đến phòng gym để tập luyện",
    example: "I hit the gym three times a week to stay fit and build endurance.",
    collocation: "hit the gym regularly"
  },
  {
    id: "v-3-2",
    lesson: 3,
    term: "keep fit",
    ipa: "/kiːp fɪt/",
    partOfSpeech: "phrase",
    vietnamese: "giữ dáng, giữ cơ thể khỏe mạnh",
    example: "Regular swimming is an excellent way to keep fit and burn calories.",
    collocation: "keep fit and healthy"
  },
  {
    id: "v-3-3",
    lesson: 3,
    term: "at my own pace",
    ipa: "/æt maɪ əʊn peɪs/",
    partOfSpeech: "phrase",
    vietnamese: "theo nhịp độ/tốc độ của riêng bản thân",
    example: "I enjoy jogging alone because I can exercise at my own pace.",
    collocation: "learn / run at one's own pace"
  },
  {
    id: "v-3-4",
    lesson: 3,
    term: "team spirit",
    ipa: "/tiːm ˈspɪr.ɪt/",
    partOfSpeech: "noun",
    vietnamese: "tinh thần đồng đội",
    example: "Playing football fosters intense team spirit and communication skills.",
    collocation: "promote / build team spirit"
  },
  {
    id: "v-3-5",
    lesson: 3,
    term: "create a lively atmosphere",
    ipa: "/kriˈeɪt ə ˈlaɪv.li ˈæt.mə.sfɪər/",
    partOfSpeech: "phrase",
    vietnamese: "tạo bầu không khí náo nhiệt, sôi động",
    example: "Thousands of cheering supporters created a lively atmosphere at the stadium.",
    collocation: "create a lively atmosphere"
  },
  {
    id: "v-3-6",
    lesson: 3,
    term: "wind down",
    ipa: "/waɪnd daʊn/",
    partOfSpeech: "phrasal verb",
    vietnamese: "thả lỏng, xả hơi sau giờ làm",
    example: "After a frantic day at work, I like to wind down with gentle yoga.",
    collocation: "wind down after a hectic day"
  },

  // --- Lesson 4 ---
  {
    id: "v-4-1",
    lesson: 4,
    term: "meet a deadline",
    ipa: "/miːt ə ˈded.laɪn/",
    partOfSpeech: "phrase",
    vietnamese: "hoàn thành đúng hạn nộp",
    example: "We had to burn the midnight oil to meet a tight project deadline.",
    collocation: "meet a deadline >< miss a deadline"
  },
  {
    id: "v-4-2",
    lesson: 4,
    term: "quick learner",
    ipa: "/kwɪk ˈlɜː.nər/",
    partOfSpeech: "noun",
    vietnamese: "người tiếp thu kiến thức nhanh",
    example: "She is a quick learner who picked up software coding in just months.",
    collocation: "be a quick learner"
  },
  {
    id: "v-4-3",
    lesson: 4,
    term: "pass with flying colors",
    ipa: "/pɑːs wɪð ˈflaɪ.ɪŋ ˈkʌl.əz/",
    partOfSpeech: "idiom",
    vietnamese: "vượt qua kỳ thi với điểm số xuất sắc",
    example: "With dedicated revision, he passed the IELTS examination with flying colors.",
    collocation: "pass the exam with flying colors"
  },
  {
    id: "v-4-4",
    lesson: 4,
    term: "extracurricular activity",
    ipa: "/ˌek.strə.kəˈrɪk.jə.lər ækˈtɪv.ə.ti/",
    partOfSpeech: "noun",
    vietnamese: "hoạt động ngoại khóa",
    example: "Participating in extracurricular activities enhances leadership and social bonds.",
    collocation: "join extracurricular activities"
  },
  {
    id: "v-4-5",
    lesson: 4,
    term: "academic performance",
    ipa: "/ˌæk.əˈdem.ɪk pəˈfɔː.məns/",
    partOfSpeech: "noun",
    vietnamese: "kết quả, thành tích học tập",
    example: "Revising lessons systematically directly boosts your academic performance.",
    collocation: "improve academic performance"
  },

  // --- Lesson 5 ---
  {
    id: "v-5-1",
    lesson: 5,
    term: "means of transport",
    ipa: "/miːnz əv ˈtræn.spɔːt/",
    partOfSpeech: "noun",
    vietnamese: "phương tiện giao thông",
    example: "Motorbikes remain the most ubiquitous means of transport in Vietnam.",
    collocation: "popular means of transport"
  },
  {
    id: "v-5-2",
    lesson: 5,
    term: "commute",
    ipa: "/kəˈmjuːt/",
    partOfSpeech: "verb / noun",
    vietnamese: "đi lại hàng ngày giữa nhà và chỗ làm",
    example: "I commute roughly 30 minutes every morning to reach my office.",
    collocation: "commute to work / school"
  },
  {
    id: "v-5-3",
    lesson: 5,
    term: "exhaust fumes",
    ipa: "/ɪɡˈzɔːst fjuːmz/",
    partOfSpeech: "noun",
    vietnamese: "khói thải độc hại từ động cơ xe",
    example: "Electric vehicles help slash toxic exhaust fumes in densely populated cities.",
    collocation: "emit exhaust fumes"
  },
  {
    id: "v-5-4",
    lesson: 5,
    term: "bumper to bumper",
    ipa: "/ˈbʌm.pər tuː ˈbʌm.pər/",
    partOfSpeech: "idiom",
    vietnamese: "xe cộ nối đuôi san sát nhau (tắc đường)",
    example: "Cars and scooters stood bumper to bumper for kilometers during rush hour.",
    collocation: "traffic is bumper to bumper"
  },
  {
    id: "v-5-5",
    lesson: 5,
    term: "take shortcuts",
    ipa: "/teɪk ˈʃɔːt.kʌts/",
    partOfSpeech: "phrase",
    vietnamese: "đi các đường tắt, lối tắt",
    example: "Riding a motorbike allows me to take shortcuts through back alleys.",
    collocation: "take shortcuts to avoid traffic"
  },

  // --- Lesson 6 ---
  {
    id: "v-6-1",
    lesson: 6,
    term: "maintain a balanced diet",
    ipa: "/meɪnˈteɪn ə ˈbæl.ənst ˈdaɪ.ət/",
    partOfSpeech: "phrase",
    vietnamese: "duy trì chế độ dinh dưỡng cân bằng",
    example: "Maintaining a balanced diet provides continuous energy throughout the day.",
    collocation: "maintain a balanced diet"
  },
  {
    id: "v-6-2",
    lesson: 6,
    term: "break a habit",
    ipa: "/breɪk ə ˈhæb.ɪt/",
    partOfSpeech: "phrase",
    vietnamese: "từ bỏ một thói quen xấu",
    example: "It is notoriously tough to break the habit of staying up past midnight.",
    collocation: "break a bad habit"
  },
  {
    id: "v-6-3",
    lesson: 6,
    term: "build endurance",
    ipa: "/bɪld ɪnˈdjʊə.rəns/",
    partOfSpeech: "phrase",
    vietnamese: "xây dựng sức bền, thể lực dẻo dai",
    example: "Long-distance cycling and swimming are proven ways to build endurance.",
    collocation: "build stamina and endurance"
  },
  {
    id: "v-6-4",
    lesson: 6,
    term: "come down with",
    ipa: "/kʌm daʊn wɪð/",
    partOfSpeech: "phrasal verb",
    vietnamese: "bị mắc/nhiễm bệnh gì",
    example: "Whenever the seasons change, I tend to come down with a seasonal cold.",
    collocation: "come down with the flu / a cold"
  },
  {
    id: "v-6-5",
    lesson: 6,
    term: "health-conscious",
    ipa: "/ˈhelθˌkɒn.ʃəs/",
    partOfSpeech: "adjective",
    vietnamese: "có ý thức quan tâm cao đến sức khỏe",
    example: "Modern city dwellers are becoming increasingly health-conscious.",
    collocation: "a health-conscious individual"
  },

  // --- Lesson 7 ---
  {
    id: "v-7-1",
    lesson: 7,
    term: "get on well with",
    ipa: "/ɡet ɒn wel wɪð/",
    partOfSpeech: "phrase",
    vietnamese: "hòa thuận, có mối quan hệ tốt với ai",
    example: "I get on well with all my colleagues in the engineering department.",
    collocation: "get on well with sb"
  },
  {
    id: "v-7-2",
    lesson: 7,
    term: "have a lot in common",
    ipa: "/hæv ə lɒt ɪn ˈkɒm.ən/",
    partOfSpeech: "phrase",
    vietnamese: "có rất nhiều điểm chung, cùng sở thích",
    example: "We became close friends quickly because we have a lot in common.",
    collocation: "have a lot in common with sb"
  },
  {
    id: "v-7-3",
    lesson: 7,
    term: "strike up a conversation",
    ipa: "/straɪk ʌp ə ˌkɒn.vəˈseɪ.ʃən/",
    partOfSpeech: "phrase",
    vietnamese: "bắt chuyện, mở đầu cuộc trò chuyện",
    example: "A friendly smile makes it effortless to strike up a conversation with strangers.",
    collocation: "strike up a conversation / friendship"
  },
  {
    id: "v-7-4",
    lesson: 7,
    term: "come out of one's shell",
    ipa: "/kʌm aʊt əv wʌnz ʃel/",
    partOfSpeech: "idiom",
    vietnamese: "bớt rụt rè, cởi mở hòa đồng hơn",
    example: "Joining the university debate club helped him come out of his shell.",
    collocation: "come out of one's shell"
  },
  {
    id: "v-7-5",
    lesson: 7,
    term: "fall out with",
    ipa: "/fɔːl aʊt wɪð/",
    partOfSpeech: "phrasal verb",
    vietnamese: "cãi nhau, xích mích với ai",
    example: "True friends rarely fall out with each other over petty misunderstandings.",
    collocation: "fall out with a friend"
  },
  {
    id: "v-7-6",
    lesson: 7,
    term: "nuclear family",
    ipa: "/ˈnjuː.klɪər ˈfæm.əl.i/",
    partOfSpeech: "noun",
    vietnamese: "gia đình hạt nhân (chỉ gồm cha mẹ và con cái)",
    example: "I grew up in a traditional nuclear family with my parents and younger sister.",
    collocation: "live in a nuclear family"
  },

  // --- Lesson 8 & 9 ---
  {
    id: "v-8-1",
    lesson: 8,
    term: "lend sb a sympathetic ear",
    ipa: "/lend ... ə ˌsɪm.pəˈθet.ɪk ɪər/",
    partOfSpeech: "idiom",
    vietnamese: "lắng nghe ai một cách đầy đồng cảm",
    example: "Whenever I face stressful moments, my mother always lends a sympathetic ear.",
    collocation: "lend a sympathetic ear to sb"
  },
  {
    id: "v-8-2",
    lesson: 8,
    term: "stable income",
    ipa: "/ˈsteɪ.bəl ˈɪn.kʌm/",
    partOfSpeech: "noun",
    vietnamese: "nguồn thu nhập ổn định",
    example: "A stable income gives individuals peace of mind and long-term financial security.",
    collocation: "earn a stable income"
  },
  {
    id: "v-8-3",
    lesson: 8,
    term: "time-saving",
    ipa: "/ˈtaɪmˌseɪ.vɪŋ/",
    partOfSpeech: "adjective",
    vietnamese: "tiết kiệm thời gian",
    example: "Online payment apps are remarkably time-saving for busy customers.",
    collocation: "a time-saving solution / device"
  },
  {
    id: "v-9-1",
    lesson: 9,
    term: "rely on",
    ipa: "/rɪˈlaɪ ɒn/",
    partOfSpeech: "phrasal verb",
    vietnamese: "trông cậy, tin tưởng vào",
    example: "He is a dependable colleague whom everyone can rely on during crises.",
    collocation: "rely on sb for support"
  },
  {
    id: "v-9-2",
    lesson: 9,
    term: "collaborate with",
    ipa: "/kəˈlæb.ə.reɪt wɪð/",
    partOfSpeech: "verb",
    vietnamese: "hợp tác, phối hợp cùng ai",
    example: "Our tech team collaborates with foreign partners to release modern products.",
    collocation: "collaborate with peers"
  },

  // --- Lesson 10 ---
  {
    id: "v-10-1",
    lesson: 10,
    term: "maintain a work-life balance",
    ipa: "/meɪnˈteɪn ə wɜːk laɪf ˈbæl.əns/",
    partOfSpeech: "phrase",
    vietnamese: "duy trì sự cân bằng giữa công việc và đời sống cá nhân",
    example: "Remote working allows employees to maintain a healthy work-life balance.",
    collocation: "maintain a good work-life balance"
  },
  {
    id: "v-10-2",
    lesson: 10,
    term: "pursue a career in",
    ipa: "/pəˈsjuː ə kəˈrɪər ɪn/",
    partOfSpeech: "phrase",
    vietnamese: "theo đuổi sự nghiệp trong ngành gì",
    example: "I decided to pursue a rewarding career in software engineering.",
    collocation: "pursue a career in IT"
  },
  {
    id: "v-10-3",
    lesson: 10,
    term: "work under pressure",
    ipa: "/wɜːk ˈʌn.dər ˈpreʃ.ər/",
    partOfSpeech: "phrase",
    vietnamese: "làm việc dưới áp lực cao",
    example: "Being able to work calmly under pressure is a crucial skill for developers.",
    collocation: "be good at working under pressure"
  },
  {
    id: "v-10-4",
    lesson: 10,
    term: "up to one's ears in work",
    ipa: "/ʌp tuː wʌnz ɪəz ɪn wɜːk/",
    partOfSpeech: "idiom",
    vietnamese: "bận ngập đầu ngập cổ với công việc",
    example: "Before product launch day, the entire team was up to our ears in work.",
    collocation: "be up to one's ears in work"
  },
  {
    id: "v-10-5",
    lesson: 10,
    term: "top-notch facilities",
    ipa: "/ˌtɒpˈnɒtʃ fəˈsɪl.ə.tiz/",
    partOfSpeech: "noun",
    vietnamese: "cơ sở vật chất hiện đại hàng đầu",
    example: "Our university boasts top-notch laboratory facilities and libraries.",
    collocation: "equipped with top-notch facilities"
  },

  // --- Lesson 11 ---
  {
    id: "v-11-1",
    lesson: 11,
    term: "hang out with friends",
    ipa: "/hæŋ aʊt wɪð frendz/",
    partOfSpeech: "phrase",
    vietnamese: "tụ tập, đi chơi vui vẻ với bạn bè",
    example: "On Saturday evenings, I usually hang out with friends at local coffee shops.",
    collocation: "hang out with close friends"
  },
  {
    id: "v-11-2",
    lesson: 11,
    term: "go camping",
    ipa: "/ɡəʊ ˈkæm.pɪŋ/",
    partOfSpeech: "phrase",
    vietnamese: "đi cắm trại dã ngoại ngoài trời",
    example: "We pitched our tents and went camping near the lake last weekend.",
    collocation: "go camping at a campsite"
  },
  {
    id: "v-11-3",
    lesson: 11,
    term: "barbecue",
    ipa: "/ˈbɑː.bɪ.kjuː/",
    partOfSpeech: "noun",
    vietnamese: "tiệc nướng ngoài trời (BBQ)",
    example: "Hosting a backyard barbecue brings family members closer together.",
    collocation: "have an outdoor barbecue"
  },
  {
    id: "v-11-4",
    lesson: 11,
    term: "social networks",
    ipa: "/ˈsəʊ.ʃəl ˈnet.wɜːks/",
    partOfSpeech: "noun",
    vietnamese: "mạng lưới xã hội / mạng xã hội",
    example: "Social networks allow us to maintain social connections across vast distances.",
    collocation: "build strong social networks"
  }
];

// Interactive Grammar Arena Questions for Mini-games
export const GRAMMAR_ARENA_QUESTIONS = [
  {
    id: "g-1",
    type: "tense",
    lesson: 3,
    tenseName: "Present Simple vs Present Continuous",
    prompt: "Right now, my colleagues and I _____ a new software feature for clients.",
    options: ["develop", "are developing", "developed", "have developed"],
    correctAnswer: "are developing",
    explanation: "Dấu hiệu 'Right now' chỉ hành động đang diễn ra tại thời điểm nói -> Dùng thì Hiện tại tiếp diễn (are developing)."
  },
  {
    id: "g-2",
    type: "tense",
    lesson: 3,
    tenseName: "Present Simple",
    prompt: "I usually _____ the gym three times a week to keep fit.",
    options: ["am hitting", "hit", "hit had", "was hitting"],
    correctAnswer: "hit",
    explanation: "Thói quen lặp đi lặp lại có dấu hiệu 'usually' -> Dùng Hiện tại đơn (hit)."
  },
  {
    id: "g-3",
    type: "tense",
    lesson: 4,
    tenseName: "Past Simple vs Present Perfect",
    prompt: "Four years ago, I _____ from university with a degree in software engineering.",
    options: ["have graduated", "graduated", "am graduating", "graduate"],
    correctAnswer: "graduated",
    explanation: "Mốc thời gian xác định trong quá khứ 'Four years ago' -> Dùng Quá khứ đơn (graduated)."
  },
  {
    id: "g-4",
    type: "tense",
    lesson: 4,
    tenseName: "Present Perfect",
    prompt: "I _____ English at this center for five months, and my pronunciation has improved.",
    options: ["studied", "am studying", "have studied", "will study"],
    correctAnswer: "have studied",
    explanation: "Hành động bắt đầu từ quá khứ kéo dài đến hiện tại với 'for five months' -> Dùng Hiện tại hoàn thành (have studied)."
  },
  {
    id: "g-5",
    type: "tense",
    lesson: 5,
    tenseName: "Future with Will vs Be Going To",
    prompt: "Look at those dark exhaust clouds! The traffic _____ worse in a few minutes.",
    options: ["will be", "is going to be", "was", "has been"],
    correctAnswer: "is going to be",
    explanation: "Dự đoán tương lai có bằng chứng rõ ràng ở hiện tại ('Look at those...') -> Dùng Be going to (is going to be)."
  },
  {
    id: "g-6",
    type: "conditional",
    lesson: 6,
    tenseName: "First Conditional",
    prompt: "If you come down with a bad cold, you _____ plenty of warm water and rest.",
    options: ["should drink", "drank", "had drunk", "are drinking"],
    correctAnswer: "should drink",
    explanation: "Câu điều kiện loại 1: Mệnh đề If thì hiện tại đơn, mệnh đề chính dùng will/should + V nguyên thể."
  },
  {
    id: "g-7",
    type: "conditional",
    lesson: 6,
    tenseName: "Second Conditional",
    prompt: "If I _____ more free time, I would take up rollerblading or jogging.",
    options: ["have", "had", "will have", "have had"],
    correctAnswer: "had",
    explanation: "Câu điều kiện loại 2 giả định điều không có thật ở hiện tại: If + S + V2/ed, S + would + V."
  },
  {
    id: "g-8",
    type: "passive",
    lesson: 7,
    tenseName: "Passive Voice",
    prompt: "Thousands of packages _____ to customers by delivery drivers every morning.",
    options: ["deliver", "are delivered", "delivered", "are delivering"],
    correctAnswer: "are delivered",
    explanation: "Chủ ngữ 'packages' là đối tượng bị tác động -> Câu bị động hiện tại đơn: are delivered."
  },
  {
    id: "g-9",
    type: "complex",
    lesson: 10,
    tenseName: "Complex Sentence (Lesson 10)",
    prompt: "_____ my job involves high pressure, I genuinely love collaborating with my team.",
    options: ["Although", "Because", "Therefore", "Despite"],
    correctAnswer: "Although",
    explanation: "'Although' là liên từ phụ thuộc đứng trước một mệnh đề (S + V) để chỉ sự tương phản, tạo thành câu phức (Complex sentence)."
  },
  {
    id: "g-10",
    type: "relative",
    lesson: 9,
    tenseName: "Relative Clauses",
    prompt: "My sister is a dependable person _____ I can always rely on.",
    options: ["whose", "whom", "where", "which"],
    correctAnswer: "whom",
    explanation: "Đại từ quan hệ thay thế cho tân ngữ chỉ người ('my sister ... rely on [her]') -> Dùng 'whom' (hoặc 'who/that')."
  }
];

// Collocation Pairs for the Matcher mini-game
export const COLLOCATION_PAIRS = [
  { id: "cp-1", verb: "hit", noun: "the gym", meaning: "đi tập thể hình" },
  { id: "cp-2", verb: "relieve", noun: "stress", meaning: "giải tỏa căng thẳng" },
  { id: "cp-3", verb: "meet", noun: "a deadline", meaning: "kịp hạn chót nộp bài" },
  { id: "cp-4", verb: "break", noun: "a bad habit", meaning: "từ bỏ thói quen xấu" },
  { id: "cp-5", verb: "maintain", noun: "a balanced diet", meaning: "duy trì chế độ ăn cân bằng" },
  { id: "cp-6", verb: "strike up", noun: "a conversation", meaning: "bắt chuyện với ai đó" },
  { id: "cp-7", verb: "pursue", noun: "a rewarding career", meaning: "theo đuổi sự nghiệp" },
  { id: "cp-8", verb: "pass with", noun: "flying colors", meaning: "đạt điểm số xuất sắc" },
  { id: "cp-9", verb: "make", noun: "a purchase", meaning: "thực hiện mua sắm" },
  { id: "cp-10", verb: "compare", noun: "online prices", meaning: "so sánh giá trực tuyến" }
];

