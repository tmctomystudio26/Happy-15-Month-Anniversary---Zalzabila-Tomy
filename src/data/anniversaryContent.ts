export interface NovelChapter {
  id: string;
  tag: string;
  title: string;
  paragraphs: string[];
  quote?: string;
}

export interface SliderQuestion {
  id: string;
  key: 'loveLevel' | 'distanceFaith' | 'comfortLevel' | 'readyTo2027';
  stickerUrl: string;
  fallbackEmoji: string;
  questionPrefix: string;
  questionHighlight: string;
  questionSuffix: string;
  defaultValue: number;
}

export interface TextPromptQuestion {
  id: string;
  field: 'favoriteMoment' | 'dreamDate' | 'month15Wish';
  stickerUrl: string;
  fallbackEmoji: string;
  questionPrefix: string;
  questionHighlight: string;
  questionSuffix: string;
  placeholder: string;
  multiline?: boolean;
  suggestions: string[];
}

export interface ConstellationNode {
  id: number;
  label: string;
  dateNote: string;
  memory: string;
  x: number;
  y: number;
}

export interface SecretCard {
  id: number;
  frontTag: string;
  frontPrompt: string;
  secretTruth: string;
  moods: string[];
}

export interface LoveCoupon {
  id: string;
  title: string;
  subtitle: string;
}

export const ASSETS = {
  musicUrl:
    'https://raw.githubusercontent.com/tmctomystudio26/Foto/main/CUTTTTT%20-%20Takkan%20Terganti%20%20Kangen%20Band%20%20Coveri%20by%20PI7U_1_1.mp3',
  bgImageUrl:
    'https://raw.githubusercontent.com/tmctomystudio26/Source/refs/heads/main/background-picsay.jpg',
};

export const NOVEL_CHAPTERS: NovelChapter[] = [
  {
    id: 'prolog',
    tag: 'Prolog · Garis Takdir',
    title: 'Dua Pulau, Satu Arah Pulang',
    paragraphs: [
      'Ada kisah yang dimulai dari tatap muka di bangku yang sama, dan ada pula kisah yang lahir dari sebaris sapaan di layar ponsel—namun diam-diam mengubah seluruh kompas hidup dua orang.',
      'Antara Sulawesi Selatan tempatmu bertumbuh sejak 17 Juli 2006 dan Jawa Tengah tempatku berpijak sejak 26 Mei 2004 terbentang lautan yang tidak pendek. Secara logika, dua garis hidup itu tampak terlalu jauh untuk bertemu. Tetapi takdir menulis jalan lain: sebuah ruang bernama kita.',
    ],
  },
  {
    id: 'bab-1',
    tag: 'Bab I · 15 September 2025',
    title: 'Sore Ketika Kita Berani Memilih',
    paragraphs: [
      'Obrolan ringan yang mulanya sekadar menanyakan kabar berubah menjadi tempat paling jujur untuk meletakkan lelah. Hingga pada 15 September 2025, kita sepakat untuk tidak lagi berjalan sendiri-sendiri.',
    ],
    quote:
      'Kita tidak berjanji jalan di depan akan selalu mudah, kita hanya berjanji untuk tidak pernah melepaskan genggaman saat badai datang.',
  },
  {
    id: 'bab-2',
    tag: 'Bab II · Ujian & Kedewasaan',
    title: 'Menang Atas Rindu yang Berkali-Kali Menguji',
    paragraphs: [
      'Lima belas bulan melewati berbagai musim membuat kita mengenal sisi terbaik sekaligus sisi paling rapuh dari satu sama lain. Pernah ada malam yang sunyi karena salah paham, pernah ada air mata di balik video call saat sinyal patah di tengah rindu.',
      'Namun setiap kali ego mencoba menang, rasa sayang kita selalu menemukan jalan pulang. Kita belajar bahwa cinta sejati bukan tentang siapa yang paling sempurna, melainkan siapa yang paling gigih bertahan dan memperbaiki.',
    ],
  },
  {
    id: 'bab-3',
    tag: 'Bab III · 17 Juli 2026 & Lima Bulan Setelahnya',
    title: 'Dua Puluh Tahunmu yang Menguatkan Langkahku',
    paragraphs: [
      'Lima bulan lalu saat genap usiamu 20 tahun, aku hanya mampu hadir lewat layar dengan rasa haru sekaligus janji dalam hati. Ucapanmu—bahwa kehadiranku saja sudah lebih dari cukup—menancap sebagai pengingat paling suci tentang betapa tulusnya hatimu.',
    ],
  },
  {
    id: 'epilog',
    tag: 'Epilog · 15 Desember 2026',
    title: 'Lima Belas Bulan, Menutup Tahun Bersama',
    paragraphs: [
      'Hari ini kita berdiri di penghujung tahun 2026: genap 15 bulan—456 hari penuh doa, tawa, sabar, dan setia. Sebentar lagi kalender berganti menuju 2027, dan aku ingin namamu tetap menjadi satu-satunya rencana masa depan yang aku perjuangkan sampai halal.',
    ],
    quote:
      'Happy 15 Months Anniversary, Zalzabila Tahir. Jarak Jawa–Sulawesi hanya soal waktu sebelum akhirnya berubah menjadi satu atap yang sama.',
  },
];

