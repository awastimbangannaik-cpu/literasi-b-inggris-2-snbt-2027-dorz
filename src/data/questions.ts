import { QuestionItem, StimulusGroup } from '../types/exam';

/**
 * Structure mirrors the attached source PDF (PROSUS INTEN Try Out ke-11, Literasi dalam Bahasa Inggris):
 * - Total questions: 20 (exact order 1–20, all 5-option Multiple Choice A–E)
 * - Group 1 (Q1–Q8): Online Forum Discussion Table (6 participants, 2 columns)
 * - Group 2 (Q9–Q14): Dual Paired Passages (Text 1: 5 paragraphs, Text 2: 3 paragraphs with stats)
 * - Group 3 (Q15–Q20): Single Scientific/Health Passage (4 paragraphs citing studies & figures)
 * All passages, names, scenarios, statistics, options, and explanations are freshly authored
 * while preserving the exact competency and difficulty profile of each item.
 */
export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'group-1',
    groupNumber: 1,
    label: 'Kelompok 1 · Soal 1–8',
    type: 'forum_table',
    typeDisplay: 'Tabel Forum Diskusi',
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8],
    contextTitle: 'Parenting Health Forum Thread: Recurring Morning Headaches',
    forumEntries: [
      {
        author: 'Ardi',
        role: 'Thread Starter',
        message:
          "Hi, everyone. I'm seeking some guidance and wondering if anyone has dealt with something like this. My 5-year-old son has been complaining of morning headaches and blurry vision on and off since October, and lately the pain has grown noticeably stronger. We've taken him to the clinic twice already. Both times, the doctors only checked his ears and temperature before declaring it 'just growing pains' with nothing to worry about. Surely this shouldn't be left unresolved, right? Yet if physicians won't investigate further, I feel stuck."
      },
      {
        author: 'Nadia',
        message:
          "I would return to the clinic and ask specifically whether it could be childhood migraines or undiagnosed astigmatism causing eye strain. Personally, I wouldn't allow doctors to simply brush off persistent symptoms like this without proper testing.",
        highlightedTerm: 'brush off'
      },
      {
        author: 'Raka',
        message:
          'Keep a written log of bedtime, screen exposure, daily water intake, and exact headache episodes. Steer clear of unprescribed herbal tonics until a specialist evaluates him.'
      },
      {
        author: 'Dina',
        message:
          'My 4-year-old daughter went through almost the exact same thing—recurring throbbing pain behind her eyes. She eventually ended up in the emergency room twice with nausea, light sensitivity, and dehydration before a pediatrician ordered a proper visual and neurological check.'
      },
      {
        author: 'Tania',
        message:
          "Someone suggested the 'KidTrack Wellness' mobile app to me. You can create a daily profile, record his bedtime and meal intake, enter fluid ounces drunk, rate pain intensity using the visual faces scale, and export a weekly PDF summary straight for the doctor."
      },
      {
        author: 'Farel',
        message:
          'It could also be triggered by stress or adjustment anxiety since your son is getting ready to start full-day kindergarten next term.'
      }
    ]
  },
  {
    id: 'group-2',
    groupNumber: 2,
    label: 'Kelompok 2 · Soal 9–14',
    type: 'dual_passage',
    typeDisplay: 'Dua Teks Bacaan (Text 1 & Text 2)',
    questionNumbers: [9, 10, 11, 12, 13, 14],
    contextTitle: 'Paired Passages: Micro-Credentialing in the Modern Workforce',
    passages: [
      {
        label: 'Text 1',
        title: 'Building Agile Talent Through Digital Micro-Credentials',
        paragraphs: [
          'Micro-credentialing is a targeted model of digital education that uses online platforms such as Coursera, edX, and LinkedIn Learning to deliver focused competencies rapidly, link learners directly with prospective employers, and accelerate overall workforce readiness.',
          'By leveraging real-time labor-market analytics and verified competency frameworks, course designers can tailor modular programs to emerging industry demands and individual learning paces. Through structured peer tasks and applied assessments, employers often see sharper practical retention and smoother onboarding. Micro-credentials are also cost-effective, offering strong potential for rapid return on educational investment compared to multi-year degrees.',
          'Micro-credentialing is essential if organizations want to swiftly close emerging skill gaps. A growing share of leading companies now accept verified digital badges to identify adaptable talent across evolving sectors. To remain competitive, professionals must understand how these credentials function and how they can reinforce a long-term career plan.',
          'Because workplace tools and industry standards are constantly shifting, there are numerous ways to build a learning strategy around digital certifications. Learners can deliberately select specialized tracks aligned with their target field and current career stage.',
          'When evaluating credentialing options—such as which platform or specialization to pursue—remember that each platform serves its own distinct professional ecosystem. Candidates need to determine which employers genuinely value a given certificate. Focusing on accredited tracks with strong completion records and presenting completed projects coherently will help learners reach the right hiring managers.'
        ]
      },
      {
        label: 'Text 2',
        title: 'Do Online Certificates Truly Stand Out?',
        paragraphs: [
          'How effective are micro-credentials on today’s job market? Right now, online certification is just one among several pathways to demonstrate capability—alongside traditional university degrees, apprenticeships, mentorships, live workshops, and self-directed portfolios—frequently in an economical format. Recruiting criteria are more fragmented than ever before. Just how impactful are badges in hiring? About 28% of mid-career applicants report receiving interview invitations primarily for roles highlighting verifiable, low-cost technical certificates.',
          'Clearly, digital badges are not the only avenue for professionals seeking promotion. If learners expect micro-credentials to genuinely pay off, executing them strategically is crucial. A majority of successful candidates paired short online programs with prior hands-on experience. Nonetheless, with so many online certificates saturating recruiters’ inboxes, demonstrating authentic mastery is the key.',
          'So how can learners sharpen their credential profile to engage skeptical hiring teams? Drawing on recent workforce insights, analysts surveyed global learning patterns. Worldwide, 31% of working adults say they enroll in short online courses mainly to pivot into new industries, and Gen Z and millennials account for 72% of that group. That figure is unsurprising given that younger workers navigate the most rapidly changing digital roles. Unlike older peers who rely more heavily on lengthy sequential degree tracks, Gen Z learners spend fewer than 4 hours per week completing bite-sized modules across platforms. Three principles stand out: prioritizing high-demand competencies, keeping portfolios frictionless to verify, and applying new skills through public work samples.'
        ],
        highlightQuote:
          'Nonetheless, with so many online certificates saturating recruiters’ inboxes, demonstrating authentic mastery is the key.'
      }
    ]
  },
  {
    id: 'group-3',
    groupNumber: 3,
    label: 'Kelompok 3 · Soal 15–20',
    type: 'single_passage',
    typeDisplay: 'Teks Bacaan Ilmiah (Single Passage)',
    questionNumbers: [15, 16, 17, 18, 19, 20],
    contextTitle: 'Science & Health Report: Regular Consumption of Fermented Foods',
    passages: [
      {
        label: 'Text 3',
        title: 'How Fermented Foods Support Gut Resilience and Health',
        paragraphs: [
          'In addition to adding bright flavor and extending shelf life, fermented foods prove remarkably beneficial for human health. Growing bodies of clinical research indicate that consuming these foods yields measurable advantages as long as intake remains moderate rather than excessive.',
          'HealthLine Digest reports on a South Korean meta-analysis examining whether habitual intake of fermented vegetables helps curb systemic inflammation. Researchers reviewed 42 clinical studies involving 11,850 adult participants. Based on the aggregated findings, bioactive compounds in fermented produce help temper inflammatory pathways, and regular consumption corresponds with a 19% reduction in key inflammatory markers. According to Dr. Helena Park of the Institute of Nutritional Microbiology, this outcome stems from live probiotic cultures—especially Lactobacillus and Bifidobacterium—which generate metabolites known for protective, anti-inflammatory action.',
          'More recent work led by Dr. Samuel Grant at the Nordic Gut Research Center indicates that fermented dairy lowers metabolic vulnerability. Short-chain fatty acids generated during fermentation help reinforce the intestinal lining, lowering the likelihood of erratic insulin responses and related metabolic strain. In that trial, 24 healthy volunteers drank unsweetened kefir twice daily for two weeks. Notably, their microbial diversity increased significantly when the kefir was stored and served unheated, leaving the live bacterial cultures intact.',
          'According to The Daily Science, scientists in Japan reported that eating three modest servings of fermented foods per week helps steady digestion and support immune defenses. Consuming more than 200 grams of fermented vegetables weekly lowers the risk of gut-barrier permeability, showing a 24% reduced risk. Separate research from the Boston School of Nutritional Sciences highlights that fermented foods assist in balancing cholesterol levels, support mood regulation through the gut-brain axis, and may reduce risks linked to colon and metabolic disorders. Enjoying two servings of plain yogurt or miso broth daily can help reduce recurring digestive fatigue, while unpasteurized kimchi in particular appears promising for lowering low-grade arterial inflammation.'
        ]
      }
    ]
  }
];

