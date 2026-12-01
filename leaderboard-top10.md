# Leaderboard — post-x-the-agent-builds-a-game-from-20261201-0800
# "The agent builds a game from one prompt" — $100, top 50 berbagi hadiah
# Ditulis: 2026-11-30 (PRE-OPENING, bounty buka 1 Des 2026 15:00 WIB)
# Sumber mentah: prev-round-leaderboard.json (ronde 22 Nov, 1.170 entri, final),
#   requirements-20261201.json, detail-20261201.json, RULES.txt (kit baru, dibaca penuh)

## Status papan bounty BARU: KOSONG (pre-opening)
- `submissionCount: 0`, `status: open`, `acceptingSubmissions: false` sampai
  `opensAt: 2026-12-01T08:00:00Z` (= 1 Des 2026 15:00 WIB).
- Deadline: `2026-12-02T08:00:00Z` (= 2 Des 2026 15:00 WIB). Jendela HANYA 24 jam.
- `submission_rule: Force_Last` — submit baru menimpa entry lama.
- rank_key: **score**. tie_break: seri skor → lebih banyak views (counted),
  lalu submit lebih awal.
- Entry GRATIS (entryFeeUsd null, entryFeesUsd "0.00"). Escrow $100 USDC terkunci
  (65bZth4w4NvnrcYHgJmSUzRpeqJdiXzK4LynSfSHjD8e). Result due 2026-12-16T14:00:00Z.

## Rumus skor — BERUBAH dari ronde sebelumnya (baca ini dulu)
- `score = counted_views + 10 × (likes + reposts + quotes + replies)`
- **Views cap BARU:** `counted_views = min(views, 100 + 100×likes + 100×replies)`.
  Repost/quote tetap +10 tapi TIDAK membuka views (paling gampang dibeli).
- Artinya: **1 like ≈ 1 reply ≈ +110 poin** (100 views terbuka + 10 langsung),
  1 repost/quote = +10. Views mentah tanpa engagement hampir tidak bernilai:
  post 30.000 views + 6 like/reply hanya dihitung 700 views (contoh RULES.txt).
- Pembacaan: house membaca via FxTwitter saat submit, lalu tiap ≤15 menit selama
  entries buka (dev board, proyeksi), dan SEKALI setelah deadline — skor final
  HANYA dari pembacaan deadline itu.

## Ukuran heat / cut
- **Tidak ada heat/judge — ini bounty VIEW-BASED.** Cut = top 50 berbagi hadiah:
  #1 $20, #2 $11, #3 $7, #4 $5, #5 $3, #6–14 $2, #15–50 $1.
- Satu tempat per entrant. Post harus tetap publik sampai hasil keluar.

## Ambang #50 — dari ronde sebelumnya, DIHITUNG ULANG dengan rumus baru
Ronde 22 Nov 2026 (48 jam, $20, top 10 dibayar, 1.170 entri valid, final):
skor ASLI ronde itu memakai rumus lama (views penuh). Di bawah ini skor yang
SAMA dihitung ulang dengan rumus baru, dari engagement deadline tiap entri
(sumber: prev-round-leaderboard.json, `entry_link_engagement.deadline`).

| Rank (rumus baru) | Skor | Entry | Views / Likes / Replies / Reposts |
|---|---|---|---|
| #1 | 8.694 | Neon Dodge | 7.544 / 44 / 37 / 20 |
| #2 | 6.429 | ORB RUSH | 1.539 / 378 / 27 / 84 |
| #3 | 4.980 | Fresh Resonator | 9.324 / 24 / 20 / 1 |
| #4 | 3.090 | NEON LEAP | 4.634 / 17 / 10 / 1 |
| #5 | 2.820 | PUERTO ALBA HEAT | 5.899 / 7 / 16 / 5 |
| #10 | 1.494 | Rooftop Cat | 514 / 79 / 17 / 2 |
| **#50** | **210** | DODGE! | 551 / 1 / 0 / 0 (cap views 200 + 10) |
| #100 | 100 | COMET RUSH | 80 / 2 / 0 / 0 |

- Dua outlier views ronde lama RUNTUH di rumus baru: #1 lama STAR CATCHER
  17.587 (9.363 views, 1 like, 1 reply) → ~330; #2 lama 17.274 (14.156 views,
  2 likes, 1 reply) → ~450. **Views tanpa engagement sudah mati.**
