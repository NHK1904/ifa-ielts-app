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

export const IRREGULAR_VERBS_LIST = [
  { id: "irr-1", v1: "drive", v2: "drove", v3: "driven", ipa: "/draɪv - drəʊv - ˈdrɪvn/", meaning: "lái xe / khiến ai đó...", phrase: "drive sb crazy (làm ai phát điên)" },
  { id: "irr-2", v1: "fall", v2: "fell", v3: "fallen", ipa: "/fɔːl - fel - ˈfɔːlən/", meaning: "ngã / rơi vào trạng thái", phrase: "fall out with (cãi nhau), fall in love (yêu)" },
  { id: "irr-3", v1: "feed", v2: "fed", v3: "fed", ipa: "/fiːd - fed - fed/", meaning: "cho ăn / chán ngấy", phrase: "be/get fed up with (chán ngấy)" },
  { id: "irr-4", v1: "hang", v2: "hung", v3: "hung", ipa: "/hæŋ - hʌŋ - hʌŋ/", meaning: "treo / tụ tập đi chơi", phrase: "hang out with friends (đi chơi với bạn)" },
  { id: "irr-5", v1: "hit", v2: "hit", v3: "hit", ipa: "/hɪt - hɪt - hɪt/", meaning: "đánh / đi tập", phrase: "hit the gym (đi tập gym)" },
  { id: "irr-6", v1: "lend", v2: "lent", v3: "lent", ipa: "/lend - lent - lent/", meaning: "cho mượn / lắng nghe", phrase: "lend a sympathetic ear (lắng nghe cảm thông)" },
  { id: "irr-7", v1: "lose", v2: "lost", v3: "lost", ipa: "/luːz - lɒst - lɒst/", meaning: "mất / giảm", phrase: "lose weight (giảm cân)" },
  { id: "irr-8", v1: "pay", v2: "paid", v3: "paid", ipa: "/peɪ - peɪd - peɪd/", meaning: "trả tiền", phrase: "be well-paid (được trả lương cao)" },
  { id: "irr-9", v1: "run", v2: "ran", v3: "run", ipa: "/rʌn - ræn - rʌn/", meaning: "chạy / điều hành", phrase: "run my own business (tự kinh doanh)" },
  { id: "irr-10", v1: "spend", v2: "spent", v3: "spent", ipa: "/spend - spent - spent/", meaning: "chi tiêu / dành thời gian", phrase: "spend a fortune on (tiêu rất nhiều tiền vào)" },
  { id: "irr-11", v1: "stick", v2: "stuck", v3: "stuck", ipa: "/stɪk - stʌk - stʌk/", meaning: "mắc kẹt / dính", phrase: "get stuck in traffic (bị kẹt xe)" },
  { id: "irr-12", v1: "strike", v2: "struck", v3: "struck", ipa: "/straɪk - strʌk - strʌk/", meaning: "đánh / bắt chuyện", phrase: "strike up a conversation (bắt chuyện)" },
  { id: "irr-13", v1: "wind", v2: "wound", v3: "wound", ipa: "/waɪnd - waʊnd - waʊnd/", meaning: "cuộn / xả hơi", phrase: "wind down / unwind (thư giãn, xả hơi)" },
  { id: "irr-14", v1: "break", v2: "broke", v3: "broken", ipa: "/breɪk - brəʊk - ˈbrəʊkən/", meaning: "phá vỡ / từ bỏ / chia tay", phrase: "break a habit (bỏ thói quen), break up with (chia tay)" },
  { id: "irr-15", v1: "build", v2: "built", v3: "built", ipa: "/bɪld - bɪlt - bɪlt/", meaning: "xây dựng", phrase: "build endurance (xây dựng sức bền)" },
  { id: "irr-16", v1: "come", v2: "came", v3: "come", ipa: "/kʌm - keɪm - kʌm/", meaning: "đến / mắc phải", phrase: "come down with (mắc bệnh cảm/cúm)" },
  { id: "irr-17", v1: "do", v2: "did", v3: "done", ipa: "/duː - dɪd - dʌn/", meaning: "làm / học bằng", phrase: "do a degree (học lấy bằng), do overtime (làm thêm giờ)" },
  { id: "irr-18", v1: "get", v2: "got", v3: "got/gotten", ipa: "/ɡet - ɡɒt - ɡɒt/", meaning: "nhận / trở nên", phrase: "get on well with, get a promotion, get into the habit of" },
  { id: "irr-19", v1: "go", v2: "went", v3: "gone", ipa: "/ɡəʊ - went - ɡɒn/", meaning: "đi", phrase: "go camping (đi cắm trại)" },
  { id: "irr-20", v1: "have", v2: "had", v3: "had", ipa: "/hæv - hæd - hæd/", meaning: "có", phrase: "have a talent for, have a lot in common" },
  { id: "irr-21", v1: "keep", v2: "kept", v3: "kept", ipa: "/kiːp - kept - kept/", meaning: "giữ", phrase: "keep fit (giữ dáng)" },
  { id: "irr-22", v1: "make", v2: "made", v3: "made", ipa: "/meɪk - meɪd - meɪd/", meaning: "làm / thực hiện", phrase: "make a purchase (mua hàng), make up (làm hòa)" },
  { id: "irr-23", v1: "meet", v2: "met", v3: "met", ipa: "/miːt - met - met/", meaning: "gặp / đáp ứng", phrase: "meet deadlines (kịp hạn nộp), make ends meet (kiếm đủ sống)" },
  { id: "irr-24", v1: "read", v2: "read", v3: "read", ipa: "/riːd - red - red/", meaning: "đọc (V2/V3 đọc là /red/)", phrase: "read customer reviews (đọc đánh giá khách hàng)" },
  { id: "irr-25", v1: "take", v2: "took", v3: "taken", ipa: "/teɪk - tʊk - ˈteɪkən/", meaning: "lấy / bắt đầu", phrase: "take shortcuts (đi đường tắt), take up a sport (bắt đầu môn thể thao)" }
];

