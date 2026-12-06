// Alphabet A-Z, IPA 44 Sounds, and Name Spelling Dictation Bank
// Aligned with Lesson 1 (IPA, Word Stress, Linking Sounds) & IELTS Listening Part 1

export const ALPHABET_DATA = [
  { letter: 'A', ipa: '/eɪ/', tip: 'Đọc như "ây", hay nhầm với E (/iː/) và I (/aɪ/).', group: 'a-e-i' },
  { letter: 'B', ipa: '/biː/', tip: 'Âm bật môi hữu thanh, phân biệt với P (/piː/) bật hơi và V (/viː/).', group: 'b-p-v' },
  { letter: 'C', ipa: '/siː/', tip: 'Đọc là "xi", hay nhầm với Z (/ziː/) hoặc S (/es/).', group: 'c-s-z' },
  { letter: 'D', ipa: '/diː/', tip: 'Đầu lưỡi chạm nướu trên, âm hữu thanh.', group: 'other' },
  { letter: 'E', ipa: '/iː/', tip: 'Kéo dài âm "i", hay nhầm với A (/eɪ/) và I (/aɪ/).', group: 'a-e-i' },
  { letter: 'F', ipa: '/ef/', tip: 'Răng trên chạm nhẹ môi dưới thổi hơi "ép-f".', group: 'f-s-x' },
  { letter: 'G', ipa: '/dʒiː/', tip: 'RẤT HAY NHẦM với J (/dʒeɪ/). G kết thúc bằng /iː/, J kết thúc bằng /eɪ/.', group: 'g-j' },
  { letter: 'H', ipa: '/eɪtʃ/', tip: 'Đọc "ây-ch", bật âm /tʃ/ ở cuối, không đọc "hắt".', group: 'other' },
  { letter: 'I', ipa: '/aɪ/', tip: 'Đọc là "ai", hay nhầm với A (/eɪ/) và E (/iː/).', group: 'a-e-i' },
  { letter: 'J', ipa: '/dʒeɪ/', tip: 'RẤT HAY NHẦM với G (/dʒiː/). J đọc "dây".', group: 'g-j' },
  { letter: 'K', ipa: '/keɪ/', tip: 'Bật hơi mạnh âm /k/ + /eɪ/ ("khây").', group: 'other' },
  { letter: 'L', ipa: '/el/', tip: 'Uốn đầu lưỡi chạm chân răng trên ở cuối.', group: 'l-m-n' },
  { letter: 'M', ipa: '/em/', tip: 'Khép hai môi ở cuối âm, phân biệt với N (/en/).', group: 'l-m-n' },
  { letter: 'N', ipa: '/en/', tip: 'Mở nhẹ môi, đầu lưỡi chạm nướu trên ở cuối.', group: 'l-m-n' },
  { letter: 'O', ipa: '/əʊ/', tip: 'Tròn môi từ /ə/ sang /ʊ/ ("âu").', group: 'other' },
  { letter: 'P', ipa: '/piː/', tip: 'Bật hơi mạnh ("phi"), phân biệt với B (/biː/).', group: 'b-p-v' },
  { letter: 'Q', ipa: '/kjuː/', tip: 'Đọc "kiu", hay nhầm với U (/juː/).', group: 'q-u' },
  { letter: 'R', ipa: '/ɑː(r)/', tip: 'Anh-Anh đọc "a" dài; Anh-Mỹ cong lưỡi "ar".', group: 'other' },
  { letter: 'S', ipa: '/es/', tip: 'Xì nhẹ âm /s/ ở cuối ("ét-s").', group: 'c-s-z' },
  { letter: 'T', ipa: '/tiː/', tip: 'Bật hơi âm /t/ ("thi"), không đọc "tê".', group: 'other' },
  { letter: 'U', ipa: '/juː/', tip: 'Đọc "diu", hay nhầm với Q (/kjuː/) và W.', group: 'q-u' },
  { letter: 'V', ipa: '/viː/', tip: 'Răng trên chạm môi dưới rung dây thanh ("vi"), khác B/P.', group: 'b-p-v' },
  { letter: 'W', ipa: '/ˈdʌb.əl.juː/', tip: 'Đọc "đắp-bồ-diu" (3 âm tiết).', group: 'other' },
  { letter: 'X', ipa: '/eks/', tip: 'Có âm /ks/ ở cuối ("éc-x").', group: 'f-s-x' },
  { letter: 'Y', ipa: '/waɪ/', tip: 'Đọc là "oai", tròn môi trước khi mở ra /aɪ/.', group: 'other' },
  { letter: 'Z', ipa: '/zed/ | /ziː/', tip: 'Anh-Anh đọc "zét" (/zed/), Anh-Mỹ đọc "di" (/ziː/).', group: 'c-s-z' }
];