- Median skor ronde lama: 11,5. Hanya 103/1.170 entri ≥100; 36 entri skor 0.
- **Ambang #50 ronde baru — perkiraan:**
  - LANTAI: **210** (angka #50 ronde lama dihitung ulang rumus baru).
  - TARGET REALISTIS: **400–600** — hadiah 5× lipat ($100 vs $20) dan 5× tempat
    bayar (50 vs 10) akan menarik field lebih besar dan lebih agresif; jendela
    hanya 24 jam (vs 48 jam) sehingga promosi awal makin menentukan.
  - STRETCH: 1.000+ (setara #10–#20 ronde lama).
- Terjemahan target ke engagement (views harus ≥ angka counted):
  - Skor ~270: ~150 views + 5 likes + 5 replies + 2 reposts.
  - Skor ~500: ~300 views + 10 likes + 5 replies + 5 reposts.
  - Skor ~600: ~300 views + 20 likes + 10 replies.
  - Tanpa likes/replies, views mentah berapapun mentok di skor 100 + 10×reposts.

## Entry KITA di ronde sebelumnya (jangan salah baca!)
- **Kita (handle dftaufiq-2): rank #416, skor 19** — STAR DASH, post
  https://x.com/dftaufiq88/status/2124563669921190311
  (deadline: 9 views, 0 likes, 1 reply, 0 reposts). Claim AF-5S1MM-QG07D-DZRM9-3FEJD.
  Ronde lama hanya membayar top 10 — kita jauh dari zona hadiah.
- **BUKAN kita:** STAR DASH lain (handle pidzart, post PidPidz) rank #35 skor 328.
  Nama game yang sama dipakai entrant lain — JANGAN pakai nama STAR DASH lagi.
- Pelajaran ronde lama: video 36 detik bagus + game playable sampai WIN tidak
  cukup — post hanya 9 views karena promosi tidak jalan (Nine Seconds bernasib
  sama: skor 13). Di bounty ini **distribusi adalah produknya**.

## Angle-angle ramai di ronde sebelumnya (top 50, dari judul)
- **Neon mendominasi: 14/50 judul mengandung "neon"**; star 9, dodge 7,
  snake 5, cat 5. Game arcade neon (dodge/catcher/snake) adalah genre default
  lapangan — ramai, tapi terbukti menarik engagement.
- Pemimpin engagement (bukan views): Neon Dodge (44 likes + 37 replies),
  ORB RUSH (378 likes — outlier akun besar/viral), Fresh Resonator,
  NEON LEAP, PUERTO ALBA HEAT (nama khas + 16 replies).
- Pola judul top: nama game khas + "one prompt" ("Neon Dodge", "ORB RUSH",
  "Rooftop Cat", "PUERTO ALBA HEAT"). Judul generik "The agent builds a game
  from one prompt" (tanpa nama game) tetap masuk #10–11 lewat views — tapi
  itu jalur yang SUDAH DITUTUP rumus baru.
- Implikasi konsep: tetap di genre arcade neon yang terbukti, tapi dengan
  **satu mekanik yang gampang diringkas satu frasa + nama khas** (bukan
  "collect stars, dodge rocks" yang generik). Lihat concept.md.

## Target konkret (build agent)
- Posting + submit dalam **1–2 jam pertama setelah buka** (15:00 WIB):
  setiap jam = jam pengumpulan engagement; jendela hanya 24 jam.
  View-based = satu-satunya tipe di mana kecepatan submit bernilai penuh.
  (Larangan submit <30 menit HANYA untuk bounty besar judge-based — TIDAK
  berlaku di sini; tapi JANGAN submit sebelum video terverifikasi frame demi
  frame, karena teks post TIDAK bisa diedit — post salah hanya bisa diperbaiki
  dengan post BARU + resubmit Force_Last.)
- Target skor: **≥500** (aman di atas lantai #50 = 210), stretch 1.000+.
- Target engagement: ≥10 likes + ≥5 replies + ~300 views dalam 24 jam.
  Replies/likes adalah mata uangnya — views saja tidak cukup.

## Rencana promosi (dijalankan koordinator/main agent + Dias, hari yang sama)
1. Posting utama dari @dftaufiq88 (akun publik) dengan video native + teks
   berisi bounty link, @makefunai, dan play code (diambil SETELAH buka).
2. ⚠️ **DILARANG: Dias membalas post-nya sendiri / repost dari akun yang
   ia kendalikan / engagement pod.** RULES.txt §Disqualification menyebut
   eksplisit: "the entrant's own replies under the post" dan engagement dari
   "accounts the entrant controls or coordinates (sock accounts, ...,
   engagement pods)" = DISKUALIFIKASI. Rencana lama "reply ke post sendiri
   dengan link referral" TIDAK BOLEH dipakai di bounty ini.
3. Promosi yang aman: bagikan LINK post (bukan aksi engagement) ke komunitas
   yang relevan (make.fun, AI agent builders, indie game) — tanpa membeli
   views/interaksi; biarkan penonton asli yang like/reply. Video harus
   cukup menarik untuk earned engagement: hook 3 detik pertama + gameplay
   yang terbaca + nama game yang gampang diingat.
4. Pantau skor + ambang tiap beberapa jam sampai tutup (2 Des 15:00 WIB).
   Bila gap ke #50 sudah tidak terjangkau, hentikan promosi.
5. Post harus tetap publik sampai hasil keluar (due 16 Des 2026); jangan hapus.
6. Klaim: semua tempat bayar ≥$1 — klaim bila menang (aturan Dias: klaim
   hanya bila ≥$1; biaya klaim ~0,0032 SOL ≈ $0,45). Jendela klaim 30 hari
   setelah hasil claimable.

## Catatan kualitas (view-based — bukan judge)
- Video harus jelas: prompt → agen bekerja (footage ASLI proses build) →
  game jadi dan berjalan → end card referral make.fun 16:9 dengan kode
  bqc0tvks terketik di field. End card diambil dari press pack
  (https://make.fun/press/manifest.json) saat build, dipakai apa adanya,
  TIDAK digambar ulang/dipotong/di-recolour.
- Game harus NYATA dan playable sampai tamat (menang/kalah) — mainkan
  (playtest otomatis) sebelum selesai. Satu frame gameplay harus
  menceritakan gamenya.
- Hindari framing klaim uang/get-rich-quick (video humans-03 ditangguhkan
  TikTok sebagai "konten menyesatkan"); klaim dilembutkan, label konten AI
  dinyalakan. Jangan kejar biaya build sebagai proksi kualitas.