export const QUESTIONS: QuestionItem[] = [
  // GROUP 1 — FORUM TABLE (Q1–Q8)
  {
    id: 1,
    number: 1,
    groupId: 'group-1',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'Which of the following is the problem stated at the beginning of the thread?',
    options: [
      { key: 'A', text: 'Preparing a 5-year-old child emotionally for full-day kindergarten' },
      { key: 'B', text: 'Receiving zero appointment slots at local pediatric clinics' },
      { key: 'C', text: 'Feeling disappointed with the cost of neurological testing' },
      { key: 'D', text: 'Experiencing frequent nausea and severe dehydration after meals' },
      { key: 'E', text: 'Trying to find help for a 5-year-old son whose recurring pain remains unresolved' }
    ],
    correctAnswer: 'E',
    irt: { a: 1.05, b: -1.1, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menanyakan masalah utama yang disampaikan pada awal utas forum (postingan Ardi sebagai Thread Starter).',
        'Dalam tabel stimulus, Ardi menceritakan bahwa putranya yang berusia 5 tahun mengalami sakit kepala pagi hari dan pandangan kabur sejak Oktober, sudah diperiksa dua kali namun hanya dianggap “growing pains”, sehingga ia merasa buntu dan mencari saran dari anggota forum.',
        'Pilihan E merangkum keseluruhan inti masalah awal tersebut secara tepat: berupaya membantu putranya yang berusia 5 tahun mengatasi keluhan berulang yang belum terpecahkan.',
        'Pilihan A keliru karena isu taman kanak-kanak baru muncul dari Farel (komentar terakhir). Pilihan B, C, dan D salah karena Ardi sudah mendapat dua kali pemeriksaan (bukan nol jadwal), tidak membahas biaya tes neurologi, dan gejala mual/dehidrasi dialami putri Dina, bukan putra Ardi.'
      ],
      fastGacor: [
        'Langsung kunci mata ke baris pertama tabel (Ardi), abaikan komentar bawahnya.',
        'Cari kalimat pembuka + penutup: “seeking some guidance... 5-year-old son... morning headaches... feel stuck”.',
        'Eliminasi cepat semua opsi yang nyangkut di komentar orang lain (kindergarten = Farel, dehydration = Dina). Sisa opsi paling pas: E!'
      ],
      snbtTip: 'Untuk soal "beginning of the thread", 90% distraktor diambil dari detail milik komentator lain agar siswa terkecoh.'
    }
  },
  {
    id: 2,
    number: 2,
    groupId: 'group-1',
    competency: 'Vocabulary in Context',
    difficultyLabel: 'Dasar',
    prompt: 'The phrase “brush off” in Nadia’s post is closest in meaning to ...',
    options: [
      { key: 'A', text: 'postpone' },
      { key: 'B', text: 'ignore' },
      { key: 'C', text: 'prevent' },
      { key: 'D', text: 'resolve' },
      { key: 'E', text: 'investigate' }
    ],
    correctAnswer: 'B',
    irt: { a: 1.12, b: -0.95, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menguji pemahaman kosakata/frasa verbal berdasarkan konteks kalimat pada komentar Nadia.',
        'Kalimat Nadia berbunyi: “Personally, I wouldn’t allow doctors to simply brush off persistent symptoms like this without proper testing.”',
        'Secara kontekstual, Nadia menyarankan agar Ardi tidak membiarkan dokter meremehkan atau mengabaikan gejala yang terus berulang tanpa pemeriksaan lanjutan. Sinonim paling dekat untuk “brush off” adalah “ignore” (mengabaikan).',
        'Pilihan A (menunda), C (mencegah), D (menyelesaikan), dan E (menyelidiki) tidak sesuai dengan nuansa penolakan Nadia terhadap sikap abai dokter.'
      ],
      fastGacor: [
        'Ganti frasa “brush off” di dalam kalimat dengan setiap opsi.',
        'Baca keras di pikiran: “wouldn’t allow doctors to simply [IGNORE] persistent symptoms without proper testing” → super natural!',
        'Ingat makna harfiah: menyapu/menepis sesuatu agar pergi = mengabaikan (ignore/dismiss).'
      ],
      snbtTip: 'Pada soal phrasal verb, jangan cuma terjemahkan kata pertamanya—uji kecocokan logika kalimat penuh dengan substitusi.'
    }
  },
  {
    id: 3,
    number: 3,
    groupId: 'group-1',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'Who shares the same experience as Ardi regarding the pain his young child has recently experienced?',
    options: [
      { key: 'A', text: 'Nadia' },
      { key: 'B', text: 'Raka' },
      { key: 'C', text: 'Dina' },
      { key: 'D', text: 'Tania' },
      { key: 'E', text: 'Farel' }
    ],
    correctAnswer: 'C',
    irt: { a: 1.0, b: -1.25, c: 0.19 },
    explanation: {
      formal: [
        'Soal menanyakan peserta forum yang menceritakan pengalaman serupa dengan masalah anak Ardi.',
        'Dalam baris Dina tertulis jelas: “My 4-year-old daughter went through almost the exact same thing—recurring throbbing pain behind her eyes.”',
        'Nadia memberi saran tindak lanjut medis, Raka memberi saran pencatatan manual dan larangan tonik herbal, Tania merekomendasikan aplikasi, dan Farel mengajukan dugaan pemicu psikologis. Hanya Dina yang membagikan pengalaman langsung yang identik.'
      ],
      fastGacor: [
        'Scan kolom pesan mencari kata kunci “same thing”, “went through”, atau usia anak.',
        'Ketemu kalimat pembuka Dina: “My 4-year-old daughter went through almost the exact same thing”.',
        'Stop scanning, langsung pilih C (Dina) dalam 5 detik!'
      ],
      snbtTip: 'Soal “who” pada tabel forum paling hemat waktu bila diselesaikan lewat scanning kata kunci di tiap baris secara vertikal.'
    }
  },
  {
    id: 4,
    number: 4,
    groupId: 'group-1',
    competency: 'Inference & Relevance',
    difficultyLabel: 'Menengah',
    prompt: 'Who posts the most relevant response to Ardi’s concern regarding the doctors’ dismissal?',
    options: [
      { key: 'A', text: 'Nadia' },
      { key: 'B', text: 'Raka' },
      { key: 'C', text: 'Dina' },
      { key: 'D', text: 'Tania' },
      { key: 'E', text: 'Farel' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.32, b: 0.15, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menuntut penalaran relevansi antara kekhawatiran spesifik Ardi terhadap sikap dokter yang mengabaikan gejala (“if physicians won’t investigate further, I feel stuck”) dan isi balasan tiap peserta.',
        'Nadia secara langsung merespons kebuntuan tersebut dengan menyarankan kembali ke klinik, menanyakan kemungkinan spesifik (childhood migraines atau astigmatism), serta menegaskan bahwa gejala tidak boleh dibiarkan tanpa tes memadai.',
        'Raka hanya fokus pada catatan harian dan penghindaran tonik herbal, Tania fokus pada aplikasi pelacak, Dina hanya berbagi kisah pribadi, dan Farel berspekulasi soal stres sekolah tanpa menanggapi pemeriksaan dokter.'
      ],
      fastGacor: [
        'Pasangkan kata kunci soal (“doctors’ dismissal”) dengan komentar yang juga menyebut “doctors / clinic / proper testing”.',
        'Nadia adalah satu-satunya yang secara eksplisit menyuruh kembali ke klinik dan menuntut pemeriksaan spesifik.',
        'Cocok langsung: A (Nadia)!'
      ],
      snbtTip: 'Perhatikan klausa pembatas “regarding ...” pada pertanyaan. Jangan pilih saran yang bagus secara umum kalau tidak menjawab keluhan spesifiknya.'
    }
  },
  {
    id: 5,
    number: 5,
    groupId: 'group-1',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'Who suggests trying to use an application by giving detailed steps?',
    options: [
      { key: 'A', text: 'Nadia' },
      { key: 'B', text: 'Raka' },
      { key: 'C', text: 'Dina' },
      { key: 'D', text: 'Tania' },
      { key: 'E', text: 'Farel' }
    ],
    correctAnswer: 'D',
    irt: { a: 0.95, b: -1.35, c: 0.18 },
    explanation: {
      formal: [
        'Pertanyaan meminta identifikasi peserta yang menyarankan penggunaan aplikasi beserta langkah-langkah rinci penggunaannya.',
        'Tania menyebut nama aplikasi spesifik (“KidTrack Wellness” mobile app) dan menjabarkan instruksi praktis: membuat profil harian, mencatat jam tidur dan makan, mengisi jumlah cairan, menilai intensitas nyeri dengan skala wajah visual, hingga mengekspor ringkasan PDF mingguan.',
        'Raka memang menyarankan pencatatan log, tetapi secara tertulis (“written log”), bukan aplikasi digital.'
      ],
      fastGacor: [
        'Cari satu kata sakti di tabel: “app” atau “mobile app”.',
        'Langsung melompat ke baris Tania (“KidTrack Wellness mobile app” + urutan create, record, enter, rate, export).',
        'Pasti D (Tania)!'
      ],
      snbtTip: 'Hati-hati jebakan Raka (“written log”) vs Tania (“mobile app”)—selalu cocokkan medium yang diminta soal.'
    }
  },
  {
    id: 6,
    number: 6,
    groupId: 'group-1',
    competency: 'Author Purpose',
    difficultyLabel: 'Menengah',
    prompt: 'Farel responds to Ardi’s post in order to ...',
    options: [
      { key: 'A', text: 'explain the curriculum requirements of full-day kindergarten' },
      { key: 'B', text: 'provide a possible non-physical reason why Ardi’s son experiences headaches' },
      { key: 'C', text: 'demonstrate how ready Ardi’s child is to begin primary school' },
      { key: 'D', text: 'compare stress levels between preschool and kindergarten children' },
      { key: 'E', text: 'predict exactly when the child’s blurry vision will disappear' }
    ],
    correctAnswer: 'B',
    irt: { a: 1.24, b: -0.25, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menguji tujuan komunikasi komentar Farel: “It could also be triggered by stress or adjustment anxiety since your son is getting ready to start full-day kindergarten next term.”',
        'Kata modal “could also” menandakan Farel mengajukan kemungkinan penyebab alternatif (stres atau kecemasan adaptasi) di luar faktor medis semata.',
        'Pilihan B tepat karena menjelaskan tujuan tersebut secara akurat. Pilihan A, C, D, dan E mengekstrapolasi hal-hal yang tidak pernah dibahas Farel (kurikulum, kesiapan sekolah, perbandingan kelompok usia, atau prediksi waktu sembuh).'
      ],
      fastGacor: [
        'Baca komentar pendek Farel satu kali: ada kata “could also be triggered by stress or adjustment anxiety”.',
        'Frasa “could be triggered by” = mengajukan kemungkinan penyebab (possible reason).',
        'Abaikan opsi yang terdengar resmi tapi lebay (“predict exactly”, “curriculum”). Jawab: B!'
      ],
      snbtTip: 'Kata modal seperti “could”, “might”, dan “may” menunjukkan spekulasi sopan atau kemungkinan alternatif—bukan kepastian atau prediksi.'
    }
  },
  {
    id: 7,
    number: 7,
    groupId: 'group-1',
    competency: 'Tone & Attitude',
    difficultyLabel: 'Tinggi',
    prompt: 'What is the overall tone of the thread regarding the young child’s recurring pain?',
    options: [
      { key: 'A', text: 'Attentive' },
      { key: 'B', text: 'Alarmist' },
      { key: 'C', text: 'Indignant' },
      { key: 'D', text: 'Hesitant' },
      { key: 'E', text: 'Negligent' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.48, b: 0.72, c: 0.2 },
    explanation: {
      formal: [
        'Soal menanyakan nada keseluruhan (overall tone) diskusi dalam forum tersebut terkait keluhan rasa sakit sang anak.',
        'Hampir semua peserta (Nadia, Raka, Dina, Tania, dan Farel) memberikan perhatian penuh, empati, peringatan keamanan, serta saran konkret untuk menindaklanjuti kondisi anak Ardi. Sikap cermat dan penuh perhatian ini paling tepat digambarkan sebagai “Attentive” (setara makna dengan “heedful” atau “careful and caring”).',
        'Pilihan B (Alarmist = memicu kepanikan berlebihan), C (Indignant = geram/tersinggung secara agresif), D (Hesitant = ragu-ragu tidak bertindak), dan E (Negligent = lalai/cuek) tidak merepresentasikan semangat saling membantu dan solutif di seluruh utas.'
      ],
      fastGacor: [
        'Tentukan muatan emosi: positif-solutif atau negatif-cuek?',
        'Semua komentar memberi solusi konstruktif (cek dokter, catat harian, pakai app, waspadai stres) → pasti positif dan penuh perhatian!',
        'Buang alarmist (terlalu panik), indignant (marah), negligent (cuek), hesitant (ragu). Pemenangnya: A (Attentive)!'
      ],
      snbtTip: 'Untuk soal Tone pada forum diskusi, nilai nada kolektif mayoritas komentar, bukan satu emosi tunggal seperti kecemasan OP saja.'
    }
  },
  {
    id: 8,
    number: 8,
    groupId: 'group-1',
    competency: 'Specific Information',
    difficultyLabel: 'Menengah',
    prompt: 'Who responds to Ardi’s post by giving concrete evidence from a similar medical case?',
    options: [
      { key: 'A', text: 'Nadia' },
      { key: 'B', text: 'Raka' },
      { key: 'C', text: 'Dina' },
      { key: 'D', text: 'Tania' },
      { key: 'E', text: 'Farel' }
    ],
    correctAnswer: 'C',
    irt: { a: 1.38, b: 0.28, c: 0.2 },
    explanation: {
      formal: [
        'Soal menanyakan peserta yang memperkuat tanggapannya dengan bukti nyata (concrete evidence) berupa kejadian medis serupa.',
        'Dina menyajikan kasus nyata putrinya: usia 4 tahun, gejala nyeri di belakang mata, harus masuk ruang gawat darurat (ER) dua kali akibat mual, sensitivitas cahaya, dan dehidrasi hingga akhirnya dilakukan pemeriksaan visual dan neurologi menyeluruh.',
        'Berbeda dari Nadia (rekomendasi), Raka (instruksi log), Tania (rekomendasi aplikasi), dan Farel (hipotesis), Dina satu-satunya yang memberikan bukti empiris firsthand dari pengalaman keluarganya.'
      ],
      fastGacor: [
        'Bedakan antara “advice” (saran), “hypothesis” (dugaan), dan “evidence” (bukti kejadian nyata).',
        'Siapa yang mencantumkan fakta kejadian spesifik (2 kali ke UGD, gejala nyata, tes lanjutan)? Cuma Dina!',
        'Jawaban solid: C (Dina).'
      ],
      snbtTip: 'Dalam teks argumentasi maupun forum, bukti nyata selalu berupa kejadian terverifikasi, angka, atau riwayat pengalaman spesifik—bukan opini umum.'
    }
  },

  // GROUP 2 — DUAL PASSAGES (Q9–Q14)
  {
    id: 9,
    number: 9,
    groupId: 'group-2',
    competency: 'Specific Information',
    difficultyLabel: 'Menengah',
    prompt: 'According to Text 1, the aims of leveraging labor-market analytics and competency frameworks are to ...',
    options: [
      { key: 'A', text: 'match emerging industry demands and deliver tailored modular programs' },
      { key: 'B', text: 'replace all traditional university degrees with unpaid internships' },
      { key: 'C', text: 'monitor learners’ private spending habits and restrict platform access' },
      { key: 'D', text: 'shorten every employee’s working schedule to under four hours weekly' },
      { key: 'E', text: 'limit online course catalogs so fewer workers apply for digital jobs' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.25, b: -0.1, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan merujuk secara khusus pada Text 1 paragraf ke-2: “By leveraging real-time labor-market analytics and verified competency frameworks, course designers can tailor modular programs to emerging industry demands and individual learning paces.”',
        'Pernyataan tersebut langsung selaras dengan pilihan A: menyesuaikan program modular dengan kebutuhan industri yang berkembang serta kecepatan belajar individu.',
        'Pilihan B, C, dan E sepenuhnya menyimpang dari teks, sedangkan pilihan D memelintir statistik milik Text 2 (durasi belajar Gen Z kurang dari 4 jam per minggu, bukan jam kerja).'
      ],
      fastGacor: [
        'Cari kalimat yang memuat frasa “labor-market analytics and ... competency frameworks” di Text 1 Paragraf 2.',
        'Baca tepat setelah koma: “tailor modular programs to emerging industry demands”.',
        'Padankan sinonimnya: tailor = match/customize. Langsung sikat A!'
      ],
      snbtTip: 'Jika soal sudah mengunci "According to Text 1", langsung tolak opsi yang menyelipkan angka atau fakta dari Text 2.'
    }
  },
  {
    id: 10,
    number: 10,
    groupId: 'group-2',
    competency: 'Restatement',
    difficultyLabel: 'Menengah',
    prompt:
      'Which of the following best restates the statement “Nonetheless, with so many online certificates saturating recruiters’ inboxes, demonstrating authentic mastery is the key” in Text 2, Paragraph 2?',
    options: [
      { key: 'A', text: 'Although authentic mastery is widely recognized, online certificates continue disappearing from hiring trends.' },
      { key: 'B', text: 'Despite the shortage of digital badges in hiring pipelines, recruiters ignore portfolios.' },
      { key: 'C', text: 'Even though hiring teams now restrict digital badges, applicants refuse to enroll in short courses.' },
      { key: 'D', text: 'Still, as recruiters’ inboxes grow quieter, presenting unverified badges guarantees quick interviews.' },
      { key: 'E', text: 'However, as online certificates flood hiring pipelines, proving genuine competence is what sets candidates apart.' }
    ],
    correctAnswer: 'E',
    irt: { a: 1.44, b: 0.45, c: 0.2 },
    explanation: {
      formal: [
        'Soal restatement meminta parafrasa yang mempertahankan hubungan logis dan makna penuh tanpa menambahkan ide baru.',
        'Struktur kalimat asli: [Nonetheless = pertentangan/However] + [so many online certificates saturating recruiters’ inboxes = membanjiri jalur rekrutmen] + [demonstrating authentic mastery is the key = membuktikan kompetensi nyata adalah faktor penentu].',
        'Pilihan E memarafrasakan seluruh unsur tersebut dengan akurat dan setara makna.',
        'Pilihan A memutarbalikkan sebab-akibat, pilihan B dan D menyatakan makna berlawanan (“shortage” / “quieter”), dan pilihan C menambahkan klaim larangan yang tidak ada dalam kalimat asli.'
      ],
      fastGacor: [
        'Ubah 3 blok makna: Nonetheless → However | saturating inboxes → flood hiring pipelines | authentic mastery is the key → proving genuine competence sets candidates apart.',
        'Cek apakah opsi punya 3 blok itu tanpa membalik logika.',
        'Cuma E yang pas 3/3!'
      ],
      snbtTip: 'Pada soal restatement, hati-hati terhadap antonim halus seperti “shortage” padahal teks aslinya “saturating” (meluap/membanjiri).'
    }
  },
  {
    id: 11,
    number: 11,
    groupId: 'group-2',
    competency: 'Author Purpose',
    difficultyLabel: 'Menengah',
    prompt: 'The author’s primary purpose in writing Text 2 is to ...',
    options: [
      { key: 'A', text: 'describe how software engineers code online learning platforms' },
      { key: 'B', text: 'prove that university degrees have lost all credibility globally' },
      { key: 'C', text: 'suggest how learners can make micro-credentials genuinely effective' },
      { key: 'D', text: 'discourage mid-career workers from switching industries altogether' },
      { key: 'E', text: 'explain how recruiters generate fake certificate spam emails' }
    ],
    correctAnswer: 'C',
    irt: { a: 1.35, b: 0.08, c: 0.2 },
    explanation: {
      formal: [
        'Untuk mengetahui tujuan utama Text 2, perhatikan alur ketiga paragrafnya.',
        'Paragraf 1 membuka pertanyaan “How effective are micro-credentials on today’s job market?” lalu Paragraf 2 menekankan pentingnya strategi eksekusi (“executing them strategically is crucial”), dan Paragraf 3 menutup dengan pertanyaan pengarah “So how can learners sharpen their credential profile...?” diikuti tiga prinsip praktis.',
        'Oleh karena itu, tujuan utama penulis Text 2 adalah memberikan panduan strategis agar micro-credential benar-benar efektif di pasar kerja (pilihan C).'
      ],
      fastGacor: [
        'Lihat kalimat pembuka tiap paragraf Text 2: Par 1 tanya efektivitas → Par 2 tekankan strategi → Par 3 kasih 3 prinsip cara mengoptimalkan.',
        'Pola ini klasik: Problem/Question → Strategic Solutions → “suggest how ... effectively”.',
        'A, B, D, E jelas ekstrem/melenceng. Kunci: C!'
      ],
      snbtTip: 'Kalimat tanya retoris di awal paragraf terakhir sering kali langsung membocorkan tujuan utama penulis.'
    }
  },
  {
    id: 12,
    number: 12,
    groupId: 'group-2',
    competency: 'Main Idea',
    difficultyLabel: 'Menengah',
    prompt: 'Which of the following statements best expresses the main idea of Text 1?',
    options: [
      { key: 'A', text: 'Digital micro-credentials work best when learners choose platforms and tracks aligned with target industries and audiences.' },
      { key: 'B', text: 'Interactive peer tasks are the least useful component of short online certifications.' },
      { key: 'C', text: 'Leading global firms avoid hiring candidates who hold digital skill badges.' },
      { key: 'D', text: 'Online certification platforms are designed solely to raise tuition costs for learners.' },
      { key: 'E', text: 'Micro-credentialing has completely replaced every other form of workplace training.' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.4, b: 0.22, c: 0.2 },
    explanation: {
      formal: [
        'Text 1 menguraikan definisi micro-credentialing (P1), keunggulannya yang berbasis analitik data dan hemat biaya (P2), relevansinya bagi daya saing perusahaan (P3), serta menekankan bahwa pemilihan platform dan modul harus selaras dengan target bidang, kebutuhan pemberi kerja, dan tahap karier (P4–P5).',
        'Pilihan A merangkum benang merah menyeluruh tersebut secara proporsional tanpa melebih-lebihkan fakta.',
        'Pilihan B bertolak belakang dengan P2, pilihan C bertolak belakang dengan P3, pilihan D bertentangan dengan pernyataan “cost-effective”, dan pilihan E terlalu ekstrem (“completely replaced”).'
      ],
      fastGacor: [
        'Tarik garis lurus dari kalimat topik P1 + P4 + P5 Text 1: platform beragam → pilih yang cocok dengan target audiens/industri.',
        'Gunakan radar anti-kata ekstrem: coret “least”, “avoid”, “solely”, dan “completely”.',
        'Sisa satu jawaban rasional yang membungkus keseluruhan teks: A!'
      ],
      snbtTip: 'Opsi main idea yang akurat biasanya mencakup konsep dari awal hingga akhir teks, bukan hanya satu detail di tengah paragraf.'
    }
  },
  {
    id: 13,
    number: 13,
    groupId: 'group-2',
    competency: 'Tone & Attitude',
    difficultyLabel: 'Menengah',
    prompt: 'Which of the following statements best reflects the author’s supportive attitude toward the use of micro-credentials?',
    options: [
      { key: 'A', text: 'Micro-credentialing is a model of online education delivered through digital platforms.' },
      { key: 'B', text: 'Micro-credentialing is essential if organizations want to swiftly close emerging skill gaps.' },
      { key: 'C', text: 'Online certification is just one among several pathways competing for attention today.' },
      { key: 'D', text: 'Recruiting criteria across modern workplaces are far more fragmented than in past decades.' },
      { key: 'E', text: 'Clearly, digital badges alone cannot replace prior hands-on workplace experience.' }
    ],
    correctAnswer: 'B',
    irt: { a: 1.3, b: -0.05, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan meminta kalimat yang menunjukkan sikap mendukung (supportive attitude) penulis terhadap penggunaan micro-credential.',
        'Pilihan B memuat kata sifat kuat yang bersifat mendukung secara tegas: “is essential if organizations want to swiftly close emerging skill gaps” (diambil langsung dari Text 1 Paragraf 3).',
        'Pilihan A bersifat netral-definitif, pilihan C dan D bersifat deskriptif/observatif tanpa nada dukungan, dan pilihan E justru menyoroti keterbatasan digital badges.'
      ],
      fastGacor: [
        'Cari kalimat dengan kata bernada endorsements/dukungan kuat (“essential”, “must”, “crucial advantage”).',
        'A cuma definisi, C & D netral, E memberi batas/kritik.',
        'B terang-terangan memuji peran vital micro-credential (“essential... swiftly close”). Pilih B!'
      ],
      snbtTip: 'Bedakan pernyataan objektif-faktual (definition/fact) dengan pernyataan evaluatif-positif (opinion words seperti essential, vital, valuable).'
    }
  },
  {
    id: 14,
    number: 14,
    groupId: 'group-2',
    competency: 'Conclusion & Synthesis',
    difficultyLabel: 'Tinggi',
    prompt: 'After reading both texts, we can conclude that micro-credentialing ...',
    options: [
      { key: 'A', text: 'should be avoided entirely when planning modern workforce development' },
      { key: 'B', text: 'has lost relevance among employers seeking verified technical skills' },
      { key: 'C', text: 'fails to attract Gen Z and millennial learners looking to pivot careers' },
      { key: 'D', text: 'offers a cost-effective digital pathway that yields strong value when aligned with strategy and real mastery' },
      { key: 'E', text: 'appeals exclusively to senior executives completing multi-year residential degrees' }
    ],
    correctAnswer: 'D',
    irt: { a: 1.56, b: 0.92, c: 0.2 },
    explanation: {
      formal: [
        'Kesimpulan gabungan (synthesis) harus memadukan ide utama Text 1 dan Text 2 tanpa bertentangan dengan salah satunya.',
        'Text 1 menyoroti keunggulan efisiensi biaya (“cost-effective”) dan pentingnya menyesuaikan platform dengan target industri, sedangkan Text 2 menegaskan efektivitas nyata hanya tercapai bila disertai strategi dan pembuktian kompetensi autentik (“authentic mastery”).',
        'Pilihan D secara utuh menggabungkan kedua sudut pandang tersebut. Pilihan A dan B berlawanan dengan isi kedua teks; pilihan C bertentangan dengan fakta 72% dari Gen Z & milenial; pilihan E bertolak belakang dengan fokus Text 2 pada pelajar muda.'
      ],
      fastGacor: [
        'Rumus sintesis dua teks: [Inti Text 1: hemat & fleksibel] + [Inti Text 2: harus strategis & terbukti nyata].',
        'Cek opsi mana yang punya keduanya sekaligus → hanya D!',
        'Opsi A/B/C/E semuanya menabrak fakta langsung di teks.'
      ],
      snbtTip: 'Kesimpulan dari dua teks yang saling melengkapi tidak pernah memihak ekstrem satu sisi atau menolak topik utama bacaan.'
    }
  },

  // GROUP 3 — SINGLE SCIENTIFIC PASSAGE (Q15–Q20)
  {
    id: 15,
    number: 15,
    groupId: 'group-3',
    competency: 'Tone & Attitude',
    difficultyLabel: 'Tinggi',
    prompt: 'The attitude of the author concerning regular consumption of fermented foods is ...',
    options: [
      { key: 'A', text: 'permissive' },
      { key: 'B', text: 'skeptical' },
      { key: 'C', text: 'speculative' },
      { key: 'D', text: 'persuasive' },
      { key: 'E', text: 'critical' }
    ],
    correctAnswer: 'D',
    irt: { a: 1.46, b: 0.85, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menilai sikap penulis sepanjang teks terhadap konsumsi makanan fermentasi.',
        'Penulis membuka dengan pernyataan positif (“remarkably beneficial for human health”) lalu menyusun rangkaian bukti dari berbagai lembaga riset kredibel (Korea Selatan, Nordic Gut Research Center, Jepang, Boston School of Nutritional Sciences) beserta angka spesifik (19%, 24%) untuk meyakinkan pembaca akan manfaat nyata makanan fermentasi.',
        'Pola penyajian data klinis yang konsisten mendukung satu sudut pandang positif ini mencerminkan sikap “persuasive” (meyakinkan pembaca berdasarkan bukti ilmiah).',
        'Pilihan A (permissive = sekadar membolehkan tanpa dorongan bukti), B (skeptical = meragukan), C (speculative = sekadar menerka tanpa data), dan E (critical = mengkritisi kelemahan) tidak cocok.'
      ],
      fastGacor: [
        'Lihat koleksi kata kunci positif + tumpukan hasil riset dari 4 institusi berbeda.',
        'Kalau penulis hanya “membolehkan” ia tidak akan mengutip 4 studi dunia. Tujuannya jelas meyakinkan pembaca = persuasive!',
        'Pilih D!'
      ],
      snbtTip: 'Ketika penulis memaparkan serangkaian bukti kuantitatif dari lembaga bereputasi untuk mendukung satu klaim sehat tanpa kontra-argumen berarti, sikapnya mengarah pada persuasive/supportive.'
    }
  },
  {
    id: 16,
    number: 16,
    groupId: 'group-3',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'What specifically happens to someone who consumes more than 200 grams of fermented vegetables each week?',
    options: [
      { key: 'A', text: 'They automatically eliminate all risk of arterial and colon illness.' },
      { key: 'B', text: 'Their weekly intake of dietary cholesterol drops to zero.' },
      { key: 'C', text: 'Their gut barrier becomes more vulnerable to digestive strain.' },
      { key: 'D', text: 'Their risk of gut-barrier permeability is reduced by 24%.' },
      { key: 'E', text: 'Their consumption yields no measurable benefit for immune defenses.' }
    ],
    correctAnswer: 'D',
    irt: { a: 1.08, b: -0.82, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan merujuk pada informasi kuantitatif spesifik pada Text 3 Paragraf 4.',
        'Kalimat eksplisit dalam teks menyatakan: “Consuming more than 200 grams of fermented vegetables weekly lowers the risk of gut-barrier permeability, showing a 24% reduced risk.”',
        'Pilihan D merupakan pernyataan ulang langsung dari fakta tersebut. Pilihan A dan B membuat klaim absolut yang tidak didukung teks (“all risk”, “drops to zero”), sedangkan pilihan C dan E membalik makna kalimat.'
      ],
      fastGacor: [
        'Pindai angka “200 grams” di Paragraf 4.',
        'Baca ekor kalimatnya: “lowers the risk of gut-barrier permeability, showing a 24% reduced risk”.',
        'Cocok langsung dengan D!'
      ],
      snbtTip: 'Waspadai distraktor dengan kata absolut seperti “automatically”, “all”, atau “zero” ketika bacaan hanya menyebut persentase penurunan risiko.'
    }
  },
  {
    id: 17,
    number: 17,
    groupId: 'group-3',
    competency: 'Specific Information',
    difficultyLabel: 'Dasar',
    prompt: 'Fermented dairy increases the microbial diversity of healthy volunteers’ guts ...',
    options: [
      { key: 'A', text: 'if it is boiled at high temperatures before drinking' },
      { key: 'B', text: 'if it is sweetened heavily with refined cane sugar' },
      { key: 'C', text: 'if it is stored and served unheated' },
      { key: 'D', text: 'if it is consumed only once a month alongside miso' },
      { key: 'E', text: 'if it is pasteurized repeatedly to remove bacteria' }
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: -0.7, c: 0.2 },
    explanation: {
      formal: [
        'Soal merujuk pada eksperimen Dr. Samuel Grant di Paragraf 3 mengenai konsumsi kefir oleh 24 relawan sehat.',
        'Kalimat terakhir paragraf tersebut menyebutkan secara tepat: “Notably, their microbial diversity increased significantly when the kefir was stored and served unheated, leaving the live bacterial cultures intact.”',
        'Dengan demikian, kondisi yang memenuhi peningkatan keragaman mikroba adalah penyimpanan dan penyajian tanpa pemanasan (pilihan C). Pilihan A, B, D, dan E bertentangan dengan detail percobaan (unsweetened, twice daily, unheated).'
      ],
      fastGacor: [
        'Scan kata kunci “microbial diversity” di Paragraf 3.',
        'Temukan klausa syarat tepat sesudahnya: “when the kefir was stored and served unheated”.',
        'Langsung klik C!'
      ],
      snbtTip: 'Soal berbentuk kalimat rumpang berkondisi (“... if it is ...”) hampir selalu memarafrasakan klausa “when / after / provided that” dalam teks.'
    }
  },
  {
    id: 18,
    number: 18,
    groupId: 'group-3',
    competency: 'Causal Reasoning',
    difficultyLabel: 'Menengah',
    prompt: 'Why does the author state that fermented dairy lowers metabolic vulnerability? Because ...',
    options: [
      { key: 'A', text: 'short-chain fatty acids produced during fermentation help reinforce the intestinal lining' },
      { key: 'B', text: 'the Nordic study concealed its clinical findings from public review' },
      { key: 'C', text: 'fermented vegetables eliminate the need for balanced nutrition' },
      { key: 'D', text: 'boiling kefir multiplies inflammatory markers in healthy adults' },
      { key: 'E', text: 'dairy beverages cause sharp insulin spikes after each meal' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.28, b: -0.15, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan menguji hubungan sebab-akibat langsung mengenai alasan produk susu fermentasi menurunkan kerentanan metabolik.',
        'Pada Paragraf 3 tertulis: “More recent work... indicates that fermented dairy lowers metabolic vulnerability. Short-chain fatty acids generated during fermentation help reinforce the intestinal lining, lowering the likelihood of erratic insulin responses and related metabolic strain.”',
        'Pilihan A tepat menjelaskan mekanisme biologis yang menjadi dasar pernyataan penulis. Pilihan B, C, D, dan E tidak akurat atau tidak disebutkan sebagai penyebab.'
      ],
      fastGacor: [
        'Lacak kalimat “fermented dairy lowers metabolic vulnerability” di Paragraf 3.',
        'Kalimat berikutnya selalu menjelaskan alasannya: “Short-chain fatty acids... help reinforce the intestinal lining”.',
        'Hubungan sebab-akibat paling jernih: A!'
      ],
      snbtTip: 'Pada paragraf sains, kalimat tepat setelah klaim utama sering berfungsi sebagai penjelasan mekanisme (“why/how”) meski tanpa kata hubung “because”.'
    }
  },
  {
    id: 19,
    number: 19,
    groupId: 'group-3',
    competency: 'Conclusion & Synthesis',
    difficultyLabel: 'Tinggi',
    prompt: 'It can be concluded from the passage that people who consistently consume fermented foods in moderation ...',
    options: [
      { key: 'A', text: 'tend to build stronger defense against several chronic and inflammatory conditions' },
      { key: 'B', text: 'experience the exact same health outcomes as people who avoid fermentation entirely' },
      { key: 'C', text: 'cannot obtain any digestive benefit from yogurt or miso broth' },
      { key: 'D', text: 'become permanently immune to every form of colon disorder' },
      { key: 'E', text: 'face dramatically higher risks of low-grade arterial inflammation' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.5, b: 0.68, c: 0.2 },
    explanation: {
      formal: [
        'Kesimpulan yang sah harus mencerminkan kecenderungan data dari seluruh paragraf tanpa menggunakan bahasa absolut.',
        'Teks menampilkan bahwa konsumsi rutin makanan fermentasi berkaitan dengan penurunan penanda inflamasi (19%), peningkatan ketahanan metabolik, penurunan risiko permeabilitas usus (24%), serta dukungan keseimbangan kolesterol dan imunitas.',
        'Pilihan A menggunakan hedging ilmiah yang tepat (“tend to build stronger defense against several...”), sedangkan D terlalu absolut (“permanently immune to every form”), dan B, C, serta E bertentangan dengan bukti bacaan.'
      ],
      fastGacor: [
        'Cari kalimat bersikap ilmiah dan proporsional (“tend to”, “several”, “may”).',
        'Coret ekstrem (“permanently immune to every”) dan coret pernyataan berlawanan (B, C, E).',
        'Sisa pilihan paling elegan & akurat: A!'
      ],
      snbtTip: 'Dalam soal inferensi/kesimpulan akademik, jawaban benar hampir selalu menggunakan kata pelunak seperti “tend to”, “may”, atau “some/several”.'
    }
  },
  {
    id: 20,
    number: 20,
    groupId: 'group-3',
    competency: 'Target Audience',
    difficultyLabel: 'Menengah',
    prompt: 'Which group of readers can take the most direct positive value from this passage?',
    options: [
      { key: 'A', text: 'Everyday readers and consumers of fermented foods' },
      { key: 'B', text: 'Gastrointestinal surgeons preparing operating rooms' },
      { key: 'C', text: 'Industrial food-packaging engineers' },
      { key: 'D', text: 'People strictly avoiding all fermented ingredients for allergies' },
      { key: 'E', text: 'Historians studying ancient agricultural tools' }
    ],
    correctAnswer: 'A',
    irt: { a: 1.18, b: -0.55, c: 0.2 },
    explanation: {
      formal: [
        'Pertanyaan mengidentifikasi sasaran pembaca yang paling langsung memperoleh manfaat dari keseluruhan isi bacaan.',
        'Artikel ini ditulis dalam bahasa kesehatan populer (merujuk sumber seperti HealthLine Digest dan The Daily Science) serta memberikan saran praktis harian seperti porsi mingguan sayur fermentasi, penyajian kefir tanpa dipanaskan, serta dua porsi yogurt atau sup miso.',
        'Oleh karena itu, pembaca umum yang mengonsumsi atau tertarik memasukkan makanan fermentasi ke dalam menu harian (pilihan A) adalah kelompok yang paling relevan.',
        'Pilihan B, C, dan E bersifat terlalu teknis/spesialis di luar ruang lingkup artikel, sementara pilihan D tidak relevan dengan anjuran konsumsi.'
      ],
      fastGacor: [
        'Cek gaya bahasa teks: artikel populer ringan (bukan jurnal bedah teknis atau manual mesin pabrik).',
        'Isinya tips konsumsi harian (plain yogurt, miso broth, 200g veggies, unheated kefir) → buat siapa? Konsumen sehari-hari!',
        'Eliminasi profesi super spesifik (surgeons, engineers, historians). Gas pilih A!'
      ],
      snbtTip: 'Target audience selalu ditentukan oleh tingkat keteknisan kosakata dan jenis tindakan yang bisa langsung dilakukan pembaca setelah membaca.'
    }
  }
];

export function getGroupById(groupId: string): StimulusGroup {
  return STIMULUS_GROUPS.find((g) => g.id === groupId) ?? STIMULUS_GROUPS[0];
}

export function getQuestionByNumber(num: number): QuestionItem {
  return QUESTIONS.find((q) => q.number === num) ?? QUESTIONS[0];
}
