import type { Question, QuestionGroup } from '../types';

export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: 'teks-1',
    label: 'Teks 1',
    shortLabel: 'Teks 1 · Padang Lamun',
    rangeLabel: 'Soal 1 s.d. 5',
    questionNumbers: [1, 2, 3, 4, 5],
    motivation:
      'Otak boleh panas membedah padang lamun, tapi jangan sampai semangat ikut tenggelam di perairan dangkal!',
    stimulus: {
      kind: 'passage',
      title: 'Teks 1',
      instruction:
        'Bacalah wacana berikut dengan saksama untuk menjawab soal nomor 1 sampai dengan 5.',
      sourceNote: 'Wacana orisinal adaptasi isu ekologi pesisir Nusantara untuk simulasi HOTS SNBT 2027.',
      paragraphs: [
        {
          sentences: [
            {
              num: 1,
              text: 'Padang lamun (Thalassia hemprichii) di perairan dangkal Nusantara merupakan salah satu ekosistem pesisir yang paling vital sekaligus rentan terhadap tekanan antropogenik.',
            },
            {
              num: 2,
              text: 'Berdasarkan kajian lembaga kelautan regional, lebih dari 40% luasan lamun di wilayah timur telah mengalami penurunan kerapatan tutupan dalam dua dekade terakhir akibat sedimentasi dan pencemaran nutrien.',
            },
            {
              num: 3,
              text: 'Akibatnya, populasi dugong serta stok ikan juvenil di perairan dangkal ikut menyusut karena kehilangan pasokan biomassa pakan sekaligus ruang berlindung.',
            },
            {
              num: 4,
              text: 'Di sisi lain, lonjakan tarif sewa kapal wisata bahari di kawasan terumbu karang kerap dikeluhkan pelaku usaha kecil karena biaya bahan bakar terus membengkak.',
            },
            {
              num: 5,
              text: 'Bahkan, kemampuan padang lamun menyerap karbon biru (blue carbon) melampaui hutan tropis daratan apabila dihitung per satuan luas dalam jangka panjang.',
            },
            {
              num: 6,
              text: 'Penyusutan kawasan lamun tersebut dipicu oleh pengerukan jalur pelayaran, buangan limbah nutrien yang meningkat, mereklamasi garis pantai, dan jangkar kapal yang merusak dasar perairan.',
            },
            {
              num: 7,
              text: 'Padahal, berdasarkan sejumlah laporan teknis, ekosistem lamun sendiri juga berperan buat meredam energi gelombang sehingga laju abrasi pantai bisa ditekan.',
            },
            {
              num: 8,
              text: 'Oleh karena itu, perlindungan padang lamun menuntut integrasi zonasi maritim yang tegas sebelum degradasi ekologisnya mencapai titik tak terpulihkan.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'teks-2',
    label: 'Teks 2',
    shortLabel: 'Teks 2 · Kuliner Warisan',
    rangeLabel: 'Soal 6 s.d. 10',
    questionNumbers: [6, 7, 8, 9, 10],
    motivation:
      'Makanan tradisional saja butuh resep presisi—apalagi pola kalimat SNBT, salah takar dikit bisa terkecoh pengecoh!',
    stimulus: {
      kind: 'passage',
      title: 'Teks 2',
      instruction:
        'Bacalah wacana berikut dengan saksama untuk menjawab soal nomor 6 sampai dengan 10.',
      sourceNote: 'Wacana orisinal bertema diplomasi gastronomi dan warisan budaya takbenda.',
      paragraphs: [
        {
          sentences: [
            {
              num: 1,
              text: 'Pada konferensi pangan dunia tahun 2022, sejumlah negara kepulauan menyepakati perlindungan rempah asli sebagai aset budaya takbenda.',
            },
            {
              num: 2,
              text: 'Kesepakatan itu merujuk pada keprihatinan atas punahnya puluhan varietas bumbu endemik akibat seragamisasi pangan industri global.',
            },
            {
              num: 3,
              text: 'Langkah inilah yang kelak menjadi benteng pertama bagi keberlangsungan identitas rasa masyarakat lokal.',
            },
          ],
        },
        {
          sentences: [
            {
              num: 4,
              text: 'Di tingkat domestik, Nusantara memiliki kekayaan racikan bumbu tradisional terlengkap di kawasan Asia Tenggara.',
            },
            {
              num: 5,
              text: 'Sebagian kalangan masih menyamakan begitu saja makanan tradisional dengan kuliner warisan tanpa menelusuri proses kulturalnya.',
            },
            {
              num: 6,
              text: 'Secara konseptual, makanan tradisional lebih menekankan ketersediaan bahan pangan lokal dan teknik olah sederhana yang lazim ditemui sehari-hari.',
            },
            {
              num: 7,
              text: 'Sebaliknya, kuliner warisan kerap dinisbatkan pada sajian seremonial lintas generasi yang mengikat nilai sejarah, simbol adat, serta struktur sosial suatu komunitas.',
            },
            {
              num: 8,
              text: 'Tanpa pembedaan yang cermat, upaya pelestarian kuliner daerah hanya akan mengejar popularitas pasar sembari melucuti makna budaya di baliknya.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'teks-3',
    label: 'Teks 3',
    shortLabel: 'Teks 3 · Navigasi Bahari',
    rangeLabel: 'Soal 11 s.d. 15',
    questionNumbers: [11, 12, 13, 14, 15],
    motivation:
      'Pelaut kuno saja bisa menembus samudra lewat rasi bintang, masa kamu goyah gara-gara satu soal isian singkat?',
    stimulus: {
      kind: 'passage',
      title: 'Teks 3',
      instruction:
        'Bacalah wacana berikut dengan saksama untuk menjawab soal nomor 11 sampai dengan 15.',
      sourceNote: 'Wacana orisinal mengenai sejarah navigasi astronomis Nusantara dan batas teknologi modern.',
      paragraphs: [
        {
          sentences: [
            {
              num: 1,
              text: 'Bagaimana pelaut Nusantara ratusan tahun silam mampu melintasi samudra terbuka tanpa peta digital maupun jaringan satelit?',
            },
            {
              num: 2,
              text: 'Ketajaman membaca rasi bintang dan pola gelombang barangkali menjadi jawaban pertama Anda.',
            },
            {
              num: 3,
              text: 'Dugaan tersebut beralasan karena berbagai catatan pelayaran kuno menyingkap kecakapan luar biasa navigator maritim dalam menafsirkan isyarat alam.',
            },
            {
              num: 4,
              text: 'Di era mutakhir, kemunculan lompatan mendasar dalam teknologi kompas gyro dan satelit memungkinkan titik koordinat kapal dipetakan hingga hitungan meter.',
            },
            {
              num: 5,
              text: 'Namun, meskipun akurasi perangkat modern nyaris sempurna, pengetahuan pelayaran masa lampau tidak pernah sepenuhnya kehilangan peran.',
            },
            {
              num: 6,
              text: 'Sebelum kompas modern dikenal luas, pewarisan pengetahuan bahari dari satu generasi ke generasi berikutnya berlangsung melalui praktik layar langsung di laut lepas.',
            },
            {
              num: 7,
              text: 'Para nakhoda berpengalaman mengajarkan pengamatan arah arus, perubahan warna air, dan posisi benda langit kepada awak muda selama bertahun-tahun.',
            },
            {
              num: 8,
              text: 'Selain melatih kepekaan indrawi, proses magang tersebut turut menanamkan etika kehati-hatian terhadap siklus musim.',
            },
            {
              num: 9,
              text: 'Pola transmisi pengetahuan semacam itu ternyata masih dapat dijumpai pada sebagian masyarakat bahari di kawasan timur Indonesia.',
            },
            {
              num: 10,
              text: 'Bagi mereka, menghafal tanda-tanda alam bukan sekadar tradisi, melainkan mekanisme bertahan hidup ketika layar mulai meninggalkan garis pantai.',
            },
            {
              num: 11,
              text: 'Kemampuan itulah yang membedakan navigator berpengalaman dari pelayar amatir yang sepenuhnya menggantungkan arah pada layar instrumen.',
            },
          ],
        },
        {
          sentences: [
            {
              num: 12,
              text: 'Hanya saja, ketergantungan mutlak pada tradisi lisan dan hafalan alam memiliki keterbatasan serius.',
            },
            {
              num: 13,
              text: 'Kelemahan pokoknya terletak pada rentannya informasi yang akurat memudar ketika terjadi jeda regenerasi antarawak kapal.',
            },
            {
              num: 14,
              text: 'Sedikit banyak, rincian rute atau pola arus lokal berisiko hilang tanpa dokumentasi tertulis yang sistematis.',
            },
            {
              num: 15,
              text: 'Peluang terjadinya distorsi penafsiran cuaca juga cukup rawan apabila pengamat kurang terlatih mengaitkan beberapa indikator sekaligus.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'teks-4',
    label: 'Teks 4',
    shortLabel: 'Teks 4 · Anyaman Nusantara',
    rangeLabel: 'Soal 16 s.d. 19',
    questionNumbers: [16, 17, 18, 19],
    motivation:
      'Menyelesaikan soal SNBT itu mirip menganyam rotan: butuh tenang, telaten, dan jangan buru-buru mengklik sebelum yakin!',
    stimulus: {
      kind: 'passage',
      title: 'Teks 4',
      instruction:
        'Bacalah wacana berikut dengan saksama untuk menjawab soal nomor 16 sampai dengan 19.',
      sourceNote: 'Wacana orisinal tentang sejarah, teknik, dan fungsi kultural anyaman pandan serta rotan.',
      paragraphs: [
        {
          sentences: [
            {
              num: 1,
              text: 'Kerajinan anyaman daun pandan dan rotan tidak hanya dikenal di Indonesia, tetapi juga mengakar kuat di wilayah Asia Tenggara.',
            },
            {
              num: 2,
              text: 'Tradisi menganyam tersebut berkembang luas dalam kehidupan masyarakat pesisir dan pedalaman di Malaysia, Filipina, Thailand, hingga Vietnam.',
            },
            {
              num: 3,
              text: 'Di Nusantara, bukti arkeologis dan relief candi menyingkap bahwa teknik anyaman telah tumbuh sejak abad ke-9 untuk kebutuhan rumah tangga maupun upacara adat.',
            },
            {
              num: 4,
              text: 'Sejumlah sejarawan mencatat bahwa pengrajin di kawasan pesisir timur Sumatra dan Kalimantan Selatan mengembangkan pola anyaman berteknik ganda yang tahan lembap.',
            },
            {
              num: 5,
              text: 'Dalam arsip dagang awal abad ke-19, tikar anyaman halus bahkan menjadi komoditas barter yang dihargai tinggi oleh pelaut lintas selat.',
            },
          ],
        },
        {
          sentences: [
            {
              num: 6,
              text: 'Bahan utama anyaman dipilih dari serat alami yang lentur, seperti daun pandan duri, rotan manau, atau bambu apus.',
            },
            {
              num: 7,
              text: 'Secara visual, pola anyaman umumnya membentuk motif silang, mata walik, ataupun geometris belah ketupat yang presisi.',
            },
            {
              num: 8,
              text: 'Selain dimanfaatkan sebagai alas duduk dan wadah penyimpanan hasil panen, anyaman turut diolah menjadi pelindung dinding serta penutup kepala petani.',
            },
            {
              num: 9,
              text: 'Pengerjaan anyaman [...] mengandalkan kejelian tangan pengrajin sebelum akhirnya sebagian tahap pemotongan bahan mulai [...] menggunakan alat mekanis sederhana.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'kode-20',
    label: 'Bahasa Kode',
    shortLabel: 'Soal 20 · Dekoding',
    rangeLabel: 'Soal 20',
    questionNumbers: [20],
    motivation:
      'Satu soal terakhir! Kalau kode rahasia ini berhasil kamu pecahkan, artinya logika kamu sudah resmi naik kelas ke mode gacor!',
    stimulus: {
      kind: 'code_table',
      title: 'Sistem Kode Bahasa Buatan',
      instruction:
        'Amati tabel pasangan kode dan padanan kalimat berikut untuk menjawab soal nomor 20.',
      sourceNote: 'Stimulus penalaran dekoding morfosintaksis terstruktur untuk simulasi SNBT 2027.',
      entries: [
        { code: '729', meaning: 'Analis menguji hipotesis' },
        { code: '724', meaning: 'Peneliti menguji hipotesis' },
        { code: '529', meaning: 'Analis membaca hipotesis' },
        { code: '584', meaning: 'Peneliti membaca dokumen' },
      ],
    },
  },
];

export const QUESTIONS: Question[] = [
  // ===================== KELOMPOK 1: TEKS 1 (1–5) =====================
  {
    id: 1,
    number: 1,
    groupId: 'teks-1',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'koherensi_kalimat',
    competencyLabel: 'Koherensi & Gagasan Paragraf',
    prompt:
      'Apabila keutuhan gagasan paragraf diuji berdasarkan kesatuan fokus utamanya, kalimat yang menyimpang dan merusak kepaduan teks tersebut terdapat pada …',
    options: [
      { key: 'A', text: 'kalimat (2)' },
      { key: 'B', text: 'kalimat (3)' },
      { key: 'C', text: 'kalimat (5)' },
      { key: 'D', text: 'kalimat (4)' },
      { key: 'E', text: 'kalimat (6)' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.25, b: 0.15, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'D. kalimat (4)',
      formal: {
        alasanBenar:
          'Kalimat (4) membahas keluhan pelaku usaha kecil atas lonjakan tarif sewa kapal wisata bahari dan biaya bahan bakar di kawasan terumbu karang. Topik tersebut keluar dari gagasan utama paragraf yang berfokus pada urgensi ekologis, degradasi, penyebab penyusutan, dan perlindungan padang lamun.',
        analisisStimulus:
          'Seluruh kalimat selain kalimat (4) memiliki rantai referensi langsung ke "padang lamun": (1) memperkenalkan vitalitas dan kerentanannya, (2) menyajikan data penurunannya, (3) menunjukkan dampak ekologisnya pada dugong dan ikan juvenil, (5) menegaskan peran penyerapan karbon biru, (6) memetakan pemicu penyusutan, (7) menambahkan fungsi peredam abrasi, dan (8) menutup dengan simpulan perlindungan zonasi.',
        langkahPenalaran: [
          'Identifikasi topik inti paragraf dari kalimat (1) dan kalimat simpulan (8): fungsi ekologis dan ancaman kerusakan padang lamun.',
          'Lacak keterkaitan tematik setiap kalimat dari (2) hingga (7) terhadap fokus "padang lamun".',
          'Temukan kalimat (4) yang tiba-tiba mengalihkan objek ke "terumbu karang" dan isu ekonomi mikro "tarif sewa kapal & BBM".',
          'Uji penghapusan kalimat (4): hubungan antara kalimat (3) dan (5) justru menjadi jauh lebih mulus dan padu.',
        ],
        evaluasiOpsiLain: [
          'A. kalimat (2) padu karena memuat data empiris penurunan luasan lamun sebagai bukti klaim kerentanan di kalimat (1).',
          'B. kalimat (3) padu karena menjelaskan akibat ekologis langsung dari penyusutan lamun pada kalimat (2).',
          'C. kalimat (5) padu karena memperkuat alasan mengapa kerusakan lamun berbahaya (hilangnya kapasitas karbon biru).',
          'E. kalimat (6) padu karena menjabarkan faktor pemicu penyusutan yang menjadi dasar solusi zonasi pada kalimat (8).',
        ],
        konsepDiuji: 'Koherensi paragraf dan identifikasi kalimat sumbang tersamar (distraktor bertema serumpun).',
        kesimpulanAkhir:
          'Meskipun kalimat (4) tetap menggunakan latar "pesisir/bahari", inti gagasannya bergeser ke ekonomi wisata terumbu karang sehingga menjadi kalimat tidak padu.',
      },
      caraCepat: {
        kataKunci: ['padang lamun', 'tarif sewa kapal', 'terumbu karang', 'biaya bahan bakar'],
        strategiEliminasi:
          'Coret semua kalimat yang masih menyinggung langsung objek "lamun" atau dampak langsungnya. Kalimat (2), (3), (5), dan (6) langsung gugur karena mengikat kata lamun dan degradasinya.',
        polaPenalaran: 'Uji jembatan: apakah kalimat X masih menjawab "mengapa padang lamun penting/terancam"?',
        trikCepat:
          'Hati-hati dengan jebakan "tema sama (sama-sama laut)". Selalu cek kesamaan SUBJEK/FOKUS, bukan sekadar latar tempat.',
      },
    },
  },
  {
    id: 2,
    number: 2,
    groupId: 'teks-1',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'sintaksis_frasa',
    competencyLabel: 'Struktur Kalimat & Kesejajaran Frasa',
    prompt:
      'Agar memenuhi prinsip kesejajaran bentuk (paralelisme) dan kebakuan kalimat efektif, kelompok kata "pengerukan jalur pelayaran, buangan limbah nutrien yang meningkat, mereklamasi garis pantai, dan jangkar kapal yang merusak dasar perairan" pada kalimat (6) paling tepat disempurnakan menjadi …',
    options: [
      {
        key: 'A',
        text: 'pengerukan jalur pelayaran, peningkatan buangan limbah nutrien, mereklamasi garis pantai, dan perusakan dasar perairan oleh jangkar kapal',
      },
      {
        key: 'B',
        text: 'pengerukan jalur pelayaran, pembuangan limbah nutrien yang meningkat, pengurukan garis pantai, dan jangkar kapal yang merusak dasar perairan',
      },
      {
        key: 'C',
        text: 'pengerukan jalur pelayaran, pembuangan limbah nutrien, pengurukan garis pantai, dan perusakan dasar perairan oleh jangkar kapal',
      },
      {
        key: 'D',
        text: 'mengeruk jalur pelayaran, membuang limbah nutrien, pengurukan garis pantai, dan merusak dasar perairan oleh jangkar kapal',
      },
      {
        key: 'E',
        text: 'pengerukan jalur pelayaran, meningkatnya limbah nutrien, pengurukan garis pantai, dan perusakan dasar perairan oleh jangkar kapal',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.55, b: 0.95, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel:
        'C. pengerukan jalur pelayaran, pembuangan limbah nutrien, pengurukan garis pantai, dan perusakan dasar perairan oleh jangkar kapal',
      formal: {
        alasanBenar:
          'Setelah preposisi agen "oleh" dalam klausa pasif "dipicu oleh ...", seluruh unsur perincian wajib berkelas kata nomina proses yang seragam (peN-an). Pilihan C menyelaraskan keempat unsur menjadi pengerukan, pembuangan, pengurukan, dan perusakan.',
        analisisStimulus:
          'Pada kalimat (6), terdapat ketidaksejajaran: "pengerukan ..." (nomina proses peN-an), "buangan limbah ... yang meningkat" (frasa benda + klausa), "mereklamasi ..." (verba aktif meN-), dan "jangkar kapal yang merusak ..." (frasa benda konkret, bukan tindakan/proses).',
        langkahPenalaran: [
          'Kenali pemicu sintaksis di depan perincian: frasa kerja pasif "dipicu oleh".',
          'Pastikan seluruh elemen perincian sekelas (nomina proses peN-an yang menyatakan penyebab peristiwa).',
          'Ubah "buangan limbah nutrien yang meningkat" → "pembuangan limbah nutrien", "mereklamasi garis pantai" → "pengurukan garis pantai", dan "jangkar kapal yang merusak dasar perairan" → "perusakan dasar perairan oleh jangkar kapal".',
          'Periksa konsistensi keempat kepala frasa: pengerukan, pembuangan, pengurukan, perusakan — seluruhnya nomina berafiks peN-an.',
        ],
        evaluasiOpsiLain: [
          'A salah karena masih menyelipkan verba aktif "mereklamasi" di tengah deretan nomina peN-an.',
          'B salah karena unsur keempat ("jangkar kapal yang merusak ...") tetap berfokus pada benda, bukan proses peN-an.',
          'D salah karena mencampur verba aktif ("mengeruk, membuang, merusak") dengan nomina ("pengurukan"), selain tidak gramatikal setelah kata "oleh".',
          'E salah karena menggunakan "meningkatnya" (pola verba + -nya) yang tidak sejajar dengan pola afiks peN-an pada tiga unsur lainnya.',
        ],
        konsepDiuji: 'Paralelisme morfologis dan keefektifan kalimat pasif berpreposisi "oleh".',
        kesimpulanAkhir:
          'Hanya opsi C yang menjaga keseragaman penuh kelas kata sekaligus konstruksi imbuhan peN-an di keempat unsur perincian.',
      },
      caraCepat: {
        kataKunci: ['dipicu oleh', 'peN-an', 'pengerukan', 'pembuangan', 'pengurukan', 'perusakan'],
        strategiEliminasi:
          'Cek huruf awal/imbuhan tiap unsur: coret A karena ada "mereklamasi", coret D karena ada "mengeruk/membuang", coret B karena ada "jangkar kapal yang...", coret E karena ada "meningkatnya". Tersisa C!',
        polaPenalaran: 'Pola sejajar = X1, X2, X3, dan X4 wajib satu keluarga imbuhan.',
        trikCepat:
          'Setelah kata "oleh", cari opsi yang SEMUA kata intinya memakai pola yang persis sama (di sini seluruhnya berawalan pe-/pem-/peng- dan berakhiran -an).',
      },
    },
  },
  {
    id: 3,
    number: 3,
    groupId: 'teks-1',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'morfologi_diksi',
    competencyLabel: 'Morfologi, Diksi & Ragam Bahasa',
    prompt:
      'Apabila seluruh kalimat dalam teks dievaluasi berdasarkan standar ragam tulis ilmiah-formal, kalimat yang mengandung unsur ragam nonformal adalah kalimat …',
    options: [
      { key: 'A', text: '(2)' },
      { key: 'B', text: '(5)' },
      { key: 'C', text: '(6)' },
      { key: 'D', text: '(8)' },
      { key: 'E', text: '(7)' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.35, b: 0.45, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'E. (7)',
      formal: {
        alasanBenar:
          'Kalimat (7) memuat tiga ciri ragam lisan/nonformal yang cukup halus: pemakaian preposisi lisan "buat" (seharusnya "untuk"), penggunaan kata kerja bantu semi-formal "bisa" (seharusnya "dapat"), serta kata "sendiri" yang bersifat mubazir dalam konteks kalimat ilmiah.',
        analisisStimulus:
          'Berbeda dengan kalimat lainnya yang menggunakan pilihan kata akademis seperti "kajian", "antropogenik", "melampaui", "dipicu oleh", dan "menuntut integrasi", kalimat (7) menyelipkan ungkapan cakapan "... ekosistem lamun sendiri juga berperan buat meredam ... sehingga ... bisa ditekan."',
        langkahPenalaran: [
          'Periksa setiap kalimat pada opsi A–E untuk mencari diksi lisan atau preposisi nonbaku.',
          'Kalimat (2), (5), (6), dan (8) seluruhnya konsisten memakai ragam tulis baku.',
          'Pada kalimat (7), ditemukan kata "buat" sebagai pengganti preposisi "untuk" dan kata "bisa" sebagai padanan lisan "dapat".',
          'Pastikan tidak ada diksi nonformal serupa di kalimat lain (catatan: ketidaksejajaran kalimat 6 merupakan isu sintaksis, bukan diksi cakapan/nonformal).',
        ],
        evaluasiOpsiLain: [
          'A. kalimat (2) baku secara leksikal dan memakai struktur keterangan sumber standar ("Berdasarkan kajian ...").',
          'B. kalimat (5) menggunakan istilah teknis dan diksi formal yang presisi ("melampaui", "per satuan luas").',
          'C. kalimat (6) memiliki masalah paralelisme frasa, namun seluruh kosakatanya berada pada ragam tulis formal.',
          'D. kalimat (8) merupakan kalimat simpulan baku dengan konjungsi antarkalimat tepat ("Oleh karena itu,").',
        ],
        konsepDiuji: 'Identifikasi ragam bahasa formal vs nonformal pada tataran leksikal dan preposisi.',
        kesimpulanAkhir:
          'Kalimat (7) adalah satu-satunya kalimat yang menyelipkan unsur percakapan nonformal sehingga melanggar standar ragam ilmiah teks.',
      },
      caraCepat: {
        kataKunci: ['buat meredam', 'bisa ditekan', 'sendiri'],
        strategiEliminasi:
          'Jangan tertipu kesalahan paralelisme di kalimat (6)! Pertanyaan menanyakan "ragam nonformal" (kata lisan/cakapan), bukan kalimat tidak sejajar.',
        polaPenalaran: 'Sinyal ragam nonformal di teks SNBT: buat, bikin, enggak, banget, gitu, bisa (dalam teks ilmiah ketat), sendiri mubazir.',
        trikCepat:
          'Pindai cepat tiap opsi untuk mencari kata sehari-hari yang terdengar "santai" saat diucapkan. Kata "buat" di kalimat (7) langsung membocorkan jawabannya.',
      },
    },
  },
  {
    id: 4,
    number: 4,
    groupId: 'teks-1',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'koherensi_kalimat',
    competencyLabel: 'Koherensi & Gagasan Paragraf',
    prompt:
      'Ditinjau dari hubungan logika antarkalimat, kalimat (3) merupakan … terhadap kalimat (2).',
    options: [
      { key: 'A', text: 'perujukan' },
      { key: 'B', text: 'penyangkalan' },
      { key: 'C', text: 'penguatan' },
      { key: 'D', text: 'konsekuensi' },
      { key: 'E', text: 'perbandingan' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.15, b: -0.25, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'D. konsekuensi',
      formal: {
        alasanBenar:
          'Kalimat (3) memaparkan dampak atau akibat ekologis langsung (menyusutnya populasi dugong dan stok ikan juvenil) yang ditimbulkan oleh peristiwa pada kalimat (2) (menurunnya kerapatan tutupan lamun akibat sedimentasi dan pencemaran nutrien).',
        analisisStimulus:
          'Konjungsi antarkalimat "Akibatnya," yang membuka kalimat (3) secara eksplisit mengikat proposisi kalimat (3) sebagai hasil kausalitas (sebab → akibat) dari fakta pada kalimat (2).',
        langkahPenalaran: [
          'Ringkas proposisi kalimat (2): [SEBAB] kerapatan tutupan lamun turun lebih dari 40%.',
          'Ringkas proposisi kalimat (3): [AKIBAT] populasi dugong dan stok ikan juvenil ikut menyusut.',
          'Padankan relasi sebab → akibat dengan istilah hubungan antarkalimat yang tersedia.',
          'Istilah paling tepat adalah "konsekuensi".',
        ],
        evaluasiOpsiLain: [
          'A. perujukan sekadar mengacu kembali ke suatu entitas/istilah tanpa harus menyatakan hubungan akibat.',
          'B. penyangkalan membatalkan atau menolak kebenaran pernyataan sebelumnya.',
          'C. penguatan menambahkan bukti atau penegasan selevel (misalnya dengan "Bahkan," seperti pada kalimat 5).',
          'E. perbandingan menyandingkan persamaan atau perbedaan antara dua objek/kondisi setara.',
        ],
        konsepDiuji: 'Hubungan logis kausalitas antarkalimat dan fungsi konjungsi antarparagraf/antarkalimat.',
        kesimpulanAkhir:
          'Kalimat (3) berfungsi menyajikan konsekuensi biologis dari penurunan tutupan lamun yang disebutkan pada kalimat (2).',
      },
      caraCepat: {
        kataKunci: ['Akibatnya,', 'ikut menyusut', 'karena kehilangan'],
        strategiEliminasi:
          'Buang semua label yang tidak mengandung arah sebab-akibat: penyangkalan (kontras), perbandingan (dua hal setara), dan perujukan (referensi benda).',
        polaPenalaran: 'Sebab (K2) + "Akibatnya" → Konsekuensi (K3).',
        trikCepat:
          'Kata "Akibatnya" adalah penanda langsung hubungan kausalitas/konsekuensi; pastikan saja tidak ada nuansa sarkas atau pertentangan yang membatalkannya.',
      },
    },
  },
  {
    id: 5,
    number: 5,
    groupId: 'teks-1',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'semantik_makna',
    competencyLabel: 'Semantik & Relasi Makna',
    prompt:
      'Makna bertingkat yang berperan sebagai superordinat (hipernim) dari frasa "padang lamun" berdasarkan informasi dalam teks tersebut adalah …',
    options: [
      { key: 'A', text: 'ekosistem pesisir' },
      { key: 'B', text: 'perairan dangkal' },
      { key: 'C', text: 'terumbu karang' },
      { key: 'D', text: 'biomassa lamun' },
      { key: 'E', text: 'hutan tropis' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.4, b: 0.75, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: 'A. ekosistem pesisir',
      formal: {
        alasanBenar:
          'Dalam hierarki makna leksikal, hipernim (superordinat) adalah kategori lebih umum yang menaungi hiponim. Kalimat (1) secara eksplisit menempatkan "padang lamun" sebagai salah satu anggota dari kelas "ekosistem pesisir".',
        analisisStimulus:
          'Kalimat (1) berbunyi: "Padang lamun (Thalassia hemprichii) di perairan dangkal Nusantara merupakan salah satu ekosistem pesisir yang paling vital...". Pola "X merupakan salah satu Y" adalah penanda definisi hierarkis X (hiponim) ⊂ Y (hipernim).',
        langkahPenalaran: [
          'Tentukan arah pertanyaan: yang dicari adalah superordinat (makna lebih luas/induk), bukan bagian (meronim) atau saudara setingkat (ko-hiponim).',
          'Uji kalimat kategorisasi: "Padang lamun adalah jenis dari [ekosistem pesisir]." → BENAR secara logis.',
          'Bandingkan dengan opsi lain: apakah padang lamun jenis dari perairan dangkal? Tidak, itu lokasi. Apakah jenis dari terumbu karang? Tidak, itu ekosistem lain yang setara.',
        ],
        evaluasiOpsiLain: [
          'B. perairan dangkal adalah keterangan habitat/lokasi, bukan kelas induk dari padang lamun.',
          'C. terumbu karang adalah ko-hiponim (sama-sama anggota ekosistem pesisir), bukan superordinat.',
          'D. biomassa lamun adalah meronim/komponen materi yang menyusun ekosistem, bukan kategori induk.',
          'E. hutan tropis adalah ekosistem pembanding di daratan yang muncul di kalimat (5).',
        ],
        konsepDiuji: 'Relasi makna bertingkat (hipernimi–hiponimi) vs meronimi dan ko-hiponimi.',
        kesimpulanAkhir:
          'Superordinat yang tepat dan didukung langsung oleh struktur definisi teks adalah "ekosistem pesisir".',
      },
      caraCepat: {
        kataKunci: ['merupakan salah satu', 'ekosistem pesisir', 'superordinat'],
        strategiEliminasi:
          'Gunakan uji kalimat "A adalah salah satu jenis B". Hanya "ekosistem pesisir" yang lolos uji tersebut secara presisi.',
        polaPenalaran: 'Hiponim (khusus) → "merupakan salah satu" → Hipernim (umum).',
        trikCepat:
          'Jangan tertukar antara induk (ekosistem pesisir), tetangga setingkat (terumbu karang), dan tempat tinggal (perairan dangkal)!',
      },
    },
  },

  // ===================== KELOMPOK 2: TEKS 2 (6–10) =====================
  {
    id: 6,
    number: 6,
    groupId: 'teks-2',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'semantik_makna',
    competencyLabel: 'Semantik & Relasi Makna',
    prompt:
      'Di antara kalimat berikut, kalimat yang memuat makna konotatif (makna lain di luar makna harfiah yang tertulis) adalah …',
    options: [
      { key: 'A', text: 'kalimat (1)' },
      { key: 'B', text: 'kalimat (2)' },
      { key: 'C', text: 'kalimat (3)' },
      { key: 'D', text: 'kalimat (4)' },
      { key: 'E', text: 'kalimat (5)' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.2, b: 0.2, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'C. kalimat (3)',
      formal: {
        alasanBenar:
          'Kalimat (3) memuat frasa kiasan "benteng pertama". Secara harfiah, benteng berarti bangunan pertahanan militer dari batu/tembok, sedangkan dalam konteks teks bermakna mekanisme perlindungan awal bagi identitas rasa lokal.',
        analisisStimulus:
          'Kalimat (1), (2), (4), dan (5) seluruhnya menyampaikan fakta, konsep, atau sikap secara denotatif/lugas. Sebaliknya, kalimat (3) mengonseptualisasikan kebijakan perlindungan rempah layaknya sebuah "benteng pertama".',
        langkahPenalaran: [
          'Uji setiap kalimat pada opsi A–E untuk mencari kata yang tidak bisa dimaknai secara fisik-kamus primer.',
          'Pada kalimat (3), kata "benteng" jelas bukan bangunan fisik pertahanan, melainkan metafora perlindungan.',
          'Pastikan tidak ada ungkapan figuratif di kalimat (1), (2), (4), maupun (5).',
        ],
        evaluasiOpsiLain: [
          'A. kalimat (1) bersifat denotatif-faktual mengenai kesepakatan konferensi pangan tahun 2022.',
          'B. kalimat (2) menggunakan kata "punahnya" secara teknis-denotatif (hilangnya varietas secara nyata).',
          'D. kalimat (4) adalah pernyataan lugas tentang posisi kelengkapan bumbu tradisional Nusantara.',
          'E. kalimat (5) menggunakan istilah "proses kultural" secara akademis-lugas tanpa kiasan.',
        ],
        konsepDiuji: 'Makna denotatif vs konotatif/metaforis dalam wacana nonfiksi.',
        kesimpulanAkhir:
          'Ungkapan "benteng pertama" menjadikan kalimat (3) satu-satunya kalimat bermakna lain dari yang tertulis di antara opsi (1)–(5).',
      },
      caraCepat: {
        kataKunci: ['benteng pertama', 'makna lain'],
        strategiEliminasi:
          'Bayangkan isi kalimat secara harfiah: apakah ada bangunan "benteng" di konferensi pangan? Tidak! Berarti kalimat (3) mengandung makna kiasan.',
        polaPenalaran: 'Benda fisik konkret yang ditempelkan pada konsep abstrak = metafora/konotasi.',
        trikCepat:
          'Catatan jeli: kalimat (8) juga punya kiasan ("melucuti makna"), tetapi tidak masuk opsi A–E. Selalu cek himpunan opsi terlebih dahulu!',
      },
    },
  },
  {
    id: 7,
    number: 7,
    groupId: 'teks-2',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'sintaksis_frasa',
    competencyLabel: 'Struktur Kalimat & Kesejajaran Frasa',
    prompt: 'Kalimat rujukan berikut memiliki pola struktur sintaksis yang sama dengan kalimat …',
    promptReference:
      'Dalam pameran arsitektur itu, panel juri mengapresiasi rancangan bangunan kayu paling adaptif di pesisir utara.',
    options: [
      { key: 'A', text: '(1)' },
      { key: 'B', text: '(2)' },
      { key: 'C', text: '(3)' },
      { key: 'D', text: '(4)' },
      { key: 'E', text: '(5)' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.65, b: 1.25, difficultyLabel: 'Sangat Sulit' },
    explanation: {
      correctLabel: 'D. (4)',
      formal: {
        alasanBenar:
          'Kalimat rujukan berpola K (tempat) – S – P (verba transitif) – O – K (tempat). Di antara opsi (1)–(5), hanya kalimat (4) yang memiliki urutan dan fungsi sintaksis identik: [Di tingkat domestik] (K) – [Nusantara] (S) – [memiliki] (P) – [kekayaan racikan bumbu tradisional terlengkap] (O) – [di kawasan Asia Tenggara] (K).',
        analisisStimulus:
          'Uraian rujukan: [Dalam pameran arsitektur itu] (K tempat) | [panel juri] (S) | [mengapresiasi] (P aktif transitif) | [rancangan bangunan kayu paling adaptif] (O) | [di pesisir utara] (K tempat). Perhatikan bahwa frasa "di pesisir utara" berfungsi sebagai keterangan tempat klausa, bukan pelengkap berkategori nomina.',
        langkahPenalaran: [
          'Segmentasikan fungsi sintaksis kalimat contoh secara teliti: K – S – P – O – K.',
          'Bandingkan dengan kalimat (1): [Pada konferensi ...] (K) – [sejumlah negara kepulauan] (S) – [menyepakati] (P) – [perlindungan rempah asli] (O) – [sebagai aset budaya takbenda] (Pel/K cara, bukan K tempat).',
          'Bandingkan dengan kalimat (2): S – P – Pel (merujuk pada ...).',
          'Bandingkan dengan kalimat (3): S – P – Pel (menjadi ...).',
          'Bandingkan dengan kalimat (4): K (tempat) – S – P – O – K (tempat) → 100% cocok!',
          'Bandingkan dengan kalimat (5): S – P – O – K penyerta/cara (tanpa K awal).',
        ],
        evaluasiOpsiLain: [
          'A. kalimat (1) mengecoh karena sama-sama diawali K, tetapi ditutup frasa "sebagai aset budaya takbenda" yang berfungsi sebagai keterangan tujuan/pelengkap, bukan keterangan tempat.',
          'B. kalimat (2) tidak memiliki keterangan awal maupun objek langsung karena verba "merujuk" bersifat intransitif.',
          'C. kalimat (3) hanya terdiri atas S–P–Pel dengan kata kerja kopula "menjadi".',
          'E. kalimat (5) dimulai langsung oleh Subjek ("Sebagian kalangan") tanpa keterangan pembuka di depan.',
        ],
        konsepDiuji: 'Analisis pola dasar fungsi kalimat bahasa Indonesia baku (S–P–O–Pel–K).',
        kesimpulanAkhir:
          'Kalimat (4) memiliki kesamaan pola paling presisi baik dari urutan fungsi (K–S–P–O–K) maupun jenis predikat transitif serta keterangan tempat pembuka-penutup.',
      },
      caraCepat: {
        kataKunci: ['K – S – P – O – K', 'Di tingkat domestik', 'di kawasan Asia Tenggara'],
        strategiEliminasi:
          'Eliminasi langsung (2), (3), dan (5) karena TIDAK dibuka dengan keterangan sebelum subjek. Tersisa duel (1) vs (4). Lihat penutupnya: "di pesisir utara" = tempat ↔ "di kawasan Asia Tenggara" = tempat!',
        polaPenalaran: 'Cocokkan rangka depan (K tempat) + inti (S-P-O) + ekor (K tempat).',
        trikCepat:
          'Saat dua kalimat sama-sama berawal koma, langsung bandingkan jenis preposisi di ekor kalimatnya: "sebagai" ≠ "di".',
      },
    },
  },
  {
    id: 8,
    number: 8,
    groupId: 'teks-2',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'morfologi_diksi',
    competencyLabel: 'Morfologi, Diksi & Ragam Bahasa',
    prompt:
      'Bentuk imbuhan ter- pada kata "terlengkap" dalam kalimat (4) memiliki kesamaan makna gramatikal dengan kata berimbuhan ter-/te- pada kalimat …',
    options: [
      {
        key: 'A',
        text: 'Lukisan kaca itu tampak begitu terawat meskipun telah tersimpan lebih dari setengah abad.',
      },
      {
        key: 'B',
        text: 'Jalur logistik ke pedalaman sempat terputus akibat longsor yang menutup ruas jalan utama.',
      },
      {
        key: 'C',
        text: 'Pernyataan saksi kunci di persidangan itu dinilai tepercaya oleh seluruh anggota majelis hakim.',
      },
      {
        key: 'D',
        text: 'Di antara lima kandidat rancangan, skema drainase karya mahasiswa Bandung menjadi proposal termutakhir tahun ini.',
      },
      {
        key: 'E',
        text: 'Mahasiswa baru itu sempat terpukau menyaksikan demonstrasi eksperimen optik di ruang auditorium.',
      },
    ],
    correctAnswer: 'D',
    irt: { a: 1.4, b: 0.65, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: 'D. ... proposal termutakhir tahun ini.',
      formal: {
        alasanBenar:
          'Pada kata "terlengkap", awalan ter- dilekatkan pada adjektiva "lengkap" dan menyatakan tingkat superlatif ("paling lengkap"). Makna superlatif yang persis sama muncul pada kata "termutakhir" ("paling mutakhir").',
        analisisStimulus:
          'Kalimat (4) membandingkan kekayaan racikan bumbu Nusantara terhadap seluruh kawasan Asia Tenggara sehingga kata "terlengkap" menandai derajat paling tinggi.',
        langkahPenalaran: [
          'Tentukan kelas kata dasar "lengkap" → adjektiva.',
          'Uji substitusi makna ter- pada "terlengkap" → "paling lengkap" (superlatif).',
          'Uji substitusi "paling" pada masing-masing opsi A–E.',
          'Hanya "paling mutakhir" yang gramatikal dan sesuai konteks kalimat D.',
        ],
        evaluasiOpsiLain: [
          'A. "terawat" bermakna "dalam keadaan sudah dirawat" (bukan "paling awat/rawat").',
          'B. "terputus" bermakna "mengalami kejadian putus secara tiba-tiba/tidak disengaja".',
          'C. "tepercaya" (alomorf te- dari ter-) bermakna "dapat dipercaya", bukan "paling percaya".',
          'E. "terpukau" bermakna "mengalami keadaan/emosi tidak sengaja (kena pukau/terpesona)".',
        ],
        konsepDiuji: 'Polisemi gramatikal awalan ter- (superlatif vs pasif/hasil, tidak sengaja, dan dapat di-).',
        kesimpulanAkhir:
          'Hanya kata "termutakhir" yang memiliki makna gramatikal ter- superlatif ("paling") seperti pada kata "terlengkap".',
      },
      caraCepat: {
        kataKunci: ['terlengkap', 'paling', 'termutakhir'],
        strategiEliminasi:
          'Uji ganti "ter-" dengan kata "paling". "Paling awat"? Salah. "Paling putus"? Salah. "Paling percaya"? Maknanya berubah. "Paling mutakhir"? Cocok!',
        polaPenalaran: 'ter- + adjektiva + konteks pembanding ("Di antara lima...") = superlatif.',
        trikCepat:
          'Adanya frasa pembanding "Di antara lima kandidat" pada opsi D hampir pasti mengunci makna ter- sebagai superlatif.',
      },
    },
  },
  {
    id: 9,
    number: 9,
    groupId: 'teks-2',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'semantik_makna',
    competencyLabel: 'Semantik & Relasi Makna',
    prompt: 'Kata "dinisbatkan" pada kalimat (7) berasosiasi paling erat maknanya dengan kata …',
    options: [
      { key: 'A', text: 'diseragamkan' },
      { key: 'B', text: 'dikaitkan' },
      { key: 'C', text: 'disandingkan' },
      { key: 'D', text: 'ditandingkan' },
      { key: 'E', text: 'digantikan' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.3, b: 0.55, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'B. dikaitkan',
      formal: {
        alasanBenar:
          'Menurut KBBI, "menisbatkan/dinisbatkan" berarti menghubungkan, mengaitkan, atau menyandarkan asal/ciri sesuatu pada hal lain. Dalam kalimat (7), kuliner warisan dikaitkan pada sajian seremonial lintas generasi.',
        analisisStimulus:
          'Perhatikan preposisi pengiringnya: "dinisbatkan pada sajian seremonial ...". Konstruksi verba pasif + preposisi "pada" mengindikasikan hubungan penyandaran/pengaitan makna.',
        langkahPenalaran: [
          'Cermati konteks kalimat (7) yang menjelaskan cara orang mengidentifikasi "kuliner warisan".',
          'Substitusikan setiap opsi ke dalam rumpang: "kuliner warisan kerap [___] pada sajian seremonial lintas generasi".',
          'Kata "dikaitkan" menghasilkan kalimat paling alami dan akurat secara makna.',
        ],
        evaluasiOpsiLain: [
          'A. "diseragamkan" berarti dibuat sama rata; bertentangan dengan konteks kekhasan kuliner warisan.',
          'C. "disandingkan" berarti diletakkan bersebelahan (lebih tepat berpreposisi "dengan").',
          'D. "ditandingkan" mengisyaratkan kompetisi/adu keunggulan yang tidak ada di kalimat (7).',
          'E. "digantikan" berarti ditukar/disubstitusi sehingga merusak definisi hubungan sejarah pada teks.',
        ],
        konsepDiuji: 'Asosiasi makna dan sinonimi kontekstual kosakata akademis serapan.',
        kesimpulanAkhir:
          'Kata "dikaitkan" paling akurat menangkap relasi semantis dan sintaksis kata "dinisbatkan".',
      },
      caraCepat: {
        kataKunci: ['dinisbatkan pada', 'dikaitkan pada'],
        strategiEliminasi:
          'Cocokkan preposisi "pada": "disandingkan dengan", "ditandingkan dengan", "digantikan dengan" — ketiganya janggal bila diikuti "pada"!',
        polaPenalaran: 'Substitusi kata + cek kolokasi preposisi "pada".',
        trikCepat:
          'Akar kata "nisbat" (Arab) berarti pertalian/hubungan/kaitan — mirip maknanya dengan "dinisbahkan" atau "dihubungkan".',
      },
    },
  },
  {
    id: 10,
    number: 10,
    groupId: 'teks-2',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'koherensi_kalimat',
    competencyLabel: 'Koherensi & Gagasan Paragraf',
    prompt: 'Fungsi pragmatis dan kohesif kata "inilah" dalam kalimat (3) adalah …',
    options: [
      { key: 'A', text: 'menguatkan pernyataan sebelumnya' },
      { key: 'B', text: 'menyimpulkan klasifikasi data' },
      { key: 'C', text: 'membantah gagasan sebelumnya' },
      { key: 'D', text: 'membatasi cakupan topik' },
      { key: 'E', text: 'menyetarakan dua argumentasi' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.25, b: 0.35, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'A. menguatkan pernyataan sebelumnya',
      formal: {
        alasanBenar:
          'Pronomina demonstrativa "ini" merujuk kembali secara anaforis pada kesepakatan perlindungan rempah (kalimat 1–2), sedangkan partikel penegas "-lah" memberi tekanan fokus. Kombinasi "inilah" berfungsi menegaskan sekaligus menguatkan signifikansi pernyataan sebelumnya.',
        analisisStimulus:
          'Paragraf 1 terdiri atas tiga kalimat: (1) peristiwa kesepakatan, (2) alasan keprihatinan, dan (3) "Langkah inilah yang kelak menjadi benteng pertama...". Kata "inilah" menyoroti langkah tersebut sebagai inti yang paling krusial.',
        langkahPenalaran: [
          'Pisahkan morfem "inilah" menjadi pronomina "ini" (penunjuk balik) + partikel "-lah" (penegas/fokus).',
          'Periksa isi kalimat (3): apakah membantah kalimat (2)? Tidak. Apakah merangkum klasifikasi angka? Tidak ada klasifikasi data di paragraf 1.',
          'Identifikasi efek penambahan "-lah": tanpa "-lah" kalimatnya datar, dengan "-lah" pernyataan menjadi tegas dan menguatkan urgensi.',
        ],
        evaluasiOpsiLain: [
          'B salah karena paragraf 1 tidak memuat pengelompokan/klasifikasi data statistik.',
          'C salah karena kalimat (3) mendukung penuh kalimat (1) dan (2), bukan membantahnya.',
          'D salah karena "inilah" justru menyorot dan mengangkat peran langkah tersebut, bukan menyempitkan definisi topik.',
          'E salah karena tidak ada dua argumentasi sejajar yang dibandingkan pada kalimat (3).',
        ],
        konsepDiuji: 'Fungsi kohesi anaforis pronomina demonstrativa dan partikel penegas "-lah".',
        kesimpulanAkhir:
          'Kata "inilah" menegaskan kembali rujukan kalimat sebelumnya untuk menguatkan klaim pentingnya kesepakatan perlindungan rempah.',
      },
      caraCepat: {
        kataKunci: ['ini + -lah', 'penegas', 'menguatkan'],
        strategiEliminasi:
          'Coret opsi yang tidak sesuai isi paragraf 1: tidak ada klasifikasi data (B), tidak ada bantahan (C), tidak ada dua argumen (E).',
        polaPenalaran: 'Partikel "-lah" pada awal subjek (X-lah yang...) = konstruksi penekanan/penguatan.',
        trikCepat:
          'Setiap kali melihat "inilah / itulah" di awal kalimat penutup paragraf, cek fungsi utamanya: menekankan atau menguatkan rujukan sebelumnya.',
      },
    },
  },

  // ===================== KELOMPOK 3: TEKS 3 (11–15) =====================
  {
    id: 11,
    number: 11,
    groupId: 'teks-3',
    format: 'numeric_short',
    lang: 'id-ID',
    competency: 'koherensi_kalimat',
    competencyLabel: 'Koherensi & Gagasan Paragraf',
    prompt:
      'Apabila gagasan pada paragraf 1 dipisahkan menjadi dua paragraf yang padu dan utuh, kalimat yang tepat menjadi awal paragraf baru adalah kalimat nomor …',
    promptNote: 'Isian singkat: tuliskan satu angka saja (contoh: 4).',
    correctAnswer: '6',
    numericPlaceholder: 'Masukkan nomor kalimat (1–11)',
    irt: { a: 1.6, b: 1.05, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: '6 (kalimat nomor 6)',
      formal: {
        alasanBenar:
          'Kalimat (1) s.d. (5) membentuk satu kesatuan gagasan tentang kontras kemampuan navigasi kuno dengan teknologi modern (kompas gyro dan satelit) serta relevansi pengetahuan lampau. Mulai kalimat (6), gagasan bergeser tegas ke mekanisme pewarisan/transmisi pengetahuan bahari lintas generasi dari masa lalu hingga kini.',
        analisisStimulus:
          'Periksa penanda kohesi: kalimat (5) masih mengikat pembahasan perangkat modern ("Namun, meskipun akurasi perangkat modern nyaris sempurna..."). Kalimat (6) justru membuka rentang waktu dan fokus baru tanpa kata ganti anaforis ke kalimat (5): "Sebelum kompas modern dikenal luas, pewarisan pengetahuan bahari...". Kalimat (7)–(11) seluruhnya memperinci proses magang, nilai etika, dan keberlanjutan transmisi tersebut.',
        langkahPenalaran: [
          'Tandai gagasan inti setiap kalimat di paragraf 1 dari (1) hingga (11).',
          'Kelompokkan kalimat yang membahas tema "teknologi modern vs pengetahuan kuno": kalimat (1)–(5).',
          'Kelompokkan kalimat yang membahas tema "cara pewarisan/pembelajaran bahari tradisional": kalimat (6)–(11).',
          'Pastikan kalimat (6) dapat berdiri mandiri sebagai kalimat pertama paragraf baru (tidak memakai kata ganti seperti "hal itu", "tersebut", atau "itulah" di awal).',
        ],
        evaluasiOpsiLain: [
          'Kalimat (4) dan (5) tidak cocok dipisah karena keduanya masih menjawab pertanyaan kontras navigasi modern vs lampau yang diperkenalkan kalimat (1)–(3).',
          'Kalimat (7) tidak bisa menjadi awal paragraf karena mengandaikan pengantar "pewarisan melalui praktik layar langsung" yang baru dijelaskan pada kalimat (6).',
          'Kalimat (8) menggunakan pronomina anaforis "proses magang tersebut" yang wajib menempel pada kalimat (7).',
          'Kalimat (9) menggunakan rujukan "Pola transmisi pengetahuan semacam itu" yang tidak boleh terpisah dari kalimat (6)–(8).',
        ],
        konsepDiuji: 'Pemenggalan paragraf berdasarkan peralihan subtopik dan keutuhan kohesi.',
        kesimpulanAkhir:
          'Pemisahan paragraf paling logis dan utuh berada tepat sebelum kalimat nomor 6.',
      },
      caraCepat: {
        kataKunci: ['Sebelum kompas modern', 'pewarisan pengetahuan bahari', 'peralihan subtopik'],
        strategiEliminasi:
          'Langsung coret kalimat yang diawali penunjuk balik: (3) Dugaan tersebut, (5) Namun..., (8) proses magang tersebut, (9) Pola transmisi semacam itu, (10) Bagi mereka, (11) Kemampuan itulah.',
        polaPenalaran: 'Paragraf 1A (1–5): Kuno vs Modern | Paragraf 1B (6–11): Cara Pewarisan Tradisional.',
        trikCepat:
          'Kalimat pembuka paragraf baru selalu MANDIRI secara rujukan dan memperkenalkan kata kunci baru ("pewarisan").',
      },
    },
  },
  {
    id: 12,
    number: 12,
    groupId: 'teks-3',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'sintaksis_frasa',
    competencyLabel: 'Struktur Kalimat & Kesejajaran Frasa',
    prompt:
      'Manakah kelompok kata dalam teks yang memiliki tipe dan pola hubungan unsur yang sama dengan kelompok kata "cukup rawan" pada kalimat (15)?',
    options: [
      { key: 'A', text: 'catatan pelayaran (kalimat 3)' },
      { key: 'B', text: 'kompas modern (kalimat 6)' },
      { key: 'C', text: 'etika kehati-hatian (kalimat 8)' },
      { key: 'D', text: 'dapat dijumpai (kalimat 9)' },
      { key: 'E', text: 'nyaris sempurna (kalimat 5)' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.5, b: 0.9, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: 'E. nyaris sempurna (kalimat 5)',
      formal: {
        alasanBenar:
          'Frasa "cukup rawan" tersusun atas adverbia derajat (M/penjelas: "cukup") yang menerangkan adjektiva inti (H/inti: "rawan") — disebut frasa adjektival berpola M–D (menerangkan–diterangkan). Pola identik ditemukan pada "nyaris sempurna" (adverbia derajat "nyaris" + adjektiva inti "sempurna").',
        analisisStimulus:
          'Di kalimat (15), kata "cukup" mengukur kadar sifat "rawan". Di kalimat (5), kata "nyaris" mengukur kadar sifat "sempurna". Keduanya dapat diuji dengan pertanyaan "seberapa ...?" dan keduanya memiliki inti kata sifat.',
        langkahPenalaran: [
          'Identifikasi kelas kata tiap unsur dalam "cukup rawan": adverbia derajat + adjektiva.',
          'Uji posisi inti (D–M atau M–D): intinya berada di belakang ("rawan"), penjelas kadarnya di depan ("cukup").',
          'Periksa kelas kata dan posisi inti pada opsi A–E.',
          'Hanya "nyaris sempurna" yang berpola [Adverbia derajat + Adjektiva].',
        ],
        evaluasiOpsiLain: [
          'A. "catatan pelayaran" adalah frasa nominal [Nomina + Nomina] dengan inti di depan.',
          'B. "kompas modern" adalah frasa nominal [Nomina + Adjektiva] dengan inti kata benda di depan.',
          'C. "etika kehati-hatian" adalah frasa nominal [Nomina + Nomina].',
          'D. "dapat dijumpai" adalah frasa verbal [Adverbia modalitas/verba bantu + Verba pasif], bukan frasa adjektival.',
        ],
        konsepDiuji: 'Klasifikasi tipe frasa (nominal, verbal, adjektival) dan pola urutan M–D vs D–M.',
        kesimpulanAkhir:
          'Kelompok kata "nyaris sempurna" merupakan padanan struktur frasa paling tepat bagi "cukup rawan".',
      },
      caraCepat: {
        kataKunci: ['Adv + Adj', 'cukup rawan', 'nyaris sempurna'],
        strategiEliminasi:
          'Tentukan kata intinya dulu: "rawan" adalah kata sifat (Adj). Coret A, B, C karena semuanya diawali kata benda (Nomina). Tersisa D vs E: "dijumpai" adalah kata kerja, sedangkan "sempurna" adalah kata sifat!',
        polaPenalaran: 'cukup (kadar) + rawan (sifat) = nyaris (kadar) + sempurna (sifat).',
        trikCepat:
          'Uji cepat kata sifat: bisa ditambah kata "sangat/paling" → "sangat rawan" ✓, "sangat sempurna" ✓, "sangat dijumpai" ✗.',
      },
    },
  },
  {
    id: 13,
    number: 13,
    groupId: 'teks-3',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'morfologi_diksi',
    competencyLabel: 'Morfologi, Diksi & Ragam Bahasa',
    prompt:
      'Dalam konteks kalimat (4), kelompok kata "lompatan mendasar" dapat digantikan dengan satu kata serapan yang maknanya paling presisi, yaitu …',
    options: [
      { key: 'A', text: 'renovasi' },
      { key: 'B', text: 'evolusi' },
      { key: 'C', text: 'revolusi' },
      { key: 'D', text: 'restorasi' },
      { key: 'E', text: 'rehabilitasi' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.35, b: 0.5, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'C. revolusi',
      formal: {
        alasanBenar:
          'Kata "revolusi" menurut KBBI bermakna perubahan yang cukup mendasar dalam suatu bidang. Konteks kalimat (4) mengenai lahirnya kompas gyro dan pemetaan satelit hingga hitungan meter menunjukkan terobosan besar yang mengubah paradigma navigasi secara radikal.',
        analisisStimulus:
          'Kalimat (4) membandingkan pelayaran tradisional dengan era mutakhir: "... kemunculan lompatan mendasar dalam teknologi kompas gyro dan satelit...". Frasa "lompatan mendasar" menyiratkan perubahan cepat, besar, dan fundamental.',
        langkahPenalaran: [
          'Petakan dua komponen makna dalam "lompatan mendasar": (1) perubahan cepat/drastis ("lompatan") dan (2) menyentuh fondasi utama ("mendasar").',
          'Bandingkan "evolusi" (lambat, berangsur-angsur) vs "revolusi" (cepat, mendasar).',
          'Pilih istilah yang tepat secara semantis dan lazim dalam wacana teknologi: "revolusi".',
        ],
        evaluasiOpsiLain: [
          'A. "renovasi" berarti pembaruan/perbaikan bangunan fisik yang sudah ada.',
          'B. "evolusi" adalah perubahan bertahap dan perlahan-lahan; kurang tepat mewakili makna "lompatan".',
          'D. "restorasi" berarti pengembalian sesuatu ke bentuk atau keadaan semula.',
          'E. "rehabilitasi" berarti pemulihan kembali fungsi, kondisi, atau kedudukan seperti sediakala.',
        ],
        konsepDiuji: 'Substitusi leksikal presisi antara frasa deskriptif dan istilah tunggal serapan.',
        kesimpulanAkhir:
          'Kata "revolusi" paling akurat menggantikan frasa "lompatan mendasar" dalam bidang teknologi navigasi.',
      },
      caraCepat: {
        kataKunci: ['lompatan', 'mendasar', 'revolusi'],
        strategiEliminasi:
          'Coret kata berawalan re- yang bermakna "memperbaiki/mengembalikan" (renovasi, restorasi, rehabilitasi). Tinggal evolusi vs revolusi: "lompatan" = cepat & drastis → revolusi!',
        polaPenalaran: 'Perlahan = evolusi | Cepat & mendasar (lompatan) = revolusi.',
        trikCepat:
          'Perhatikan kata "lompatan" — orang tidak melompat secara lambat. Itu pembeda kunci dari pengecoh "evolusi".',
      },
    },
  },
  {
    id: 14,
    number: 14,
    groupId: 'teks-3',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'morfologi_diksi',
    competencyLabel: 'Morfologi, Diksi & Ragam Bahasa',
    prompt:
      'Kata manakah dari bacaan tersebut yang pola bentukan katanya (afiksasinya) bersifat produktif dan dapat diterapkan untuk membentuk kata baru yang sepola dalam bahasa Indonesia?',
    options: [
      { key: 'A', text: 'pertama (kalimat 2)' },
      { key: 'B', text: 'sempurna (kalimat 5)' },
      { key: 'C', text: 'peran (kalimat 5)' },
      { key: 'D', text: 'pelayar (kalimat 11)' },
      { key: 'E', text: 'nakhoda (kalimat 7)' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.75, b: 1.55, difficultyLabel: 'Sangat Sulit' },
    explanation: {
      correctLabel: 'D. pelayar (kalimat 11)',
      formal: {
        alasanBenar:
          'Kata "pelayar" dibentuk oleh afiks produktif peN- + kata dasar "layar" yang menghasilkan nomina bermakna pelaku ("orang yang berlayar"). Pola morfologis peN- + V/N ini sangat produktif dan membentuk banyak kata sejenis seperti pelukis, penulis, peneliti, dan pejalan.',
        analisisStimulus:
          'Empat opsi pengecoh sengaja dipilih dari kata dasar/monomorfemis yang sebagian menyerupai kata berimbuhan secara permukaan (pseudo-afiksasi), sehingga menuntut uji segmentasi morfem.',
        langkahPenalaran: [
          'Uji apakah setiap kata dapat dipecah menjadi imbuhan aktif + kata dasar yang bermakna terkait.',
          'pertama ≠ per- + tama (kata serapan Sanskerta prathama yang utuh).',
          'sempurna ≠ se- + mpurna (kata serapan Sanskerta sampurna yang utuh).',
          'peran ≠ per- + an (kata dasar monomorfemis).',
          'nakhoda ≠ na- + khoda (kata serapan Persia yang utuh).',
          'pelayar = pe- + layar (bermakna "orang yang melakukan kegiatan layar") → afiksasi produktif!',
        ],
        evaluasiOpsiLain: [
          'A. "pertama" bukan bentukan awalan per- karena tidak ada bentuk dasar "tama" yang bermakna selaras.',
          'B. "sempurna" adalah satu morfem tunggal; suku "se-" bukan awalan yang berarti "satu".',
          'C. "peran" merupakan kata dasar mandiri meskipun berpola bunyi mirip per- + -an.',
          'E. "nakhoda" adalah kata serapan utuh monomorfemis yang tidak mengandung afiks bahasa Indonesia.',
        ],
        konsepDiuji: 'Analisis morfologis: membedakan afiksasi produktif sejati dari monomorfemis/pseudo-afiks.',
        kesimpulanAkhir:
          'Hanya kata "pelayar" yang benar-benar memiliki struktur bentukan produktif sehingga polanya dapat direplikasi membentuk kata baru.',
      },
      caraCepat: {
        kataKunci: ['pe- + layar', 'monomorfemis', 'pseudo-afiks'],
        strategiEliminasi:
          'Copot dugaan awalan pada tiap kata: "tama"? Tidak jelas. "mpurna"? Tidak ada. "an"? Bukan kata dasar. "khoda"? Tidak ada. "layar"? Ada dan jelas kaitannya!',
        polaPenalaran: 'Uji copot afiks → sisa kata dasar harus hidup & berhubungan makna.',
        trikCepat:
          'Waspadai jebakan "tampak berimbuhan": kata-kata serapan Sanskerta seperti "pertama", "sempurna", "perkara" adalah satu bongkahan kata utuh!',
      },
    },
  },
  {
    id: 15,
    number: 15,
    groupId: 'teks-3',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'semantik_makna',
    competencyLabel: 'Semantik & Relasi Makna',
    prompt:
      'Kelompok kata yang merupakan pasangan tetap (gabungan kata padu/istilah majemuk) dalam teks tersebut adalah …',
    options: [
      { key: 'A', text: 'catatan pelayaran (kalimat 3)' },
      { key: 'B', text: 'perangkat modern (kalimat 5)' },
      { key: 'C', text: 'garis pantai (kalimat 10)' },
      { key: 'D', text: 'awak muda (kalimat 7)' },
      { key: 'E', text: 'pola arus (kalimat 14)' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.5, b: 1.15, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: 'C. garis pantai (kalimat 10)',
      formal: {
        alasanBenar:
          'Gabungan kata "garis pantai" telah menyatu sebagai satu istilah geografis tetap (tercatat sebagai gabungan kata khusus dalam KBBI: batas pertemuan antara daratan dan lautan). Kedua unsurnya tidak dapat disisipi kata penghubung "yang" atau dipertukarkan tanpa merusak makna istilahnya.',
        analisisStimulus:
          'Pada kalimat (10), "garis pantai" tidak merujuk pada coretan/garis fisik biasa yang digambar di atas pantai, melainkan konsep spasial tunggal (batas darat–laut). Sebaliknya, empat pilihan lainnya merupakan frasa bebas yang maknanya sekadar penjumlahan unsur pembentuknya.',
        langkahPenalaran: [
          'Lakukan uji penyisipan (sisipkan kata "yang", "dari", atau "tentang" di antara kedua kata).',
          'catatan [tentang] pelayaran → berterima (frasa bebas).',
          'perangkat [yang] modern → berterima (frasa bebas).',
          'awak [yang] muda → berterima (frasa bebas).',
          'pola [dari] arus → berterima (frasa bebas).',
          'garis [yang/dari] pantai → janggal/mengubah makna istilah tetap → PASANGAN TETAP!',
        ],
        evaluasiOpsiLain: [
          'A. "catatan pelayaran" adalah frasa endosentris bebas yang dapat diperluas menjadi "catatan panjang mengenai pelayaran".',
          'B. "perangkat modern" adalah frasa modifikatif bebas (nomina + sifat yang dapat disisipi "sangat").',
          'D. "awak muda" merupakan frasa bebas karena sifat "muda" dapat disisipi "yang masih".',
          'E. "pola arus" merupakan kombinasi bebas yang maknanya masih dapat ditelusuri terpisah per kata.',
        ],
        konsepDiuji: 'Identifikasi kata majemuk/kolokasi tetap dibandingkan frasa endosentris bebas.',
        kesimpulanAkhir:
          'Pasangan kata "garis pantai" merupakan satu-satunya gabungan kata tetap berstatus istilah tunggal di antara kelima opsi.',
      },
      caraCepat: {
        kataKunci: ['uji sisip', 'yang / tentang / sangat', 'garis pantai'],
        strategiEliminasi:
          'Sisipkan kata "yang" atau "tentang" di tengah frasa. Yang tetap enak dibaca adalah frasa BIASA (coret!). Yang terasa kaku/aneh adalah pasangan TETAP.',
        polaPenalaran: 'Tidak bisa disisipi "yang/sangat/tentang" + punya satu konsep tunggal = pasangan tetap.',
        trikCepat:
          'Pasangan tetap sering tercatat sebagai satu istilah ilmiah/geografis seperti "garis pantai", "kambing hitam", "benda langit", atau "daya listrik".',
      },
    },
  },

  // ===================== KELOMPOK 4: TEKS 4 (16–19) =====================
  {
    id: 16,
    number: 16,
    groupId: 'teks-4',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'koherensi_kalimat',
    competencyLabel: 'Koherensi & Gagasan Paragraf',
    prompt:
      'Satu kata yang paling tepat untuk menyimpulkan sifat atau nuansa paparan keseluruhan dalam bacaan tersebut adalah …',
    options: [
      { key: 'A', text: 'futuristis' },
      { key: 'B', text: 'historis' },
      { key: 'C', text: 'apresiatif' },
      { key: 'D', text: 'ekspresif' },
      { key: 'E', text: 'regulatif' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.2, b: 0.25, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'B. historis',
      formal: {
        alasanBenar:
          'Bacaan didominasi oleh penelusuran lintas waktu: keberadaan anyaman sejak abad ke-9 berdasarkan relief candi, catatan sejarawan pesisir Sumatra dan Kalimantan Selatan, arsip dagang awal abad ke-19, hingga transisi ke alat mekanis sederhana. Keseluruhan nuansa ini paling tepat dirangkum dengan kata "historis".',
        analisisStimulus:
          'Meskipun paragraf 2 turut merinci bahan, motif, dan fungsi, pijakan utama bacaan dibangun oleh bukti arkeologis, arsip dagang lampau, dan perubahan metode pengerjaan dari masa ke masa.',
        langkahPenalaran: [
          'Kumpulkan penanda waktu/sumber sejarah dalam teks: "bukti arkeologis", "relief candi", "abad ke-9", "sejarawan", "arsip dagang awal abad ke-19".',
          'Identifikasi nada penulis: informatif-objektif, bukan memuji berlebihan, mengatur hukum, atau meramalkan masa depan.',
          'Pilih kata penyimpul yang paling mencakup keseluruhan isi: "historis".',
        ],
        evaluasiOpsiLain: [
          'A. "futuristis" berfokus pada prediksi/rancangan masa depan; tidak dibahas dalam teks.',
          'C. "apresiatif" memang terdengar dekat karena menyebut mutu "dihargai tinggi", tetapi keseluruhan teks lebih bersifat deskriptif-sejarah daripada ungkapan pujian/sanjungan penulis.',
          'D. "ekspresif" berkaitan dengan luapan emosi atau gaya bahasa pribadi yang subjektif.',
          'E. "regulatif" menyangkut aturan, larangan, atau kebijakan resmi.',
        ],
        konsepDiuji: 'Menyimpulkan sifat, konteks, dan nada umum wacana dengan satu istilah adjektiva.',
        kesimpulanAkhir:
          'Kata "historis" paling akurat merangkum nuansa paparan teks anyaman Nusantara.',
      },
      caraCepat: {
        kataKunci: ['relief candi', 'abad ke-9', 'sejarawan', 'arsip dagang abad ke-19'],
        strategiEliminasi:
          'Hitung bukti dominan: 4+ petunjuk waktu sejarah muncul tegas, sementara tidak ada prediksi masa depan (A), aturan (E), maupun emosi pribadi (D).',
        polaPenalaran: 'Banyak jejak abad + arsip + candi → historis.',
        trikCepat:
          'Jangan terkecoh kata "apresiatif" hanya karena teks memaparkan budaya lokal; cek apakah penulis memakai kata sifat memuji atau sekadar memaparkan data arsip.',
      },
    },
  },
  {
    id: 17,
    number: 17,
    groupId: 'teks-4',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'morfologi_diksi',
    competencyLabel: 'Morfologi, Diksi & Ragam Bahasa',
    prompt:
      'Kalimat (9) dalam bacaan tersebut akan menjadi gramatikal dan bermakna logis apabila kedua bagian rumpang dilengkapi dengan pasangan kata …',
    options: [
      { key: 'A', text: 'sejatinya; diperluas' },
      { key: 'B', text: 'biasanya; diredam' },
      { key: 'C', text: 'mulanya; dikerjakan' },
      { key: 'D', text: 'umumnya; dioperasikan' },
      { key: 'E', text: 'kelaknya; dihindari' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.45, b: 0.7, difficultyLabel: 'Sulit' },
    explanation: {
      correctLabel: 'C. mulanya; dikerjakan',
      formal: {
        alasanBenar:
          'Konjungsi "sebelum akhirnya ... mulai ..." membangun alur transisi waktu dari fase awal ke fase berikutnya. Oleh karena itu, rumpang pertama menuntut penanda awal waktu ("mulanya"), dan rumpang kedua menuntut predikat pasif yang tepat bagi subjek "sebagian tahap pemotongan bahan" ("dikerjakan").',
        analisisStimulus:
          'Baca kalimat utuhnya setelah disisipi opsi C: "Pengerjaan anyaman mulanya mengandalkan kejelian tangan pengrajin sebelum akhirnya sebagian tahap pemotongan bahan mulai dikerjakan menggunakan alat mekanis sederhana." Makna dan struktur pasifnya sangat padu.',
        langkahPenalaran: [
          'Analisis hubungan waktu di kalimat (9): [FASE 1] sebelum akhirnya [FASE 2 mulai ...].',
          'Rumpang 1 harus selaras sebagai kontras awal terhadap "akhirnya" → "mulanya".',
          'Uji keserasian subjek–predikat pada rumpang 2: subjeknya adalah "tahap pemotongan bahan", bukan "alat mekanis". Tahap kerja "dikerjakan", bukan "dioperasikan".',
        ],
        evaluasiOpsiLain: [
          'A. "sejatinya" menyatakan hakikat (bukan urutan waktu), dan tahap pemotongan tidak cocok dipasangkan dengan "diperluas".',
          'B. "diredam" memiliki makna mengurangi intensitas suara/konflik/gelombang, tidak logis untuk tahap pemotongan.',
          'D. mengecoh karena "umumnya" terasa natural di rumpang 1, tetapi "dioperasikan" salah secara kolokasi — yang dioperasikan adalah alat/mesin, bukan "tahap pemotongan bahan".',
          'E. "kelaknya" merujuk masa depan sehingga bertabrakan secara kronologis dengan "sebelum akhirnya mulai".',
        ],
        konsepDiuji: 'Kohesi temporal kalimat rumpang dan ketepatan kolokasi verba pasif terhadap subjek.',
        kesimpulanAkhir:
          'Pasangan "mulanya; dikerjakan" memenuhi ketepatan makna waktu sekaligus keserasian gramatikal kalimat (9).',
      },
      caraCepat: {
        kataKunci: ['sebelum akhirnya', 'mulanya', 'tahap pemotongan bahan', 'dikerjakan'],
        strategiEliminasi:
          'Cek pasangan kata rumpang 2 terhadap subjek "tahap pemotongan": apakah tahap "diredam"? Tidak. "Dihindari"? Tidak. "Dioperasikan"? Salah kolokasi! Tersisa "dikerjakan" → C!',
        polaPenalaran: 'Pasangan waktu: mulanya ... sebelum akhirnya ... | Kolokasi: tahap → dikerjakan.',
        trikCepat:
          'Pada soal rumpang ganda, uji dulu kecocokan RUMPANG 2 dengan kata benda tepat di depannya — sering kali langsung menggugurkan 4 opsi sekaligus.',
      },
    },
  },
  {
    id: 18,
    number: 18,
    groupId: 'teks-4',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'analogi_logika',
    competencyLabel: 'Analogi Verbal & Penalaran Kode',
    prompt:
      'Berdasarkan konteks bacaan, hubungan kata "masyarakat pesisir" dan "tikar anyaman" memiliki kesamaan pola hubungan dengan pasangan kata …',
    options: [
      { key: 'A', text: 'laboratorium dan mikroskop' },
      { key: 'B', text: 'nelayan dan jaring' },
      { key: 'C', text: 'kanvas dan kuas' },
      { key: 'D', text: 'hutan dan rotan' },
      { key: 'E', text: 'perdagangan dan barter' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.4, b: 0.6, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'B. nelayan dan jaring',
      formal: {
        alasanBenar:
          'Relasi antara "masyarakat pesisir" dan "tikar anyaman" adalah [SUBJEK PENGGUNA/KOMUNITAS] → [BENDA PERLENGKAPAN KHAS yang digunakan]. Pola yang paling sejajar adalah "nelayan" (subjek pengguna/profesi) → "jaring" (benda perlengkapan khas yang digunakan).',
        analisisStimulus:
          'Kalimat (2) dan (5) menempatkan masyarakat pesisir/komunitas bahari sebagai pelaku budaya yang menghasilkan dan memanfaatkan benda kriya tikar anyaman.',
        langkahPenalaran: [
          'Rumuskan jembatan relasi yang ketat dan spesifik: "X (manusia/komunitas) menggunakan Y (benda perlengkapan khas)".',
          'Uji opsi A: laboratorium bukan manusia/pengguna, melainkan ruang/tempat.',
          'Uji opsi B: nelayan (manusia) menggunakan jaring (benda khas) → SESUAI.',
          'Uji opsi C: kanvas adalah media benda mati, bukan pengguna.',
          'Uji opsi D: hutan adalah sumber alam tempat bahan mentah (rotan) tumbuh.',
          'Uji opsi E: perdagangan adalah aktivitas, barter adalah bentuk/sistemnya.',
        ],
        evaluasiOpsiLain: [
          'A menjebak karena sama-sama berkaitan dengan benda khas, tetapi posisi kiri diisi "tempat", bukan "pengguna/manusia".',
          'C menampilkan pasangan media–alat (benda mati dengan benda mati).',
          'D menampilkan relasi asal ekosistem–bahan baku mentah.',
          'E menampilkan relasi kegiatan ekonomi–metode pertukaran.',
        ],
        konsepDiuji: 'Analogi verbal presisi dengan pengujian kategori ontologis (pelaku vs tempat/benda).',
        kesimpulanAkhir:
          'Pasangan "nelayan dan jaring" mereplikasi arah serta kelas kata relasi "masyarakat pesisir : tikar anyaman".',
      },
      caraCepat: {
        kataKunci: ['manusia → benda', 'nelayan → jaring'],
        strategiEliminasi:
          'Tandai kata pertama: "masyarakat pesisir" = MANUSIA/ORANG. Coret tempat (laboratorium), media (kanvas), alam (hutan), kegiatan (perdagangan). Sisa B!',
        polaPenalaran: 'Selalu cek KATEGORI kata kiri dulu sebelum membaca kata kanan.',
        trikCepat:
          'Trik anti-jebakan analogi: 80% distraktor berhasil menggugurkan siswa hanya karena menukar "pelaku" dengan "tempat".',
      },
    },
  },
  {
    id: 19,
    number: 19,
    groupId: 'teks-4',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'semantik_makna',
    competencyLabel: 'Semantik & Relasi Makna',
    prompt: 'Kata "tumbuh" pada kalimat (3) memiliki kedekatan makna kontekstual dengan kata …',
    options: [
      { key: 'A', text: 'mekar' },
      { key: 'B', text: 'berkembang' },
      { key: 'C', text: 'menjalar' },
      { key: 'D', text: 'bersemi' },
      { key: 'E', text: 'bertambah' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.15, b: -0.1, difficultyLabel: 'Menengah' },
    explanation: {
      correctLabel: 'B. berkembang',
      formal: {
        alasanBenar:
          'Dalam kalimat (3), subjek yang dikenai kata "tumbuh" adalah "teknik anyaman" (konsep keterampilan/budaya, bukan tanaman biologis). Padanan kontekstual yang paling baku dan tepat adalah "berkembang".',
        analisisStimulus:
          'Kalimat (3) berbunyi: "... teknik anyaman telah tumbuh sejak abad ke-9 untuk kebutuhan rumah tangga maupun upacara adat." Selain itu, kalimat (2) memperkuat medan makna ini dengan memakai frasa "berkembang luas".',
        langkahPenalaran: [
          'Cek subjek kalimat: "teknik anyaman" (entitas abstrak/budaya).',
          'Singkirkan kata kerja yang hanya cocok secara biologis/fisik untuk tanaman atau benda.',
          'Uji substitusi: "teknik anyaman telah berkembang sejak abad ke-9" → sangat baku dan alami.',
        ],
        evaluasiOpsiLain: [
          'A. "mekar" berkolokasi dengan bunga atau adonan; kurang lazim untuk "teknik".',
          'C. "menjalar" menyiratkan gerak fisik merambat (seperti api, tanaman, atau penyakit).',
          'D. "bersemi" lebih sering dipakai secara puitis untuk perasaan, harapan, atau tunas.',
          'E. "bertambah" berfokus pada akumulasi kuantitas angka/volume, bukan kemajuan dan perluasan praktik teknik.',
        ],
        konsepDiuji: 'Sinonim kontekstual berdasarkan kolokasi dengan subjek abstrak.',
        kesimpulanAkhir:
          'Kata "berkembang" merupakan padanan kontekstual paling tepat bagi kata "tumbuh" pada kalimat (3).',
      },
      caraCepat: {
        kataKunci: ['teknik anyaman', 'sejak abad ke-9', 'berkembang'],
        strategiEliminasi:
          'Buang sinonim biologis tanaman (mekar, menjalar, bersemi). Sisa "berkembang" vs "bertambah". Untuk "teknik/budaya", kita selalu memakai "berkembang".',
        polaPenalaran: 'Tumbuh + tanaman = besar/mekar | Tumbuh + teknik/tradisi = berkembang.',
        trikCepat:
          'Selalu baca kata tepat sebelum verba! Kata "teknik" langsung membuang 3 pengecoh biologis sekaligus.',
      },
    },
  },

  // ===================== KELOMPOK 5: BAHASA KODE (20) =====================
  {
    id: 20,
    number: 20,
    groupId: 'kode-20',
    format: 'multiple_choice',
    lang: 'id-ID',
    competency: 'analogi_logika',
    competencyLabel: 'Analogi Verbal & Penalaran Kode',
    prompt:
      'Berdasarkan pola pemetaan simbol dan urutan sintaksis sistem kode pada tabel tersebut, bagaimana cara menuliskan kalimat "Kurator menguji dokumen"?',
    options: [
      { key: 'A', text: '378' },
      { key: 'B', text: '387' },
      { key: 'C', text: '783' },
      { key: 'D', text: '789' },
      { key: 'E', text: '583' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.85, b: 1.75, difficultyLabel: 'Sangat Sulit' },
    explanation: {
      correctLabel: 'C. 783',
      formal: {
        alasanBenar:
          'Dari eliminasi empat baris data, setiap kata memetakan satu digit unik dengan urutan sintaksis terbalik P – O – S (Predikat – Objek – Subjek), bukan S – P – O. Karena "menguji" = 7, "dokumen" = 8, dan kata baru "Kurator" diwakili digit baru (3), maka kode "Kurator menguji dokumen" adalah 783.',
        analisisStimulus:
          'Eliminasi berpasangan:\n• Baris 1 (729: Analis menguji hipotesis) vs Baris 2 (724: Peneliti menguji hipotesis) → berbeda di digit ke-3: 9 = Analis, 4 = Peneliti.\n• Baris 1 (729) vs Baris 3 (529: Analis membaca hipotesis) → berbeda di digit ke-1: 7 = menguji, 5 = membaca.\n• Sisa elemen bersama Baris 1–3 → 2 = hipotesis.\n• Substitusi ke Baris 4 (584: Peneliti membaca dokumen) → 5 = membaca, 4 = Peneliti, maka 8 = dokumen.',
        langkahPenalaran: [
          'Susun kamus digit hasil eliminasi: 7 = menguji (P), 5 = membaca (P), 2 = hipotesis (O), 8 = dokumen (O), 9 = Analis (S), 4 = Peneliti (S).',
          'Verifikasi urutan posisi digit terhadap peran sintaksis pada semua baris: Baris 1 = 7(P)–2(O)–9(S); Baris 2 = 7(P)–2(O)–4(S); Baris 3 = 5(P)–2(O)–9(S); Baris 4 = 5(P)–8(O)–4(S).',
          'Konfirmasi aturan tetap sistem kode: urutan selalu [Predikat][Objek][Subjek].',
          'Terjemahkan target "Kurator menguji dokumen": menguji(P) = 7, dokumen(O) = 8, Kurator(S, kata baru → digit belum terpakai yaitu 3).',
          'Rakit sesuai urutan P–O–S: 7 + 8 + 3 = 783.',
        ],
        evaluasiOpsiLain: [
          'A. 378 menjebak peserta yang berhasil memetakan kata baru (3), tetapi lupa membalik urutan sintaksis dari S–P–O menjadi P–O–S.',
          'B. 387 menggunakan urutan S–O–P yang tidak sesuai dengan satu pun baris data.',
          'D. 789 menggunakan digit 9 ("Analis"), bukan digit baru untuk "Kurator".',
          'E. 583 menukar "menguji" (7) dengan "membaca" (5).',
        ],
        konsepDiuji: 'Penalaran deduktif matriks, eliminasi kode bahasa buatan, dan identifikasi inversi sintaksis.',
        kesimpulanAkhir:
          'Kode tunggal yang konsisten dengan seluruh aturan pemetaan dan urutan P–O–S adalah 783.',
      },
      caraCepat: {
        kataKunci: ['P – O – S', '7 = menguji', '8 = dokumen', 'digit baru = 3'],
        strategiEliminasi:
          'Cek digit posisi 1 dan 2: semua kalimat "menguji" diawali 7 (coret A, B, E!). Tersisa C (783) vs D (789). "9" sudah dipakai untuk "Analis", jadi "Kurator" wajib angka baru (3) → 783!',
        polaPenalaran: 'Bandingkan baris kembar untuk mengunci posisi Predikat di depan, Objek di tengah, Subjek di belakang.',
        trikCepat:
          'Jebakan terbesar soal kode modern SNBT bukan lagi mencari arti kata, melainkan URUTAN posisi digitnya (di sini P–O–S)!',
      },
    },
  },
];

export const QUESTION_BY_NUMBER = new Map<number, Question>(
  QUESTIONS.map((q) => [q.number, q])
);
