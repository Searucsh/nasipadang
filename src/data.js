// Nasi Padang E-Commerce Data Module

export const LAUK_ITEMS = [
  // RICE BASE
  {
    id: 'nasi-putih',
    name: 'Nasi Putih Premium',
    category: 'rice',
    price: 6000,
    spicy: 0,
    desc: 'Nasi Solok pulen hangat. Karbo wajib biar ga gemeteran ngadepin kenyataan.',
    icon: '🍚',
    facts: ['Beras Solok asli, no abal-abal', 'Pulennya pas, ga lembek ga keras']
  },
  {
    id: 'nasi-merah',
    name: 'Nasi Merah Sehat',
    category: 'rice',
    price: 8000,
    spicy: 0,
    desc: 'Buat lo yang lagi sok diet tapi tetep ga bisa lepas dari kuah gulai kental.',
    icon: '🌾',
    facts: ['High fiber, low guilt', 'Tetep cocok diguyur kuah rendang semesta']
  },

  // MAIN LAUK (LAUK UTAMA)
  {
    id: 'rendang-daging',
    name: 'Rendang Daging Hitam',
    category: 'main',
    price: 18000,
    spicy: 2,
    desc: 'The GOAT. Dimasak 8 jam sampai bumbu karamel hitam meresap ke serat terdalam.',
    icon: '🥩',
    facts: ['Juara 1 Makanan Terenak di Dunia', 'Slow-cooked 8 jam pake kelapa gongseng premium', 'Bumbu hitamnya legit, bisa dimakan pake nasi anget doang']
  },
  {
    id: 'ayam-gulai',
    name: 'Ayam Gulai Legit',
    category: 'main',
    price: 15000,
    spicy: 1,
    desc: 'Ayam empuk yang berenang di kuah gulai gurih berempah. Lembutnya ngalahin janji manis dia.',
    icon: '🍗',
    facts: ['Kuah santan kental berempah', 'Daging juicy sampai ke tulang']
  },
  {
    id: 'ayam-pop',
    name: 'Ayam Pop Gurih',
    category: 'main',
    price: 16000,
    spicy: 0,
    desc: 'Putih mulus tapi gurihnya meledak. Dicocol sambal merah pop yang khas asam pedas.',
    icon: '🐓',
    facts: ['Direbus air kelapa & rempah dulu', 'Digoreng kilat biar tetep moist', 'Ditemenin sambal pop yang nagih parah']
  },
  {
    id: 'dendeng-batokok',
    name: 'Dendeng Batokok Lado Mudo',
    category: 'main',
    price: 17000,
    spicy: 3,
    desc: 'Daging sapi tipis yang ditokok (digeprek) lalu disiram sambal ijo kasar yang segar dan oily.',
    icon: '🌶️',
    facts: ['Tekstur garing diluar, empuk didalam', 'Sambal ijo rawit muda segar aromatis']
  },
  {
    id: 'paru-goreng',
    name: 'Paru Goreng Crispy',
    category: 'main',
    price: 15000,
    spicy: 0,
    desc: 'Tipis, garing, gurih! Sekali gigit langsung krenyes. Bikin lupa kalau lagi patah hati.',
    icon: '🥓',
    facts: ['Irisan super tipis & presisi', 'Bumbu ketumbar meresap sempurna', 'Kriuknya awet seharian']
  },

  // SIDE LAUK (LAUK PENDAMPING)
  {
    id: 'telur-dadar-kribo',
    name: 'Telur Dadar Kribo',
    category: 'side',
    price: 8000,
    spicy: 1,
    desc: 'Bukan dadar biasa! Tebal, krispi berenda di pinggirannya, gurih gurih asin.',
    icon: '🍳',
    facts: ['Pake racikan daun bawang + cabe iris', 'Teknik goreng minyak panas melimpah buat efek kribo']
  },
  {
    id: 'perkedel',
    name: 'Perkedel Kentang Legend',
    category: 'side',
    price: 5000,
    spicy: 0,
    desc: 'Padat lembut dengan aroma bawang goreng. Comfort food paling tulus.',
    icon: '🥔',
    facts: ['100% kentang asli tanpa tepung tambahan', 'Balutan telur tipis yang gurih']
  },
  {
    id: 'telur-balado',
    name: 'Telur Bulat Balado',
    category: 'side',
    price: 5000,
    spicy: 2,
    desc: 'Telur rebus digoreng berkulit lalu dibaluri sambal balado merah merona.',
    icon: '🥚',
    facts: ['Kulit telur kenyal khas goreng', 'Sambal balado pedas manis segar']
  },

  // VEGGIES & KUAH (SAYURAN & KUAH)
  {
    id: 'daun-singkong',
    name: 'Daun Singkong Rebus',
    category: 'veggie',
    price: 3000,
    spicy: 0,
    desc: 'Hijau segar penyeimbang kolesterol. Tekstur lembut ga seret di tenggorokan.',
    icon: '🌿',
    facts: ['Dipetik segar tiap subuh', 'Direbus dengan teknik khusus biar tetep hijau']
  },
  {
    id: 'gulai-nangka',
    name: 'Gulai Cubadak (Nangka)',
    category: 'veggie',
    price: 4000,
    spicy: 1,
    desc: 'Nangka muda gurih lembut berpadu kuah gulai pekat. Jodohnya daun singkong.',
    icon: '🍲',
    facts: ['Nangka muda empuk juicy', 'Kuah gulai kaya kunyit dan serai']
  },
  {
    id: 'kuah-trio',
    name: 'Kuah Trio (Rendang+Gulai+Kalio)',
    category: 'veggie',
    price: 2000,
    spicy: 1,
    desc: 'Disiram banjir! Campuran kuah rendang gurih, gulai kuning, dan kalio kental. Nyawa nasi padang.',
    icon: '💦',
    facts: ['Disiram langsung di atas nasi', 'Rasa gurih umami berlapis-lapis']
  },

  // SAMBAL
  {
    id: 'sambal-ijo',
    name: 'Sambal Lado Mudo (Hijau)',
    category: 'sambal',
    price: 2000,
    spicy: 2,
    desc: 'Sambal cabe ijo kukus ditumis minyak kelapa + tomat hijau segar. Pedas santuy aromatik.',
    icon: '🟢',
    facts: ['Aroma minyak kelapa asli', 'Ga bikin sakit perut, pedas bersahabat']
  },
  {
    id: 'sambal-merah',
    name: 'Sambal Lado Merah (Balado)',
    category: 'sambal',
    price: 2000,
    spicy: 3,
    desc: 'Pedas nendang, asam segar perasan jeruk nipis. Level up kegantengan nasi padang lo.',
    icon: '🔴',
    facts: ['Ulekan kasar tradisional', 'Menggunakan cabai keriting merah segar']
  }
];