export const SLIDER_QUESTIONS: SliderQuestion[] = [
  {
    id: 'q-love',
    key: 'loveLevel',
    stickerUrl: 'https://htmlku.com/0/panda/pusn.gif',
    fallbackEmoji: '💗',
    questionPrefix: 'Memasuki bulan ke-15 di penghujung tahun ini, seberapa dalam ',
    questionHighlight: 'rasa sayangmu',
    questionSuffix: ' ke aku?',
    defaultValue: 90,
  },
  {
    id: 'q-distance',
    key: 'distanceFaith',
    stickerUrl: 'https://htmlku.com/0/panda/cubit.gif',
    fallbackEmoji: '✈️',
    questionPrefix: 'Setelah 456 hari bertahan, seberapa ',
    questionHighlight: 'yakin kamu',
    questionSuffix: ' jarak Jawa–Sulawesi pasti kita taklukkan bareng?',
    defaultValue: 100,
  },
  {
    id: 'q-comfort',
    key: 'comfortLevel',
    stickerUrl: 'https://htmlku.com/0/panda/sinisini.gif',
    fallbackEmoji: '🫂',
    questionPrefix: 'Seberapa ',
    questionHighlight: 'nyaman dan aman',
    questionSuffix: ' hatimu saat bercerita apa pun ke aku kapan saja?',
    defaultValue: 90,
  },
  {
    id: 'q-2027',
    key: 'readyTo2027',
    stickerUrl: 'https://htmlku.com/0/panda/cilukba.gif',
    fallbackEmoji: '💍',
    questionPrefix: 'Sebentar lagi 2027—seberapa ',
    questionHighlight: 'siap kamu',
    questionSuffix: ' melangkah lebih serius bersamaku menuju ikatan halal?',
    defaultValue: 100,
  },
];

