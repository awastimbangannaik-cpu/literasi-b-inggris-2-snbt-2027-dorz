export const COVER_QUOTE =
  'Dream big, read fast, and remember: SNBT passages do not bite, they just test who stays calm.';

export const RESULTS_QUOTE =
  'Skor hari ini adalah peta jalan, bukan vonis akhir. Upgrade strategi, gas terus sampai lulus SNBT 2027!';

/**
 * 20 completely unique bilingual motivational quotes—one for each question number (1–20).
 * No repeats across any slide.
 */
export const QUESTION_QUOTES: Record<number, string> = {
  1: 'Jangan takut reading panjang. Takutlah kalau waktu habis sebelum kamu menemukan masalah utamanya!',
  2: 'Vocabulary sulit itu seperti gebetan misterius: lihat konteks di sekitarnya biar nggak salah paham.',
  3: 'Focus on the evidence, not the noise. Satu detail kecil bisa jadi penentu kursi PTN impianmu!',
  4: 'Jangan asal pilih yang paling panjang. Jawaban benar itu yang paling nyambung, bukan yang paling cerewet.',
  5: 'Read smart, click sharp! Orang yang teliti membaca langkah detail selalu unggul satu langkah.',
  6: 'Your future is brighter than your browser screen at midnight—keep decoding the author’s purpose!',
  7: 'Beda tipis antara peduli dan panik. Sama kayak SNBT: tenang sedikit, akurasi naik drastis!',
  8: 'Bukti nyata mengalahkan asumsi. Find the person who brings facts, not just vibes!',
  9: 'Dua teks sekaligus? Santai, anggep aja lagi baca dua chat teman yang sebenarnya lagi bahas topik sama.',
  10: 'Restatement is just a glow-up for sentences: beda baju, tapi inti pesannya tetap sama persis!',
  11: 'Belajar sekarang, healing setelah pengumuman SNBT! Stay locked in on why the author wrote Text 2.',
  12: 'Main idea itu ibarat judul berita yang paling pas—tidak terlalu sempit, tidak terlalu halu.',
  13: 'Mindset juara: kenali sikap penulis dari pilihan kata kuatnya, jangan cuma dari perasaanmu sendiri.',
  14: 'Two passages, one sharp brain. Combine the dots and claim your well-earned point!',
  15: 'Jangan menyerah. Bahkan teks ilmiah soal bakteri baik pun bisa kamu taklukkan dengan logika dingin!',
  16: 'Angka dan satuan di soal itu harta karun. Jangan sampai tertipu persen yang kelihatan mirip!',
  17: 'Good things take time—and good comprehension checks every conditional word like "if" and "when".',
  18: 'When the question asks "why", hunt for the bridge word: because, stems from, or helps!',
  19: 'Kesimpulan yang keren itu nggak berlebihan. Hindari kata ekstrem seperti "always" atau "never" tanpa bukti!',
  20: 'Last question, full swagger! Finish strong today so your future self sends you a thank-you note.'
};

export function getSlideQuote(screen: 'cover' | 'results' | 'practice', questionNumber: number): string {
  if (screen === 'cover') return COVER_QUOTE;
  if (screen === 'results') return RESULTS_QUOTE;
  return QUESTION_QUOTES[questionNumber] ?? COVER_QUOTE;
}