export const PRESET_COMBOS = [
  {
    id: 'paket-kos',
    name: 'Paket Anak Kos Akhir Bulan',
    desc: 'Karbo full kuah melimpah + Telur Dadar Kribo + Daun Singkong + Sambal Ijo. Murah meriah kenyang maksimal, penyelamat dompet!',
    price: 18000,
    items: ['nasi-putih', 'telur-dadar-kribo', 'daun-singkong', 'kuah-trio', 'sambal-ijo'],
    badge: '💸 Best Value',
    tagline: 'Makan enak ga harus nunggu gajian.'
  },
  {
    id: 'paket-kantor',
    name: 'Paket Lembur Kantoran',
    desc: 'Nasi Putih + Rendang Daging + Perkedel + Daun Singkong + Kuah Trio + Sambal Merah. Energi booster buat nemenin revisi tak berujung.',
    price: 32000,
    items: ['nasi-putih', 'rendang-daging', 'perkedel', 'daun-singkong', 'kuah-trio', 'sambal-merah'],
    badge: '💼 Overtime Fuel',
    tagline: 'Kerja keras bagai kuda, makan kudu kayak raja.'
  },
  {
    id: 'paket-sultan',
    name: 'Paket Sultan Padang Vibes',
    desc: 'Double Portion! Nasi Putih + Rendang Daging + Ayam Gulai + Telur Dadar Kribo + Gulai Nangka + Kuah Trio + Sambal Ijo & Merah. Flexing rasa sejati.',
    price: 49000,
    items: ['nasi-putih', 'rendang-daging', 'ayam-gulai', 'telur-dadar-kribo', 'gulai-nangka', 'kuah-trio', 'sambal-ijo', 'sambal-merah'],
    badge: '👑 Masterclass Combo',
    tagline: 'Diet mulai besok, hari ini kita pesta santan.'
  }
];