export const TEXT_QUESTIONS: TextPromptQuestion[] = [
  {
    id: 'q-moment',
    field: 'favoriteMoment',
    stickerUrl: 'https://feeldreams.github.io/mndkat.gif',
    fallbackEmoji: '🥰',
    questionPrefix: 'Satu kebiasaan kecil kita selama ',
    questionHighlight: '15 bulan ini',
    questionSuffix: ' yang paling sering bikin kamu senyum sendiri?',
    placeholder: 'Tulis momen atau kebiasaan favoritmu ya sayang...',
    suggestions: [
      'Sleep call sampai ketiduran',
      'Cara kamu manggil & manjain aku',
      'Saling ngabarin hal random tiap hari',
    ],
  },
  {
    id: 'q-date',
    field: 'dreamDate',
    stickerUrl: 'https://feeldreams.github.io/smprt.gif',
    fallbackEmoji: '🌙',
    questionPrefix: 'Kalau sekarang aku tiba-tiba ada di depanmu tanpa jarak, ',
    questionHighlight: 'kencan pertama',
    questionSuffix: ' yang paling pengen kita lakuin?',
    placeholder: 'Mau peluk dulu, makan bareng, atau keliling malam?',
    suggestions: [
      'Peluk erat 10 menit tanpa ngomong',
      'Jalan malam cari jajanan berdua',
      'Foto bareng sebanyak-banyaknya',
    ],
  },
  {
    id: 'q-wish',
    field: 'month15Wish',
    stickerUrl: 'https://htmlku.com/0/panda/ciumpipi.gif',
    fallbackEmoji: '💌',
    questionPrefix: 'Titipkan satu ',
    questionHighlight: 'doa & harapan paling jujur',
    questionSuffix: ' untuk kita di bulan ke-15 menuju tahun baru 2027 nanti:',
    placeholder: 'Tulis langsung dari hati kamu ya sayangku...',
    multiline: true,
    suggestions: [
      'Semoga kita selalu sabar, setia, dan segera dipertemukan dalam keadaan halal.',
      'Semoga rezeki Tomy lancar biar cepat nyusul ke Sulawesi.',
    ],
  },
];

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 1,
    label: 'Jawa Tengah',
    dateNote: 'Titik Tomy',
    memory: 'Dari sinilah doa setiap malam selalu diterbangkan ke timur untuk menjaga senyummu.',
    x: 16,
    y: 72,
  },
  {
    id: 2,
    label: '15 Sep 2025',
    dateNote: 'Hari Pertama',
    memory: 'Malam bersejarah ketika dua hati sepakat memulai perjalanan meski terpisah lautan.',
    x: 34,
    y: 44,
  },
  {
    id: 3,
    label: '17 Jul 2026',
    dateNote: '20 Tahun Billa',
    memory: 'Hari ulang tahunmu yang membuktikan cintamu tulus tanpa pernah menuntut kemewahan.',
    x: 52,
    y: 66,
  },
  {
    id: 4,
    label: '15 Des 2026',
    dateNote: '15 Bulan',
    memory: '456 hari terlewati! Rindu bukan lagi penghalang, melainkan bukti betapa kuatnya kita.',
    x: 70,
    y: 34,
  },
  {
    id: 5,
    label: 'Sulawesi Selatan',
    dateNote: 'Rumah Kita',
    memory: 'Tujuan akhir pesawat hatiku: menjemputmu secara terhormat dan halal di hadapan orang tuamu.',
    x: 86,
    y: 52,
  },
];

export const SECRET_CARDS: SecretCard[] = [
  {
    id: 1,
    frontTag: 'Kartu 01',
    frontPrompt: 'Hal yang paling sering Tomy lakukan diam-diam pas kangen?',
    secretTruth:
      'Buka galeri foto & screenshot video call kamu berulang-ulang sambil senyum sendiri kayak orang kasmaran hari pertama.',
    moods: ['Aaa gemes banget 🥹', 'Meleleh beneran 🫠'],
  },
  {
    id: 2,
    frontTag: 'Kartu 02',
    frontPrompt: 'Kenapa Tomy paling takut kalau kamu lagi diam atau sedih?',
    secretTruth:
      'Karena suaramu itu penenang duniaku; kalau hatimu mendung, rasanya hariku ikut kehilangan cahayanya.',
    moods: ['Peluk virtual dulu 🫂', 'Bucin level dewa 💙'],
  },
  {
    id: 3,
    frontTag: 'Kartu 03',
    frontPrompt: 'Apa yang paling aku syukuri selama 15 bulan sama Zalzabila?',
    secretTruth:
      'Kamu tidak pernah pergi saat aku berproses dari nol. Kamu justru berdiri paling depan jadi penyemangatku.',
    moods: ['Selamanya bareng ya 💗', 'Terharu banget 😭'],
  },
  {
    id: 4,
    frontTag: 'Kartu 04',
    frontPrompt: 'Janji paling bucin untuk bulan ke-16 & tahun 2027?',
    secretTruth:
      'Genggam tanganmu makin erat, kurangi ego, kerja lebih keras demi tiket ke Sulawesi dan masa depan halal kita.',
    moods: ['Aamiin paling serius 💍', 'Deal selamanya 🫶'],
  },
];