export const TRICKY_LETTER_GROUPS = [
  { id: 'all', label: 'Tất cả 26 chữ cái' },
  { id: 'a-e-i', label: 'Cặp dễ nhầm: A – E – I' },
  { id: 'g-j', label: 'Cặp dễ nhầm: G – J' },
  { id: 'b-p-v', label: 'Cặp dễ nhầm: B – P – V' },
  { id: 'c-s-z', label: 'Cặp dễ nhầm: C – S – Z' },
  { id: 'l-m-n', label: 'Cặp dễ nhầm: M – N – L' }
];

export const IPA_SOUNDS = {
  vowels: [
    { symbol: 'iː', word: 'review', ipa: '/rɪˈvjuː/', viTip: 'Âm "i" dài, kéo khóe miệng sang hai bên.' },
    { symbol: 'ɪ', word: 'fitness', ipa: '/ˈfɪt.nəs/', viTip: 'Âm "i" ngắn, thả lỏng miệng, đọc dứt khoát.' },
    { symbol: 'ʊ', word: 'good', ipa: '/ɡʊd/', viTip: 'Âm "u" ngắn, môi hơi tròn nhưng không chu ra.' },
    { symbol: 'uː', word: 'commute', ipa: '/kəˈmjuːt/', viTip: 'Âm "u" dài, chu môi tròn và kéo dài.' },
    { symbol: 'e', word: 'deadline', ipa: '/ˈded.laɪn/', viTip: 'Giống "e" tiếng Việt nhưng mở miệng vừa phải.' },
    { symbol: 'ə', word: 'customer', ipa: '/ˈkʌs.tə.mər/', viTip: 'Âm "ơ" ngắn (Schwa), rất nhẹ và không nhấn trọng âm.' },
    { symbol: 'ɜː', word: 'purchase', ipa: '/ˈpɜː.tʃəs/', viTip: 'Âm "ơ" dài, hơi cong lưỡi (Anh-Mỹ).' },
    { symbol: 'ɔː', word: 'transport', ipa: '/ˈtræn.spɔːt/', viTip: 'Âm "o" dài, tròn môi sâu.' },
    { symbol: 'æ', word: 'satisfaction', ipa: '/ˌsæt.ɪsˈfæk.ʃən/', viTip: 'Âm "a-bẹt", mở rộng miệng theo chiều dọc + ngang.' },
    { symbol: 'ʌ', word: 'unwind', ipa: '/ˌʌnˈwaɪnd/', viTip: 'Âm "ă" ngắn, bật nhanh từ cổ họng.' },
    { symbol: 'ɑː', word: 'bargain', ipa: '/ˈbɑː.ɡɪn/', viTip: 'Âm "a" dài, mở rộng khoang miệng.' },
    { symbol: 'ɒ', word: 'window-shop', ipa: '/ˈwɪn.dəʊ.ʃɒp/', viTip: 'Âm "o" ngắn, tròn môi gọn và dứt khoát.' }
  ],
  diphthongs: [
    { symbol: 'ɪə', word: 'career', ipa: '/kəˈrɪər/', viTip: 'Lướt từ /ɪ/ sang /ə/ ("i-ơ").' },
    { symbol: 'eɪ', word: 'guarantee', ipa: '/ˌɡær.ənˈtiː/ | sale /seɪl/', viTip: 'Lướt từ /e/ sang /ɪ/ ("ây").' },
    { symbol: 'ʊə', word: 'endurance', ipa: '/ɪnˈdjʊə.rəns/', viTip: 'Lướt từ /ʊ/ sang /ə/ ("u-ơ").' },
    { symbol: 'ɔɪ', word: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', viTip: 'Lướt từ /ɔː/ sang /ɪ/ ("oi").' },
    { symbol: 'əʊ', word: 'promote', ipa: '/prəˈməʊt/', viTip: 'Lướt từ /ə/ sang /ʊ/ ("âu").' },
    { symbol: 'eə', word: 'compare', ipa: '/kəmˈpeər/', viTip: 'Lướt từ /e/ sang /ə/ ("e-ơ").' },
    { symbol: 'aɪ', word: 'horizon', ipa: '/həˈraɪ.zən/', viTip: 'Lướt từ /ɑː/ sang /ɪ/ ("ai").' },
    { symbol: 'aʊ', word: 'account', ipa: '/əˈkaʊnt/', viTip: 'Lướt từ /ɑː/ sang /ʊ/ ("au").' }
  ],
  consonants: [
    { symbol: 'p', word: 'purchase', ipa: '/ˈpɜː.tʃəs/', viTip: 'Vô thanh: mím môi rồi bật hơi mạnh.' },
    { symbol: 'b', word: 'bargain', ipa: '/ˈbɑː.ɡɪn/', viTip: 'Hữu thanh: bật môi nhẹ có rung cổ họng.' },
    { symbol: 't', word: 'traffic', ipa: '/ˈtræf.ɪk/', viTip: 'Vô thanh: đầu lưỡi chạm nướu trên bật hơi.' },
    { symbol: 'd', word: 'deadline', ipa: '/ˈded.laɪn/', viTip: 'Hữu thanh: rung cổ họng khi bật đầu lưỡi.' },
    { symbol: 'tʃ', word: 'purchase', ipa: '/ˈpɜː.tʃəs/', viTip: 'Âm "ch" tròn môi bật hơi mạnh.' },
    { symbol: 'dʒ', word: 'congestion', ipa: '/kənˈdʒes.tʃən/', viTip: 'Âm "gi" tròn môi có rung dây thanh.' },
    { symbol: 'k', word: 'colleague', ipa: '/ˈkɒl.iːɡ/', viTip: 'Vô thanh: cuống lưỡi nâng lên bật hơi.' },
    { symbol: 'ɡ', word: 'guarantee', ipa: '/ˌɡær.ənˈtiː/', viTip: 'Hữu thanh: rung cổ họng ở cuống lưỡi.' },
    { symbol: 'f', word: 'fumes', ipa: '/fjuːmz/', viTip: 'Vô thanh: răng trên chạm môi dưới thổi hơi.' },
    { symbol: 'v', word: 'vehicle', ipa: '/ˈviː.ə.kəl/', viTip: 'Hữu thanh: răng trên chạm môi dưới rung thanh quản.' },
    { symbol: 'θ', word: 'health', ipa: '/helθ/', viTip: 'Vô thanh: đặt đầu lưỡi giữa hai hàm răng thổi hơi.' },
    { symbol: 'ð', word: 'the', ipa: '/ðə/', viTip: 'Hữu thanh: đặt lưỡi giữa hai răng và rung cổ họng.' },
    { symbol: 's', word: 'stress', ipa: '/stres/', viTip: 'Vô thanh: đẩy hơi qua khe răng ("xì" nhẹ).' },
    { symbol: 'z', word: 'quizzes', ipa: '/kwɪzɪz/', viTip: 'Hữu thanh: giống /s/ nhưng rung cổ họng ("dờ").' },
    { symbol: 'ʃ', word: 'shopping', ipa: '/ˈʃɒp.ɪŋ/', viTip: 'Vô thanh: chu môi thổi hơi ("sờ" nặng).' },
    { symbol: 'ʒ', word: 'leisure', ipa: '/ˈleʒ.ər/', viTip: 'Hữu thanh: chu môi, rung cổ họng.' },
    { symbol: 'm', word: 'commute', ipa: '/kəˈmjuːt/', viTip: 'Âm mũi: khép môi, hơi thoát qua mũi.' },
    { symbol: 'n', word: 'nuclear', ipa: '/ˈnjuː.kli.ər/', viTip: 'Âm mũi: đầu lưỡi chạm nướu trên.' },
    { symbol: 'ŋ', word: 'bargaining', ipa: '/ˈbɑː.ɡɪ.nɪŋ/', viTip: 'Âm "ng" ở cuối từ, cuống lưỡi nâng lên.' },
    { symbol: 'h', word: 'habit', ipa: '/ˈhæb.ɪt/', viTip: 'Đẩy luồng hơi nhẹ từ cổ họng ra.' },
    { symbol: 'l', word: 'lively', ipa: '/ˈlaɪv.li/', viTip: 'Uốn đầu lưỡi chạm lợi trên.' },
    { symbol: 'r', word: 'review', ipa: '/rɪˈvjuː/', viTip: 'Cuộn nhẹ đầu lưỡi vào trong, không chạm vòm miệng.' },
    { symbol: 'w', word: 'weight', ipa: '/weɪt/', viTip: 'Chu môi tròn như âm /uː/ rồi mở nhanh.' },
    { symbol: 'j', word: 'university', ipa: '/ˌjuː.nɪˈvɜː.sə.ti/', viTip: 'Âm "dờ" nhẹ ("y" trong yes).' }
  ]
};

export const SPELLING_NAMES_BANK = [
  { id: 'n1', name: 'Catherine', category: 'First Name', hint: 'Tên nữ phổ biến, bắt đầu bằng C' },
  { id: 'n2', name: 'Jefferson', category: 'Surname', hint: 'Họ phổ biến, có chữ cái lặp (double F)' },
  { id: 'n3', name: 'Richardson', category: 'Surname', hint: 'Họ tiếng Anh kết thúc bằng -son' },
  { id: 'n4', name: 'Phillips', category: 'Surname', hint: 'Có double L và chữ P ở cuối' },
  { id: 'n5', name: 'Worthington', category: 'Street / Surname', hint: 'Tên đường/họ dài trong IELTS Listening Part 1' },
  { id: 'n6', name: 'Thompson', category: 'Surname', hint: 'Có chữ P câm ở giữa' },
  { id: 'n7', name: 'Harrison', category: 'Surname', hint: 'Có double R ở giữa' },
  { id: 'n8', name: 'Wellington', category: 'City / Street', hint: 'Có double L' },
  { id: 'n9', name: 'Fitzgerald', category: 'Surname', hint: 'Có cặp chữ dễ nhầm G và Z' },
  { id: 'n10', name: 'Cunningham', category: 'Surname', hint: 'Có double N' },
  { id: 'n11', name: 'Bradshaw', category: 'Surname', hint: 'Tên họ thường gặp ở đề Cambridge' },
  { id: 'n12', name: 'MacDonald', category: 'Surname', hint: 'Bắt đầu bằng Mac...' },
  { id: 'n13', name: 'Geoffrey', category: 'First Name', hint: 'Cặp dễ nhầm G-E-O...' },
  { id: 'n14', name: 'Penelope', category: 'First Name', hint: 'Chú ý các nguyên âm E - O - E' },
  { id: 'n15', name: 'Montgomery', category: 'Surname / Street', hint: 'Chú ý M và N ở đầu' },
  { id: 'n16', name: 'Kensington', category: 'Street / Area', hint: 'Khu vực nổi tiếng tại London' },
  { id: 'n17', name: 'Whitaker', category: 'Surname', hint: 'Bắt đầu bằng W-H-I...' },
  { id: 'n18', name: 'Vaughan', category: 'Surname', hint: 'Chú ý V và G-H ở giữa' },
  { id: 'n19', name: 'Schwartz', category: 'Surname', hint: 'Có S-C-H và Z ở cuối' },
  { id: 'n20', name: 'Jasmine', category: 'First Name', hint: 'Bắt đầu bằng J (dễ nhầm G)' }
];