export const MOODS = [
  {
    id: 'laper-gila',
    emoji: '👹',
    title: 'Laper Gila / Brutal',
    subtitle: 'Butuh porsi barbar pemicu koma makanan.',
    combo: ['nasi-putih', 'rendang-daging', 'paru-goreng', 'telur-dadar-kribo', 'kuah-trio', 'sambal-merah'],
    note: 'Kombo karbo + protein double power untuk meredam naga di perut lo.'
  },
  {
    id: 'comfort-food',
    emoji: '🥺',
    title: 'Lagi Butuh Comfort Food',
    subtitle: 'Hari yang berat? Sini dipeluk kuah gulai hangat.',
    combo: ['nasi-putih', 'ayam-gulai', 'perkedel', 'gulai-nangka', 'kuah-trio', 'sambal-ijo'],
    note: 'Kombinasi super lembut & kuah gurih hangat yang menenangkan jiwa yang rapuh.'
  },
  {
    id: 'flex-temen',
    emoji: '😎',
    title: 'Pengen Flex ke Temen',
    subtitle: 'Nasi Padang tapi estetik & lauknya premium.',
    combo: ['nasi-merah', 'dendeng-batokok', 'ayam-pop', 'telur-balado', 'daun-singkong', 'sambal-ijo'],
    note: 'Tampilan premium, kontras warna sambal ijo + dendeng + nasi merah. Instagramable parah!'
  },
  {
    id: 'diet-besok',
    emoji: '🥗',
    title: 'Diet Mulai Besok',
    subtitle: 'Ingin hidup sehat tapi gulai memanggil.',
    combo: ['nasi-merah', 'ayam-pop', 'daun-singkong', 'perkedel', 'sambal-ijo'],
    note: 'Pake nasi merah & lauk ayam pop tanpa kulit berminyak berlebih + serat daun singkong.'
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Cara lo makan Nasi Padang biasanya gimana?',
    options: [
      { text: 'Pakai sendok + garpu biar higienis dong.', points: 1, reply: 'Yah cupu, sensasi jilatan bumbu di jari manis ilang!' },
      { text: 'Pakai tangan langsung. Ga dicuci juga gapapa biar gurih.', points: 3, reply: 'Savage! Ini baru namanya cara makan Padang yang hakiki.' },
      { text: 'Pakai sumpit. Vibesnya ramen tapi lauk rendang.', points: 0, reply: 'Aneh banget! Lo sekte mana seh sebenernya? 😂' }
    ]
  },
  {
    id: 2,
    question: 'Seberapa banyak siraman kuah gulai/rendang yang lo minta?',
    options: [
      { text: 'Dikit aja di pinggir, biar nasinya ga benyek.', points: 1, reply: 'Duh, makan nasi padang kok takut becek.' },
      { text: 'Banjir sampai nasinya tenggelam & sendoknya berenang!', points: 3, reply: 'Mantap! Nasi padang itu kudu becek-becek gurih!' },
      { text: 'Kering tanpa kuah. Cuma nasi putih & lauk utama.', points: 0, reply: 'Ini mah nasi rames biasa, bro! Kehilangan nyawa padangnya.' }
    ]
  },
  {
    id: 3,
    question: 'Pas beli dibungkus terus dapet karet dua di bungkusan, apa reaksi lo?',
    options: [
      { text: 'Biasa aja, langsung dibuang karetnya.', points: 1, reply: 'Kurang peka. Karet dua itu kode rahasia dunia perpadangan!' },
      { text: 'Senang tiada tara! Kode fix kalau lauknya double/pedes!', points: 3, reply: 'Juara! Lo ngerti bahasa sandi uda-uda RM Padang.' },
      { text: 'Bingung. Ini karet buat dikoleksi atau gimana?', points: 0, reply: 'Waduh, belum teredukasi soal kearifan lokal nih.' }
    ]
  },
  {
    id: 4,
    question: 'Menurut lo, bagusan makan di tempat (dine-in) atau dibungkus bawa pulang (takeaway)?',
    options: [
      { text: 'Makan di tempat, piringnya bisa disusun terbang.', points: 2, reply: 'Seru sih nonton atraksinya langsung di depan mata!' },
      { text: 'Bungkus bawa pulang, porsinya otomatis nambah 2x lipat!', points: 3, reply: 'Mutlak! Ini hukum alam nasi padang yang paling legendaris.' },
      { text: 'Tergantung mood aja sih.', points: 1, reply: 'Netral amat kayak air mineral gelas RM Padang.' }
    ]
  }
];