export const LOVE_COUPONS: LoveCoupon[] = [
  {
    id: 'peluk-sulawesi',
    title: 'Kupon Peluk Pertama 15 Menit',
    subtitle: 'Berlaku langsung tanpa syarat begitu aku menginjakkan kaki di Sulawesi.',
  },
  {
    id: 'curhat-unlimited',
    title: 'Kupon Dengerin Curhat & Manja Sepuasnya',
    subtitle: 'Kapan pun kamu capek atau pengen dimanja, aku siap dengerin tanpa potong.',
  },
  {
    id: 'kencan-spesial',
    title: 'Kupon Jajan & Date Pilihan Billa',
    subtitle: 'Menu makanan, minuman, dan tempat jalan bebas kamu tentuin sepuas hati.',
  },
];

export const VOW_WORD_BANK = [
  'Aku',
  'Zalzabila',
  'Memilih',
  'Tomy',
  'Selalu',
  'Sabar',
  'Setia',
  'Kalahkan',
  'Jarak',
  'Sampai',
  'Halal',
  'Selamanya',
  'Di 2027',
  '💗',
];

export const FINAL_LETTER_PARAGRAPHS: string[] = [
  'Untuk perempuan yang mengajarkanku arti rumah meski terpisah samudra, Zalzabila Tahir.',
  'Sayangku... luangkan beberapa menit, tarik napas pelan, dan biarkan setiap kata ini memeluk hatimu sebagaimana lembut suaramu selalu menenangkan hariku. Hari ini, Selasa, 15 Desember 2026, perjalanan kita genap menginjak usia 15 bulan—empat ratus lima puluh enam hari sejak tanggal 15 September 2025 ketika kita berani memilih satu sama lain di antara jarak Jawa Tengah dan Sulawesi Selatan.',
  'HAPPY 15 MONTHS ANNIVERSARY, SAYANGKU 💗',
  'Sebelas langkah lagi kita akan meninggalkan tahun 2026 dan menatap tahun baru 2027 bersama. Jika menoleh ke belakang, lima belas bulan bukanlah angka yang sebentar bagi dua hati yang menjalani hubungan jarak jauh. Kita pernah melewati malam-malam di mana rindu terasa sesak, pernah tersandung salah paham kecil yang membuat dada sama-sama berat, dan pernah hanya bisa saling menguatkan lewat layar ponsel ketika keadaan terasa melelahkan.',
  'Tetapi lihatlah kita hari ini, Billa. Kita masih di sini, masih menggenggam nama yang sama di dalam doa, masih saling mencari saat dunia terasa bising. Aku tidak pernah lupa momen lima bulan lalu saat ulang tahunmu yang ke-20 pada 17 Juli 2026—saat kamu tersenyum tulus dan berkata bahwa kehadiranku saja sudah lebih dari cukup. Kalimat itu akan selalu menjadi alasan mengapa aku ingin memperjuangkanmu seumur hidup.',
  'Di bulan ke-15 ini, aku ingin meminta maaf dengan segala kerendahan hati. Maafkan jika kadang sikapku belum sesempurna cintamu, jika ada nada suaraku yang pernah membuatmu terluka, atau jika rasa takut kehilanganku kadang berubah menjadi kecemburuan yang berlebihan. Maafkan juga karena di penghujung tahun 2026 ini tanganku belum juga bisa mengetuk pintu rumahmu secara langsung di Sulawesi.',
  'Namun percayalah pada tekad laki-lakimu, sayang. Setiap hari yang aku jalani adalah proses menyiapkan diri agar layak menjemputmu. Aku terus bekerja keras, menabung dari rezeki yang halal, melatih kesabaran agar lebih dewasa merangkulmu, dan menjaga kesetiaan ini bahkan di ruang yang hanya diketahui oleh Tuhan.',
  'Tujuanku tidak pernah berubah sejak hari pertama: aku ingin menyudahi jarak Jawa–Sulawesi ini dengan cara yang paling mulia—datang menemui kedua orang tuamu dengan niat baik, menggenggam tanganmu di hadapan saksi yang sah, dan menjadikanmu teman hidupku hingga menua bersama.',
  'Selamat merayakan 15 bulan cinta kita, sayangku. Semoga Tuhan menjaga kesehatanmu, melapangkan rezeki kita, dan mempertemukan kita pada waktu terbaik yang telah Dia tuliskan. Mari kita tutup tahun 2026 dengan syukur dan sambut 2027 dengan cinta yang makin kuat.',
  'Happy 15th Monthsary, my forever home. I choose you in every mile, every prayer, and every tomorrow.',
];