export const VOCABULARY_DATABASE = [
  // --- Lesson 1 & 2: Shopping ---
  {
    id: "v-1-1", lesson: 1, term: "make a purchase", ipa: "/meɪk ə ˈpɜːtʃəs/",
    partOfSpeech: "phrase", verbForms: "make – made – made",
    vietnamese: "thực hiện mua hàng",
    example: "I usually make a purchase online after reading customer reviews.",
    collocation: "make a purchase"
  },
  {
    id: "v-1-2", lesson: 1, term: "get a sense of satisfaction", ipa: "/ɡet ə sens əv ˌsætɪsˈfækʃn/",
    partOfSpeech: "phrase", verbForms: "get – got – got/gotten",
    vietnamese: "có cảm giác hài lòng",
    example: "Completing tasks on time brings me a great sense of satisfaction.",
    collocation: "get a sense of satisfaction"
  },
  {
    id: "v-1-3", lesson: 1, term: "spend a fortune on", ipa: "/spend ə ˈfɔːtʃuːn ɒn/",
    partOfSpeech: "phrase", verbForms: "spend – spent – spent",
    vietnamese: "tiêu tốn một gia tài / rất nhiều tiền vào",
    example: "He spent a fortune on high-end electronic gadgets.",
    collocation: "spend a fortune on sth"
  },
  {
    id: "v-1-4", lesson: 1, term: "be fond of", ipa: "/biː ˈfɒnd əv/",
    partOfSpeech: "phrase",
    vietnamese: "thích, say mê",
    example: "I am fond of listening to jazz music in the evening.",
    collocation: "be fond of doing sth"
  },
  {
    id: "v-1-5", lesson: 1, term: "bargain", ipa: "/ˈbɑːɡɪn/",
    partOfSpeech: "verb / noun", verbForms: "bargain – bargained – bargained",
    vietnamese: "mặc cả / món hời",
    example: "Bargaining is common when shopping in traditional open-air markets.",
    collocation: "great bargains"
  },
  {
    id: "v-1-6", lesson: 1, term: "convenience", ipa: "/kənˈviːniəns/",
    partOfSpeech: "noun",
    vietnamese: "sự tiện lợi",
    example: "Online shopping sites offer unmatched convenience for busy professionals.",
    collocation: "for convenience"
  },
  {
    id: "v-2-1", lesson: 2, term: "relieve stress", ipa: "/rɪˈliːv stres/",
    partOfSpeech: "phrase", verbForms: "relieve – relieved – relieved",
    vietnamese: "giảm căng thẳng",
    example: "Playing sports and shopping help me relieve stress effectively.",
    collocation: "relieve stress"
  },
  {
    id: "v-2-2", lesson: 2, term: "unwind", ipa: "/ˌʌnˈwaɪnd/",
    partOfSpeech: "verb", verbForms: "unwind – unwound – unwound",
    vietnamese: "thư giãn",
    example: "I like to unwind with a good movie after an eight-hour working day.",
    collocation: "unwind after work"
  },
  {
    id: "v-2-3", lesson: 2, term: "a keen shopper", ipa: "/ə kiːn ˈʃɒpə/",
    partOfSpeech: "phrase",
    vietnamese: "tín đồ mua sắm, người thích mua sắm",
    example: "I’m a keen shopper and often hunt for great bargains during sales.",
    collocation: "be a keen shopper"
  },
  {
    id: "v-2-4", lesson: 2, term: "compare prices", ipa: "/kəmˈpeə praɪsɪz/",
    partOfSpeech: "phrase", verbForms: "compare – compared – compared",
    vietnamese: "so sánh giá cả",
    example: "I always compare prices on multiple sites before placing an order.",
    collocation: "compare prices"
  },
  {
    id: "v-2-5", lesson: 2, term: "window-shop", ipa: "/ˈwɪndəʊ ʃɒp/",
    partOfSpeech: "verb", verbForms: "window-shop – window-shopped – window-shopped",
    vietnamese: "đi xem hàng qua cửa kính (không mua)",
    example: "On rainy Sundays, we simply window-shop at the department store.",
    collocation: "go window-shopping"
  },
  {
    id: "v-2-6", lesson: 2, term: "read customer reviews", ipa: "/riːd ˈkʌstəmə rɪˈvjuːz/",
    partOfSpeech: "phrase", verbForms: "read – read /red/ – read /red/",
    vietnamese: "đọc đánh giá của khách hàng",
    example: "I always read customer reviews before buying electronics online.",
    collocation: "read customer reviews"
  },
  {
    id: "v-2-7", lesson: 2, term: "be/get fed up with", ipa: "/fed ʌp wɪð/",
    partOfSpeech: "phrase", verbForms: "feed – fed – fed",
    vietnamese: "chán ngấy, bực bội với",
    example: "I get fed up with waiting in long queues at the checkout.",
    collocation: "be fed up with"
  },
  {
    id: "v-2-8", lesson: 2, term: "drive sb crazy", ipa: "/draɪv ˈsʌmbədi ˈkreɪzi/",
    partOfSpeech: "phrase", verbForms: "drive – drove – driven",
    vietnamese: "khiến ai đó phát điên",
    example: "Being stuck in bumper-to-bumper traffic jams drives me crazy.",
    collocation: "drive sb crazy"
  },
  {
    id: "v-2-9", lesson: 2, term: "shipping fee", ipa: "/ˈʃɪpɪŋ fiː/",
    partOfSpeech: "noun",
    vietnamese: "phí vận chuyển",
    example: "Many online stores waive the shipping fee on big orders.",
    collocation: "free shipping fee"
  },
  {
    id: "v-2-10", lesson: 2, term: "reasonable", ipa: "/ˈriːznəbl/",
    partOfSpeech: "adjective",
    vietnamese: "giá cả phải chăng, hợp lý",
    example: "The prices at this shop are very reasonable for students.",
    collocation: "reasonable price"
  },
  {
    id: "v-2-11", lesson: 2, term: "shopaholic", ipa: "/ˌʃɒpəˈhɒlɪk/",
    partOfSpeech: "noun", isExtended: true,
    vietnamese: "người nghiện mua sắm",
    example: "My sister is a total shopaholic; she buys new clothes every week.",
    collocation: "be a shopaholic"
  },
  {
    id: "v-2-12", lesson: 2, term: "on a tight budget", ipa: "/ɒn ə taɪt ˈbʌdʒɪt/",
    partOfSpeech: "phrase", isExtended: true,
    vietnamese: "thắt chặt chi tiêu, ngân sách hạn hẹp",
    example: "When I am on a tight budget, I avoid impulse purchases.",
    collocation: "be on a tight budget"
  },
  {
    id: "v-2-13", lesson: 2, term: "splash out on", ipa: "/splæʃ aʊt ɒn/",
    partOfSpeech: "phrasal verb", isExtended: true, verbForms: "splash – splashed – splashed",
    vietnamese: "vung tiền mua thứ gì đắt đỏ",
    example: "After getting my bonus, I decided to splash out on a new laptop.",
    collocation: "splash out on sth"
  },

  // --- Lesson 3: Sports ---
  {
    id: "v-3-1", lesson: 3, term: "create a lively atmosphere", ipa: "/kriˈeɪt ə ˈlaɪvli ˈætməsfɪə/",
    partOfSpeech: "phrase", verbForms: "create – created – created",
    vietnamese: "tạo bầu không khí sôi động",
    example: "Cheering supporters created a lively atmosphere at the stadium.",
    collocation: "create a lively atmosphere"
  },
  {
    id: "v-3-2", lesson: 3, term: "hit the gym", ipa: "/hɪt ðə dʒɪm/",
    partOfSpeech: "phrase", verbForms: "hit – hit – hit",
    vietnamese: "đi tập gym",
    example: "I hit the gym three times a week to stay fit and build endurance.",
    collocation: "hit the gym regularly"
  },
  {
    id: "v-3-3", lesson: 3, term: "gain weight >< lose weight", ipa: "/ɡeɪn weɪt/ >< /luːz weɪt/",
    partOfSpeech: "phrase", verbForms: "gain – gained – gained | lose – lost – lost",
    vietnamese: "tăng cân >< giảm cân",
    example: "Eating too much sugar makes me gain weight, while jogging helps me lose weight.",
    collocation: "lose weight"
  },
  {
    id: "v-3-4", lesson: 3, term: "wind down", ipa: "/waɪnd daʊn/",
    partOfSpeech: "phrasal verb", verbForms: "wind – wound – wound",
    vietnamese: "thư giãn, xả stress",
    example: "After a hectic day at work, I like to wind down with gentle yoga.",
    collocation: "wind down after work"
  },
  {
    id: "v-3-5", lesson: 3, term: "keep fit", ipa: "/kiːp fɪt/",
    partOfSpeech: "phrase", verbForms: "keep – kept – kept",
    vietnamese: "giữ dáng, giữ sức khỏe",
    example: "Regular swimming is an excellent way to keep fit.",
    collocation: "keep fit"
  },
  {
    id: "v-3-6", lesson: 3, term: "improve my general health", ipa: "/ɪmˈpruːv maɪ ˈdʒenrəl helθ/",
    partOfSpeech: "phrase", verbForms: "improve – improved – improved",
    vietnamese: "cải thiện sức khỏe tổng thể",
    example: "Playing football every weekend improves my general health.",
    collocation: "improve general health"
  },
  {
    id: "v-3-7", lesson: 3, term: "share an interest in", ipa: "/ʃeər ən ˈɪntrəst ɪn/",
    partOfSpeech: "phrase", verbForms: "share – shared – shared",
    vietnamese: "có cùng sở thích về",
    example: "My father and I share an interest in watching football.",
    collocation: "share an interest in sth"
  },
  {
    id: "v-3-8", lesson: 3, term: "at my own pace", ipa: "/æt maɪ əʊn peɪs/",
    partOfSpeech: "phrase",
    vietnamese: "theo tốc độ của riêng mình",
    example: "I enjoy jogging alone because I can exercise at my own pace.",
    collocation: "at one's own pace"
  },
  {
    id: "v-3-9", lesson: 3, term: "team spirit", ipa: "/tiːm ˈspɪrɪt/",
    partOfSpeech: "noun",
    vietnamese: "tinh thần đồng đội",
    example: "Team sports like football promote strong team spirit.",
    collocation: "promote team spirit"
  },
  {
    id: "v-3-10", lesson: 3, term: "take up a sport", ipa: "/teɪk ʌp ə spɔːt/",
    partOfSpeech: "phrase", isExtended: true, verbForms: "take – took – taken",
    vietnamese: "bắt đầu chơi một môn thể thao",
    example: "I want to take up badminton to stay active with my family.",
    collocation: "take up a sport"
  },
  {
    id: "v-3-11", lesson: 3, term: "work out", ipa: "/wɜːk aʊt/",
    partOfSpeech: "phrasal verb", isExtended: true, verbForms: "work – worked – worked",
    vietnamese: "tập luyện thể hình",
    example: "I work out for 45 minutes every evening.",
    collocation: "work out regularly"
  },

  // --- Lesson 4: Studying ---
  {
    id: "v-4-1", lesson: 4, term: "do a degree", ipa: "/duː ə dɪˈɡriː/",
    partOfSpeech: "phrase", verbForms: "do – did – done",
    vietnamese: "học lấy bằng đại học",
    example: "I did a degree in Software Engineering at university.",
    collocation: "do a degree in"
  },
  {
    id: "v-4-2", lesson: 4, term: "have a talent for", ipa: "/hæv ə ˈtælənt fɔː/",
    partOfSpeech: "phrase", verbForms: "have – had – had",
    vietnamese: "có năng khiếu về",
    example: "She has a natural talent for learning foreign languages.",
    collocation: "have a talent for"
  },
  {
    id: "v-4-3", lesson: 4, term: "play truant", ipa: "/pleɪ ˈtruːənt/",
    partOfSpeech: "phrase", verbForms: "play – played – played",
    vietnamese: "trốn học",
    example: "Good students never play truant before important exams.",
    collocation: "play truant / skip class"
  },
  {
    id: "v-4-4", lesson: 4, term: "pass with flying colors", ipa: "/pɑːs wɪð ˈflaɪɪŋ ˈkʌləz/",
    partOfSpeech: "idiom", verbForms: "pass – passed – passed",
    vietnamese: "thi đỗ với điểm số rất cao",
    example: "With hard work, he passed the IELTS exam with flying colors.",
    collocation: "pass with flying colors"
  },
  {
    id: "v-4-5", lesson: 4, term: "meet deadlines", ipa: "/miːt ˈdedlaɪnz/",
    partOfSpeech: "phrase", verbForms: "meet – met – met",
    vietnamese: "hoàn thành đúng hạn >< trễ hạn (miss)",
    example: "I always organize my schedule carefully to meet deadlines.",
    collocation: "meet / miss deadlines"
  },
  {
    id: "v-4-6", lesson: 4, term: "a quick learner", ipa: "/ə kwɪk ˈlɜːnə/",
    partOfSpeech: "noun",
    vietnamese: "người tiếp thu nhanh",
    example: "He is a quick learner who picked up coding in just a few months.",
    collocation: "be a quick learner"
  },
  {
    id: "v-4-7", lesson: 4, term: "burn the midnight oil", ipa: "/bɜːn ðə ˈmɪdnaɪt ɔɪl/",
    partOfSpeech: "idiom", isExtended: true, verbForms: "burn – burned/burnt – burned/burnt",
    vietnamese: "thức khuya học bài / làm việc",
    example: "We had to burn the midnight oil before the final project deadline.",
    collocation: "burn the midnight oil"
  },
  {
    id: "v-4-8", lesson: 4, term: "cram for an exam", ipa: "/kræm fər ən ɪɡˈzæm/",
    partOfSpeech: "phrase", isExtended: true, verbForms: "cram – crammed – crammed",
    vietnamese: "học nhồi nhét trước kỳ thi",
    example: "Instead of cramming for an exam, it is better to revise daily.",
    collocation: "cram for an exam"
  },
  {
    id: "v-4-9", lesson: 4, term: "broaden my horizons", ipa: "/ˈbrɔːdn maɪ həˈraɪznz/",
    partOfSpeech: "phrase", isExtended: true, verbForms: "broaden – broadened – broadened",
    vietnamese: "mở mang tầm mắt",
    example: "Learning English helps me travel abroad and broaden my horizons.",
    collocation: "broaden one's horizons"
  },

  // --- Lesson 5: Transport ---
  {
    id: "v-5-1", lesson: 5, term: "commute", ipa: "/kəˈmjuːt/",
    partOfSpeech: "verb", verbForms: "commute – commuted – commuted",
    vietnamese: "đi lại hàng ngày (giữa nhà và chỗ làm/trường)",
    example: "I commute to work by motorbike every morning.",
    collocation: "commute to work"
  },
  {
    id: "v-5-2", lesson: 5, term: "take shortcuts", ipa: "/teɪk ˈʃɔːtkʌts/",
    partOfSpeech: "phrase", verbForms: "take – took – taken",
    vietnamese: "đi đường tắt",
    example: "Riding a motorbike lets me take shortcuts when main roads are busy.",
    collocation: "take shortcuts"
  },
  {
    id: "v-5-3", lesson: 5, term: "get stuck in traffic", ipa: "/ɡet stʌk ɪn ˈtræfɪk/",
    partOfSpeech: "phrase", verbForms: "get – got – got | stick – stuck – stuck",
    vietnamese: "bị kẹt xe",
    example: "I hate getting stuck in a traffic jam during rush hour.",
    collocation: "get stuck in a traffic jam"
  },
  {
    id: "v-5-4", lesson: 5, term: "means of transport", ipa: "/miːnz əv ˈtrænspɔːt/",
    partOfSpeech: "noun",
    vietnamese: "phương tiện giao thông (public / private)",
    example: "Electric vehicles will become the most popular means of transport.",
    collocation: "public / private transport"
  },
  {
    id: "v-5-5", lesson: 5, term: "rush hour / peak hour", ipa: "/rʌʃ aʊə/ /piːk aʊə/",
    partOfSpeech: "noun",
    vietnamese: "giờ cao điểm",
    example: "Traffic congestion is terrible during morning rush hour.",
    collocation: "during rush hour"
  },
  {
    id: "v-5-6", lesson: 5, term: "traffic congestion", ipa: "/ˈtræfɪk kənˈdʒestʃən/",
    partOfSpeech: "noun",
    vietnamese: "ùn tắc giao thông",
    example: "Public buses help reduce urban traffic congestion.",
    collocation: "traffic jam / congestion"
  },
  {
    id: "v-5-7", lesson: 5, term: "exhaust fumes", ipa: "/ɪɡˈzɔːst fjuːmz/",
    partOfSpeech: "noun",
    vietnamese: "khí thải xe cộ",
    example: "Exhaust fumes from motorbikes cause severe air pollution.",
    collocation: "toxic exhaust fumes"
  },
  {
    id: "v-5-8", lesson: 5, term: "bumper to bumper", ipa: "/ˈbʌmpə tuː ˈbʌmpə/",
    partOfSpeech: "idiom", isExtended: true,
    vietnamese: "xe cộ nối đuôi nhau nhích từng chút một",
    example: "Cars are bumper to bumper on the road at 8 AM.",
    collocation: "bumper-to-bumper traffic"
  },
  {
    id: "v-5-9", lesson: 5, term: "beat the traffic", ipa: "/biːt ðə ˈtræfɪk/",
    partOfSpeech: "phrase", isExtended: true, verbForms: "beat – beat – beaten",
    vietnamese: "đi sớm để tránh kẹt xe",
    example: "I leave home at 7 AM to beat the morning traffic.",
    collocation: "beat the traffic"
  },
  {
    id: "v-5-10", lesson: 5, term: "pedestrian", ipa: "/pəˈdestriən/",
    partOfSpeech: "noun", isExtended: true,
    vietnamese: "người đi bộ",
    example: "The city built wider sidewalks for pedestrians.",
    collocation: "pedestrian crossing"
  },

  // --- Lesson 6: Healthy Lifestyles ---
  {
    id: "v-6-1", lesson: 6, term: "have regular check-ups", ipa: "/hæv ˈreɡjələ ˈtʃekʌps/",
    partOfSpeech: "phrase", verbForms: "have – had – had",
    vietnamese: "khám sức khỏe định kỳ",
    example: "You should have regular check-ups twice a year.",
    collocation: "have regular check-ups"
  },
  {
    id: "v-6-2", lesson: 6, term: "maintain a balanced diet", ipa: "/meɪnˈteɪn ə ˈbælənst ˈdaɪət/",
    partOfSpeech: "phrase", verbForms: "maintain – maintained – maintained",
    vietnamese: "duy trì chế độ ăn cân bằng",
    example: "Maintaining a balanced diet with vegetables keeps me healthy.",
    collocation: "maintain a balanced diet"
  },
  {
    id: "v-6-3", lesson: 6, term: "break a habit", ipa: "/breɪk ə ˈhæbɪt/",
    partOfSpeech: "phrase", verbForms: "break – broke – broken",
    vietnamese: "từ bỏ một thói quen xấu",
    example: "The bad habit I want to break is staying up late.",
    collocation: "break a bad habit"
  },
  {
    id: "v-6-4", lesson: 6, term: "get into the habit of", ipa: "/ɡet ˈɪntuː ðə ˈhæbɪt əv/",
    partOfSpeech: "phrase", verbForms: "get – got – got",
    vietnamese: "tạo thói quen làm gì",
    example: "I got into the habit of drinking water right after waking up.",
    collocation: "get into the habit of"
  },
  {
    id: "v-6-5", lesson: 6, term: "build endurance", ipa: "/bɪld ɪnˈdjʊərəns/",
    partOfSpeech: "phrase", verbForms: "build – built – built",
    vietnamese: "xây dựng sức bền",
    example: "Long-distance jogging helps build endurance.",
    collocation: "build endurance"
  },
  {
    id: "v-6-6", lesson: 6, term: "recover from / get over", ipa: "/rɪˈkʌvə frɒm/ /ɡet ˈəʊvə/",
    partOfSpeech: "phrasal verb", verbForms: "recover – recovered – recovered",
    vietnamese: "hồi phục sau bệnh",
    example: "Drinking warm water and resting help me recover from a cold fast.",
    collocation: "recover from an illness"
  },
  {
    id: "v-6-7", lesson: 6, term: "come down with", ipa: "/kʌm daʊn wɪð/",
    partOfSpeech: "phrasal verb", verbForms: "come – came – come",
    vietnamese: "mắc bệnh (cảm, cúm...)",
    example: "If I come down with a cold, I take medicine and rest.",
    collocation: "come down with a cold"
  },
  {
    id: "v-6-8", lesson: 6, term: "promote overall health", ipa: "/prəˈməʊt ˌəʊvərˈɔːl helθ/",
    partOfSpeech: "phrase", verbForms: "promote – promoted – promoted",
    vietnamese: "tăng cường sức khỏe toàn diện",
    example: "Regular exercise promotes both physical and mental overall health.",
    collocation: "promote overall health"
  },
  {
    id: "v-6-9", lesson: 6, term: "cut down on", ipa: "/kʌt daʊn ɒn/",
    partOfSpeech: "phrasal verb", isExtended: true, verbForms: "cut – cut – cut",
    vietnamese: "cắt giảm (đồ ngọt, dầu mỡ)",
    example: "I am trying to cut down on sugar to avoid gaining weight.",
    collocation: "cut down on sugar"
  },
  {
    id: "v-6-10", lesson: 6, term: "sedentary lifestyle", ipa: "/ˈsedntri ˈlaɪfstaɪl/",
    partOfSpeech: "noun", isExtended: true,
    vietnamese: "lối sống ít vận động",
    example: "Software engineers should avoid a sedentary lifestyle.",
    collocation: "sedentary lifestyle"
  },

  // --- Lesson 7: Friends and Relations ---
  {
    id: "v-7-1", lesson: 7, term: "get on well with", ipa: "/ɡet ɒn wel wɪð/",
    partOfSpeech: "phrase", verbForms: "get – got – got",
    vietnamese: "hòa thuận, có mối quan hệ tốt với ai",
    example: "I get on well with my sister and my colleagues.",
    collocation: "get on well with sb"
  },
  {
    id: "v-7-2", lesson: 7, term: "have a lot in common", ipa: "/hæv ə lɒt ɪn ˈkɒmən/",
    partOfSpeech: "phrase", verbForms: "have – had – had",
    vietnamese: "có nhiều điểm chung",
    example: "My close friends and I have a lot in common, like playing football.",
    collocation: "have a lot in common"
  },
  {
    id: "v-7-3", lesson: 7, term: "fall out with", ipa: "/fɔːl aʊt wɪð/",
    partOfSpeech: "phrasal verb", verbForms: "fall – fell – fallen",
    vietnamese: "cãi nhau, bất hòa với ai",
    example: "Good friends rarely fall out with each other over small things.",
    collocation: "fall out with sb"
  },
  {
    id: "v-7-4", lesson: 7, term: "make up", ipa: "/meɪk ʌp/",
    partOfSpeech: "phrasal verb", verbForms: "make – made – made",
    vietnamese: "làm hòa",
    example: "Even when we argue, we always make up quickly.",
    collocation: "make up after an argument"
  },
  {
    id: "v-7-5", lesson: 7, term: "admire sb for", ipa: "/ədˈmaɪə/",
    partOfSpeech: "verb", verbForms: "admire – admired – admired",
    vietnamese: "ngưỡng mộ ai vì điều gì",
    example: "I admire my father for his patience and hard work.",
    collocation: "admire sb for sth"
  },
  {
    id: "v-7-6", lesson: 7, term: "break up with", ipa: "/breɪk ʌp wɪð/",
    partOfSpeech: "phrasal verb", verbForms: "break – broke – broken",
    vietnamese: "chia tay với ai",
    example: "They decided to break up because they had different plans.",
    collocation: "break up with sb"
  },
  {
    id: "v-7-7", lesson: 7, term: "strike up a conversation", ipa: "/straɪk ʌp ə ˌkɒnvəˈseɪʃn/",
    partOfSpeech: "phrase", verbForms: "strike – struck – struck",
    vietnamese: "bắt chuyện / bắt đầu tình bạn",
    example: "It is easy to strike up a conversation if you smile warmly.",
    collocation: "strike up a friendship"
  },
  {
    id: "v-7-8", lesson: 7, term: "casual acquaintance", ipa: "/ˈkæʒuəl əˈkweɪntəns/",
    partOfSpeech: "noun",
    vietnamese: "người quen xã giao",
    example: "I prefer a few close friends rather than hundreds of casual acquaintances.",
    collocation: "casual acquaintance"
  },
  {
    id: "v-7-9", lesson: 7, term: "through thick and thin", ipa: "/θruː θɪk ənd θɪn/",
    partOfSpeech: "idiom", isExtended: true,
    vietnamese: "cùng nhau vượt qua mọi thăng trầm",
    example: "My family always supports me through thick and thin.",
    collocation: "through thick and thin"
  },
  {
    id: "v-7-10", lesson: 7, term: "see eye to eye", ipa: "/siː aɪ tuː aɪ/",
    partOfSpeech: "idiom", isExtended: true, verbForms: "see – saw – seen",
    vietnamese: "đồng quan điểm",
    example: "We don't always see eye to eye, but we respect each other.",
    collocation: "see eye to eye with sb"
  },

  // --- Lesson 8: Working and Earnings ---
  {
    id: "v-8-1", lesson: 8, term: "run my own business", ipa: "/rʌn maɪ əʊn ˈbɪznəs/",
    partOfSpeech: "phrase", verbForms: "run – ran – run",
    vietnamese: "tự làm chủ / tự vận hành kinh doanh",
    example: "In the future, I want to be my own boss and run my own business.",
    collocation: "be my own boss"
  },
  {
    id: "v-8-2", lesson: 8, term: "have a heavy workload", ipa: "/hæv ə ˈhevi ˈwɜːkləʊd/",
    partOfSpeech: "phrase", verbForms: "have – had – had",
    vietnamese: "khối lượng công việc nặng nề",
    example: "Before a big release, software engineers have a heavy workload.",
    collocation: "heavy workload"
  },
  {
    id: "v-8-3", lesson: 8, term: "work under pressure", ipa: "/wɜːk ˈʌndə ˈpreʃə/",
    partOfSpeech: "phrase", verbForms: "work – worked – worked",
    vietnamese: "làm việc dưới áp lực cao",
    example: "I am used to working under pressure when a deadline is coming.",
    collocation: "be under pressure"
  },
  {
    id: "v-8-4", lesson: 8, term: "earn a good living", ipa: "/ɜːn ə ɡʊd ˈlɪvɪŋ/",
    partOfSpeech: "phrase", verbForms: "earn – earned – earned",
    vietnamese: "kiếm được thu nhập tốt",
    example: "Working in IT helps me earn a good living.",
    collocation: "earn a good living"
  },
  {
    id: "v-8-5", lesson: 8, term: "be well-paid", ipa: "/biː wel peɪd/",
    partOfSpeech: "phrase", verbForms: "pay – paid – paid",
    vietnamese: "được trả lương cao",
    example: "I like my current job because it is well-paid and stable.",
    collocation: "a well-paid job"
  },
  {
    id: "v-8-6", lesson: 8, term: "maintain a work-life balance", ipa: "/meɪnˈteɪn ə wɜːk laɪf ˈbæləns/",
    partOfSpeech: "phrase", verbForms: "maintain – maintained – maintained",
    vietnamese: "cân bằng công việc và cuộc sống",
    example: "Working here allows me to maintain a healthy work-life balance.",
    collocation: "work-life balance"
  },
  {
    id: "v-8-7", lesson: 8, term: "get a promotion", ipa: "/ɡet ə prəˈməʊʃn/",
    partOfSpeech: "phrase", verbForms: "get – got – got",
    vietnamese: "được thăng chức",
    example: "Learning English opens up chances to get a promotion.",
    collocation: "get a promotion"
  },
  {
    id: "v-8-8", lesson: 8, term: "pursue a career in", ipa: "/pəˈsjuː ə kəˈrɪər ɪn/",
    partOfSpeech: "phrase", verbForms: "pursue – pursued – pursued",
    vietnamese: "theo đuổi sự nghiệp trong ngành",
    example: "I decided to pursue a career in software engineering.",
    collocation: "pursue a career"
  },
  {
    id: "v-8-9", lesson: 8, term: "a nine-to-five job", ipa: "/ə naɪn tuː faɪv dʒɒb/",
    partOfSpeech: "noun",
    vietnamese: "công việc hành chính (9h sáng - 5h chiều)",
    example: "I work eight hours a day in a standard nine-to-five job.",
    collocation: "a nine-to-five job"
  },
  {
    id: "v-8-10", lesson: 8, term: "make ends meet", ipa: "/meɪk endz miːt/",
    partOfSpeech: "idiom", isExtended: true, verbForms: "make – made – made",
    vietnamese: "kiếm đủ sống, trang trải chi phí",
    example: "With rising living costs, many people work overtime to make ends meet.",
    collocation: "make ends meet"
  },
  {
    id: "v-8-11", lesson: 8, term: "be up to my ears in work", ipa: "/ʌp tuː maɪ ɪəz ɪn wɜːk/",
    partOfSpeech: "idiom", isExtended: true,
    vietnamese: "bận ngập đầu ngập cổ",
    example: "When a big project starts, I am up to my ears in work.",
    collocation: "up to one's ears in work"
  },

  // --- Lesson 9, 10 & 11: Friendship & Leisure Time ---
  {
    id: "v-9-1", lesson: 9, term: "lend a sympathetic ear", ipa: "/lend ə ˌsɪmpəˈθetɪk ɪə/",
    partOfSpeech: "idiom", verbForms: "lend – lent – lent",
    vietnamese: "lắng nghe một cách cảm thông",
    example: "Close friends are always ready to lend a sympathetic ear.",
    collocation: "lend a sympathetic ear"
  },
  {
    id: "v-9-2", lesson: 9, term: "rely on", ipa: "/rɪˈlaɪ ɒn/",
    partOfSpeech: "phrasal verb", verbForms: "rely – relied – relied",
    vietnamese: "tin cậy, dựa vào",
    example: "He is a dependable friend whom I can always rely on.",
    collocation: "rely on sb"
  },
  {
    id: "v-11-1", lesson: 11, term: "hang out with friends", ipa: "/hæŋ aʊt wɪð frendz/",
    partOfSpeech: "phrase", verbForms: "hang – hung – hung",
    vietnamese: "đi chơi, tụ tập với bạn bè",
    example: "On weekends, I often hang out with friends at coffee shops.",
    collocation: "hang out with friends"
  },
  {
    id: "v-11-2", lesson: 11, term: "go camping", ipa: "/ɡəʊ ˈkæmpɪŋ/",
    partOfSpeech: "phrase", verbForms: "go – went – gone",
    vietnamese: "đi cắm trại",
    example: "We stayed in tents on a campsite when we went camping.",
    collocation: "stay in tents on a campsite"
  },
  {
    id: "v-11-3", lesson: 11, term: "organize quizzes", ipa: "/ˈɔːɡənaɪz ˈkwɪzɪz/",
    partOfSpeech: "phrase", verbForms: "organize – organized – organized",
    vietnamese: "tổ chức trò chơi đố vui",
    example: "Our club often organizes quizzes and picnics on Sundays.",
    collocation: "have picnics and barbecues"
  },
  {
    id: "v-11-4", lesson: 11, term: "influence each other", ipa: "/ˈɪnfluəns iːtʃ ˈʌðə/",
    partOfSpeech: "phrase", verbForms: "influence – influenced – influenced",
    vietnamese: "ảnh hưởng lẫn nhau",
    example: "Friends within social networks often influence each other's habits.",
    collocation: "social connections / networks"
  },
  {
    id: "v-11-5", lesson: 11, term: "recharge my batteries", ipa: "/ˌriːˈtʃɑːdʒ maɪ ˈbætəriz/",
    partOfSpeech: "idiom", isExtended: true,
    vietnamese: "nạp lại năng lượng sau giờ làm",
    example: "Listening to jazz in a quiet room helps me recharge my batteries.",
    collocation: "recharge one's batteries"
  },
  {
    id: "v-11-6", lesson: 11, term: "quality time", ipa: "/ˈkwɒləti taɪm/",
    partOfSpeech: "noun", isExtended: true,
    vietnamese: "khoảng thời gian chất lượng bên người thân",
    example: "Having dinner together is quality time for my family.",
    collocation: "spend quality time"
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

// Collocation Pairs across all 11 Lessons for the Matcher mini-game (44 pairs)
export const COLLOCATION_PAIRS = [
  // Lesson 1 & 2: Shopping
  { id: "cp-1", lesson: 1, topic: "Shopping", verb: "make", noun: "a purchase", meaning: "thực hiện mua hàng" },
  { id: "cp-2", lesson: 1, topic: "Shopping", verb: "get a sense of", noun: "satisfaction", meaning: "có cảm giác hài lòng" },
  { id: "cp-3", lesson: 1, topic: "Shopping", verb: "spend a fortune", noun: "on gadgets", meaning: "tiêu rất nhiều tiền vào đồ công nghệ" },
  { id: "cp-4", lesson: 2, topic: "Shopping", verb: "relieve", noun: "stress", meaning: "giải tỏa căng thẳng" },
  { id: "cp-5", lesson: 2, topic: "Shopping", verb: "compare", noun: "online prices", meaning: "so sánh giá trực tuyến" },
  { id: "cp-6", lesson: 2, topic: "Shopping", verb: "read", noun: "customer reviews", meaning: "đọc đánh giá khách hàng" },
  { id: "cp-7", lesson: 2, topic: "Shopping", verb: "splash out", noun: "on clothes", meaning: "vung tiền mua quần áo" },
  { id: "cp-8", lesson: 2, topic: "Shopping", verb: "on a tight", noun: "budget", meaning: "thắt chặt chi tiêu" },

  // Lesson 3: Sports
  { id: "cp-9", lesson: 3, topic: "Sports", verb: "hit", noun: "the gym", meaning: "đi tập gym" },
  { id: "cp-10", lesson: 3, topic: "Sports", verb: "keep", noun: "fit", meaning: "giữ dáng, giữ sức khỏe" },
  { id: "cp-11", lesson: 3, topic: "Sports", verb: "create a lively", noun: "atmosphere", meaning: "tạo bầu không khí sôi động" },
  { id: "cp-12", lesson: 3, topic: "Sports", verb: "promote", noun: "team spirit", meaning: "thúc đẩy tinh thần đồng đội" },
  { id: "cp-13", lesson: 3, topic: "Sports", verb: "take up", noun: "a new sport", meaning: "bắt đầu một môn thể thao mới" },
  { id: "cp-14", lesson: 3, topic: "Sports", verb: "at my own", noun: "pace", meaning: "theo tốc độ của riêng mình" },

  // Lesson 4: Studying
  { id: "cp-15", lesson: 4, topic: "Studying", verb: "do", noun: "a degree", meaning: "học lấy bằng đại học" },
  { id: "cp-16", lesson: 4, topic: "Studying", verb: "have a talent", noun: "for languages", meaning: "có năng khiếu ngoại ngữ" },
  { id: "cp-17", lesson: 4, topic: "Studying", verb: "meet", noun: "deadlines", meaning: "hoàn thành đúng hạn" },
  { id: "cp-18", lesson: 4, topic: "Studying", verb: "pass with", noun: "flying colors", meaning: "thi đỗ điểm rất cao" },
  { id: "cp-19", lesson: 4, topic: "Studying", verb: "burn the", noun: "midnight oil", meaning: "thức khuya học/làm bài" },
  { id: "cp-20", lesson: 4, topic: "Studying", verb: "broaden", noun: "my horizons", meaning: "mở mang tầm mắt" },

  // Lesson 5: Transport
  { id: "cp-21", lesson: 5, topic: "Transport", verb: "take", noun: "shortcuts", meaning: "đi đường tắt" },
  { id: "cp-22", lesson: 5, topic: "Transport", verb: "get stuck", noun: "in traffic jams", meaning: "bị kẹt xe" },
  { id: "cp-23", lesson: 5, topic: "Transport", verb: "beat", noun: "the traffic", meaning: "đi sớm tránh kẹt xe" },
  { id: "cp-24", lesson: 5, topic: "Transport", verb: "reduce", noun: "exhaust fumes", meaning: "giảm khí thải xe cộ" },

  // Lesson 6: Healthy Lifestyles
  { id: "cp-25", lesson: 6, topic: "Health", verb: "have regular", noun: "check-ups", meaning: "khám sức khỏe định kỳ" },
  { id: "cp-26", lesson: 6, topic: "Health", verb: "maintain", noun: "a balanced diet", meaning: "duy trì chế độ ăn cân bằng" },
  { id: "cp-27", lesson: 6, topic: "Health", verb: "break", noun: "a bad habit", meaning: "từ bỏ thói quen xấu" },
  { id: "cp-28", lesson: 6, topic: "Health", verb: "build", noun: "endurance", meaning: "xây dựng sức bền" },
  { id: "cp-29", lesson: 6, topic: "Health", verb: "come down", noun: "with a cold", meaning: "bị cảm lạnh" },
  { id: "cp-30", lesson: 6, topic: "Health", verb: "cut down", noun: "on sugar", meaning: "cắt giảm đường" },

  // Lesson 7: Friends & Relations
  { id: "cp-31", lesson: 7, topic: "Relations", verb: "get on well", noun: "with colleagues", meaning: "hòa thuận với đồng nghiệp" },
  { id: "cp-32", lesson: 7, topic: "Relations", verb: "have a lot", noun: "in common", meaning: "có nhiều điểm chung" },
  { id: "cp-33", lesson: 7, topic: "Relations", verb: "strike up", noun: "a conversation", meaning: "bắt chuyện với ai đó" },
  { id: "cp-34", lesson: 7, topic: "Relations", verb: "fall out", noun: "with a friend", meaning: "cãi nhau với bạn" },
  { id: "cp-35", lesson: 7, topic: "Relations", verb: "see eye", noun: "to eye", meaning: "đồng quan điểm" },

  // Lesson 8: Working & Earnings
  { id: "cp-36", lesson: 8, topic: "Work", verb: "run", noun: "my own business", meaning: "tự vận hành kinh doanh" },
  { id: "cp-37", lesson: 8, topic: "Work", verb: "earn", noun: "a good living", meaning: "kiếm thu nhập tốt" },
  { id: "cp-38", lesson: 8, topic: "Work", verb: "maintain a", noun: "work-life balance", meaning: "cân bằng công việc - cuộc sống" },
  { id: "cp-39", lesson: 8, topic: "Work", verb: "pursue", noun: "a career in IT", meaning: "theo đuổi sự nghiệp ngành IT" },
  { id: "cp-40", lesson: 8, topic: "Work", verb: "get", noun: "a promotion", meaning: "được thăng chức" },
  { id: "cp-41", lesson: 8, topic: "Work", verb: "make", noun: "ends meet", meaning: "kiếm đủ trang trải cuộc sống" },

  // Lesson 9, 10 & 11: Friendship & Leisure
  { id: "cp-42", lesson: 9, topic: "Leisure", verb: "lend a", noun: "sympathetic ear", meaning: "lắng nghe đầy cảm thông" },
  { id: "cp-43", lesson: 11, topic: "Leisure", verb: "hang out", noun: "with friends", meaning: "đi chơi tụ tập với bạn bè" },
  { id: "cp-44", lesson: 11, topic: "Leisure", verb: "recharge", noun: "my batteries", meaning: "nạp lại năng lượng" }
];