export const QUIZ_RESULTS = [
  {
    minPoints: 0,
    maxPoints: 4,
    title: 'Padang KTP (Pemula)',
    desc: 'Lo makan nasi padang cuma kalo diajak temen doang. Masih pake sendok garpu, takut kuah becek, dan belum paham nikmatnya bungkus bawa pulang. Waktunya tobat santan!',
    image: '🍚'
  },
  {
    minPoints: 5,
    maxPoints: 8,
    title: 'Padang Anak Kos (Semi-Pro)',
    desc: 'Lo udah paham kearifan lokal kayak porsi bungkus lebih banyak dan nikmatnya kuah banjir. Tapi kadang lo masih jaim makan pake tangan di depan gebetan. Dikit lagi jadi Sultan!',
    image: '🍗'
  },
  {
    minPoints: 9,
    maxPoints: 12,
    title: 'Sultan Santan Semesta (Legenda Padang)',
    desc: 'Gelar kehormatan Datuk Padang Vibes layak disandang! Lo makan wajib pake tangan langsung, kuah becek tsunami, tahu arti karet dua, dan bisa menghabiskan bumbu rendang sisa pake jari. Respect!',
    image: '👑'
  }
];

// ─── FontAwesome Icon Maps & Neobrutalist Renderer ──────────────────────────

const FOOD_ICON_MAP = {
  // RICE
  'nasi-putih': { fa: 'fa-solid fa-bowl-rice', color: 'text-brand-green bg-[#E8F2EA]' },
  'nasi-merah': { fa: 'fa-solid fa-seedling', color: 'text-brand-red bg-[#FCE8E8]' },
  // MAIN LAUK
  'rendang-daging': { fa: 'fa-solid fa-meat-slice', color: 'text-brand-brown bg-[#FAF2EE]' },
  'ayam-gulai': { fa: 'fa-solid fa-drumstick-bite', color: 'text-orange-600 bg-orange-50' },
  'ayam-pop': { fa: 'fa-solid fa-drumstick-bite', color: 'text-[#E09D00] bg-[#FFF8E6]' },
  'dendeng-batokok': { fa: 'fa-solid fa-pepper-hot', color: 'text-brand-red bg-[#FCE8E8]' },
  'paru-goreng': { fa: 'fa-solid fa-fire-flame-curved', color: 'text-amber-700 bg-amber-50' },
  // SIDE LAUK
  'telur-dadar-kribo': { fa: 'fa-solid fa-egg', color: 'text-[#D08B00] bg-[#FFFDEB]' },
  'perkedel': { fa: 'fa-solid fa-circle', color: 'text-amber-800 bg-[#FAF6F0]' },
  'telur-balado': { fa: 'fa-solid fa-egg', color: 'text-brand-red bg-[#FCE8E8]' },
  // VEGGIES & KUAH
  'daun-singkong': { fa: 'fa-solid fa-leaf', color: 'text-brand-green bg-[#E8F2EA]' },
  'gulai-nangka': { fa: 'fa-solid fa-utensils', color: 'text-brand-brown bg-[#FAF6F0]' },
  'kuah-trio': { fa: 'fa-solid fa-water', color: 'text-blue-600 bg-blue-50' },
  // SAMBAL
  'sambal-ijo': { fa: 'fa-solid fa-pepper-hot', color: 'text-green-600 bg-green-50' },
  'sambal-merah': { fa: 'fa-solid fa-pepper-hot', color: 'text-brand-red bg-[#FCE8E8]' },
};

const MOOD_ICON_MAP = {
  'laper-gila': { fa: 'fa-solid fa-fire', color: 'text-brand-red bg-[#FCE8E8]' },
  'comfort-food': { fa: 'fa-solid fa-heart', color: 'text-brand-green bg-[#E8F2EA]' },
  'flex-temen': { fa: 'fa-solid fa-wand-magic-sparkles', color: 'text-[#E09D00] bg-[#FFF8E6]' },
  'diet-besok': { fa: 'fa-solid fa-seedling', color: 'text-brand-green bg-[#E8F2EA]' },
};

const QUIZ_ICON_MAP = {
  'Padang KTP (Pemula)': { fa: 'fa-solid fa-bowl-rice', color: 'text-brand-green bg-[#E8F2EA]' },
  'Padang Anak Kos (Semi-Pro)': { fa: 'fa-solid fa-drumstick-bite', color: 'text-[#E09D00] bg-[#FFF8E6]' },
  'Sultan Santan Semesta (Legenda Padang)': { fa: 'fa-solid fa-crown', color: 'text-brand-red bg-[#FCE8E8]' },
};

export function getFoodIconHtml(itemId, sizeClasses = "w-8 h-8 text-base") {
  const iconConfig = FOOD_ICON_MAP[itemId] || { fa: 'fa-solid fa-utensils', color: 'text-brand-dark bg-brand-cream' };
  return `
    <span class="inline-flex items-center justify-center rounded-full border-2 border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,18,11,1)] ${iconConfig.color} ${sizeClasses} shrink-0 leading-none">
      <i class="${iconConfig.fa} leading-none flex items-center justify-center w-full h-full"></i>
    </span>
  `;
}

export function getMoodIconHtml(moodId, sizeClasses = "w-12 h-12 text-2xl") {
  const iconConfig = MOOD_ICON_MAP[moodId] || { fa: 'fa-solid fa-face-smile', color: 'text-brand-dark bg-brand-cream' };
  return `
    <span class="inline-flex items-center justify-center rounded-full border-2 border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,18,11,1)] ${iconConfig.color} ${sizeClasses} shrink-0 leading-none">
      <i class="${iconConfig.fa} leading-none flex items-center justify-center w-full h-full"></i>
    </span>
  `;
}

export function getQuizIconHtml(title, sizeClasses = "w-20 h-20 text-4xl") {
  const iconConfig = QUIZ_ICON_MAP[title] || { fa: 'fa-solid fa-crown', color: 'text-brand-red bg-[#FCE8E8]' };
  return `
    <span class="inline-flex items-center justify-center rounded-full border-4 border-brand-dark shadow-[4px_4px_0px_0px_rgba(26,18,11,1)] ${iconConfig.color} ${sizeClasses} shrink-0 leading-none">
      <i class="${iconConfig.fa} leading-none flex items-center justify-center w-full h-full"></i>
    </span>
  `;
}
