import { LMSState } from '../types/lms';

export const ASSETS = {
  heroClassroom: '/src/assets/images/hero_lms_classroom_1797305583396.jpg',
  informatikaCoding: '/src/assets/images/feature_informatika_coding_1797309224464.jpg',
  avatarGuru: '/src/assets/images/avatar_guru_suciati_1797305583660.jpg',
  avatarSiswa: '/src/assets/images/avatar_student_rizky_1797305583935.jpg',
};

export const INITIAL_LMS_STATE: LMSState = {
  users: [
    {
      id: 'guru-1',
      fullName: 'Alisha Amaliah',
      email: 'alisha@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'alisha',
      password: 'password123',
      role: 'guru',
      avatarUrl: ASSETS.avatarGuru,
    },
    {
      id: 'siswa-1',
      fullName: 'Nadia Putri',
      email: 'nadia@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'nadia',
      password: 'password123',
      role: 'siswa',
      avatarUrl: ASSETS.avatarSiswa,
    },
    {
      id: 'siswa-2',
      fullName: 'Bagas Pratama',
      email: 'bagas@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'bagas',
      password: 'password123',
      role: 'siswa',
    },
    {
      id: 'siswa-3',
      fullName: 'Siti Rahmawati',
      email: 'siti@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'siti',
      password: 'password123',
      role: 'siswa',
    },
    {
      id: 'siswa-4',
      fullName: 'Dimas Saputra',
      email: 'dimas@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'dimas',
      password: 'password123',
      role: 'siswa',
    },
    {
      id: 'siswa-5',
      fullName: 'Aulia Maharani',
      email: 'aulia@smkn1.sch.id',
      school: 'SMK Negeri 1 Nusantara',
      username: 'aulia',
      password: 'password123',
      role: 'siswa',
    },
  ],
  classes: [
    {
      id: 'kelas-1',
      name: 'Informatika XI TKJ 1',
      subject: 'Informatika SMK Kelas XI',
      grade: 'Kelas XI',
      description:
        'Kelas digital pembelajaran Informatika SMK Kelas XI Semester Genap: Berpikir Komputasional, Struktur Data, Jaringan Komputer, Basis Data, dan Keamanan Siber.',
      code: 'INF-XI-TKJ1',
      teacherId: 'guru-1',
      studentIds: ['siswa-1', 'siswa-2', 'siswa-3', 'siswa-4'],
      createdAt: '2026-07-15',
    },
    {
      id: 'kelas-2',
      name: 'Informatika XI RPL 2',
      subject: 'Informatika SMK Kelas XI',
      grade: 'Kelas XI',
      description:
        'Kelas kolaboratif Informatika Kelas XI untuk jurusan Rekayasa Perangkat Lunak dengan fokus perancangan algoritma, struktur data, dan SQL.',
      code: 'INF-XI-RPL2',
      teacherId: 'guru-1',
      studentIds: ['siswa-4', 'siswa-5'],
      createdAt: '2026-07-18',
    },
  ],
  materials: [
    {
      id: 'mat-1',
      classId: 'kelas-1',
      title: 'Berpikir Komputasional & Algoritma',
      topicOrder: 1,
      estimatedMinutes: 35,
      objectives: [
        'Memahami empat pilar berpikir komputasional: dekomposisi, pengenalan pola, abstraksi, dan algoritma.',
        'Membaca serta merancang diagram alir (flowchart) dengan percabangan kondisi IF-ELSE.',
        'Menelusuri alur eksekusi algoritma pseudocode secara runtut.',
      ],
      summary:
        'Berpikir komputasional adalah pendekatan pemecahan masalah secara sistematis agar dapat diproses oleh manusia maupun komputer. Algoritma merupakan urutan langkah logis dan terbatas untuk menyelesaikan masalah, yang sering divisualisasikan menggunakan diagram alir (flowchart) dengan simbol terminator, proses, dan belah ketupat untuk percabangan kondisi.',
      formulaHighlight: 'IF (nilai >= 75) THEN status = "Lulus" ELSE status = "Remedial"',
      diagramType: 'flowchart',
      examples: [
        {
          question:
            'Sebuah sistem ujian SMK menetapkan batas ketuntasan minimal (KKM) sebesar 75. Bagaimana logika pseudocode untuk menentukan status siswa dengan nilai 82?',
          steps: [
            'Terima masukan variabel nilai = 82.',
            'Evaluasi syarat kondisi percabangan: apakah 82 >= 75? Hasilnya Benar (True).',
            'Eksekusi cabang Benar dan tampilkan keluaran status "Lulus".',
          ],
          answer: 'Status = "Lulus"',
        },
        {
          question:
            'Sebutkan urutan 4 pilar berpikir komputasional saat merancang aplikasi kasir sekolah!',
          steps: [
            'Dekomposisi: memecah aplikasi menjadi modul login, input barang, hitung total, dan cetak struk.',
            'Pengenalan Pola: mengenali kesamaan rumus diskon dan pajak di setiap transaksi.',
            'Abstraksi: hanya menyimpan atribut penting seperti kode, nama, dan harga barang.',
            'Algoritma: menyusun langkah perhitungan total bayar secara berurutan.',
          ],
          answer: 'Dekomposisi → Pengenalan Pola → Abstraksi → Algoritma',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-1a',
          prompt: 'Simbol belah ketupat (diamond) pada flowchart berfungsi untuk menyatakan...',
          options: [
            'Mulai dan Selesai program',
            'Proses perhitungan variabel',
            'Pengambilan keputusan atau percabangan kondisi',
            'Pencetakan laporan ke layar',
          ],
          correctIndex: 2,
          explanation: 'Belah ketupat (decision) digunakan untuk memeriksa kondisi benar/salah (IF-ELSE).',
        },
        {
          id: 'pq-1b',
          prompt: 'Proses menyaring informasi penting dan mengabaikan detail yang tidak relevan disebut...',
          options: ['Dekomposisi', 'Abstraksi', 'Iterasi', 'Kompilasi'],
          correctIndex: 1,
          explanation: 'Abstraksi berfokus pada ciri inti permasalahan dan menyembunyikan detail yang tidak diperlukan.',
        },
      ],
      createdAt: '2026-08-01',
      completedByStudentIds: ['siswa-1', 'siswa-2', 'siswa-3'],
    },
    {
      id: 'mat-2',
      classId: 'kelas-1',
      title: 'Struktur Data: Stack & Queue',
      topicOrder: 2,
      estimatedMinutes: 40,
      objectives: [
        'Membedakan prinsip kerja LIFO pada Stack dan FIFO pada Queue.',
        'Melakukan simulasi operasi dasar Push, Pop, Enqueue, dan Dequeue.',
        'Mengidentifikasi penerapan Stack dan Queue pada sistem komputer nyata.',
      ],
      summary:
        'Struktur data mengatur cara penyimpanan dan pengambilan data di memori secara efisien. Stack (tumpukan) bekerja dengan prinsip LIFO (Last In, First Out): elemen terakhir yang masuk melalui operasi Push akan menjadi elemen pertama yang keluar saat Pop, seperti fitur Undo pada editor teks. Queue (antrean) bekerja dengan prinsip FIFO (First In, First Out): elemen pertama yang masuk lewat Enqueue keluar pertama lewat Dequeue, seperti antrean cetak printer.',
      formulaHighlight: 'Stack: LIFO (Push / Pop)   |   Queue: FIFO (Enqueue / Dequeue)',
      diagramType: 'stack_queue',
      examples: [
        {
          question:
            'Sebuah Stack kosong menerima operasi berturut-turut: Push(10), Push(25), Pop(), Push(40). Data apakah yang berada di posisi paling atas (Top)?',
          steps: [
            'Push(10) → isi stack: [10].',
            'Push(25) → isi stack: [10, 25].',
            'Pop() → mengeluarkan elemen teratas (25), isi stack: [10].',
            'Push(40) → menambahkan 40 di puncak, isi stack: [10, 40].',
          ],
          answer: 'Elemen paling atas (Top) adalah 40',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-2a',
          prompt: 'Fitur tombol "Back" pada peramban web dan tombol "Undo" memanfaatkan struktur data...',
          options: ['Queue (FIFO)', 'Stack (LIFO)', 'Graph Berarah', 'Hash Table'],
          correctIndex: 1,
          explanation: 'Aksi terbaru selalu dibatalkan terlebih dahulu sesuai prinsip Last In, First Out (LIFO).',
        },
        {
          id: 'pq-2b',
          prompt: 'Pada antrean Queue berisi [A, B, C] dengan A di depan (Front), hasil operasi Dequeue() adalah...',
          options: ['Menghapus dan mengambil A', 'Menghapus dan mengambil C', 'Menambah A di belakang', 'Menukar posisi A dan C'],
          correctIndex: 0,
          explanation: 'Queue menggunakan prinsip FIFO, sehingga elemen paling depan (A) keluar terlebih dahulu.',
        },
      ],
      createdAt: '2026-08-05',
      completedByStudentIds: ['siswa-1', 'siswa-2'],
    },
    {
      id: 'mat-3',
      classId: 'kelas-1',
      title: 'Jaringan Komputer & Topologi',
      topicOrder: 3,
      estimatedMinutes: 35,
      objectives: [
        'Mengenal jenis topologi jaringan lokal (Star, Bus, Ring, dan Mesh).',
        'Memahami fungsi perangkat Switch, Router, dan alamat IPv4 dalam LAN.',
        'Menganalisis jalur pengiriman paket data antar perangkat di jaringan sekolah.',
      ],
      summary:
        'Jaringan komputer menghubungkan dua atau lebih perangkat agar dapat bertukar data dan berbagi sumber daya. Pada jaringan sekolah modern, topologi Star paling umum digunakan karena setiap komputer terhubung ke pusat Switch sehingga kerusakan satu kabel tidak memutus seluruh jaringan. Untuk menghubungkan jaringan lokal (LAN) ke internet, digunakan Router yang meneruskan paket berdasarkan alamat IP.',
      formulaHighlight: 'IPv4 Kelas C: 192.168.1.10 / 255.255.255.0   |   Ping = Cek Konektivitas',
      diagramType: 'network',
      examples: [
        {
          question:
            'Di laboratorium TKJ terdapat 24 komputer siswa yang semuanya terhubung ke satu Switch pusat. Jika kabel komputer PC-05 terputus, bagaimana kondisi komputer lainnya?',
          steps: [
            'Identifikasi topologi jaringan: terhubung ke satu titik pusat Switch berarti Topologi Star.',
            'Pada topologi Star, setiap node memiliki jalur kabel khusus (dedicated) ke Switch.',
            'Gangguan pada kabel PC-05 hanya memengaruhi PC-05, sedangkan 23 komputer lain tetap aktif.',
          ],
          answer: 'Komputer lain tetap terhubung normal tanpa terganggu',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-3a',
          prompt: 'Perangkat jaringan yang bertugas menghubungkan beberapa jaringan berbeda dan menentukan rute paket ke internet adalah...',
          options: ['Repeater', 'Router', 'Hub', 'Access Cable'],
          correctIndex: 1,
          explanation: 'Router melakukan perutean (routing) paket data antar jaringan berdasarkan alamat IP tujuan.',
        },
      ],
      createdAt: '2026-08-10',
      completedByStudentIds: ['siswa-2'],
    },
    {
      id: 'mat-4',
      classId: 'kelas-1',
      title: 'Basis Data Relasional (SQL)',
      topicOrder: 4,
      estimatedMinutes: 45,
      objectives: [
        'Memahami konsep tabel, baris (record), kolom (field), dan Primary Key.',
        'Menuliskan perintah dasar SQL SELECT, FROM, dan WHERE untuk menyaring data.',
        'Menghubungkan dua tabel relasional menggunakan Foreign Key.',
      ],
      summary:
        'Basis data relasional menyimpan data secara terstruktur dalam bentuk tabel yang terdiri atas baris (record) dan kolom (atribut). Setiap tabel memiliki Primary Key sebagai pengenal unik setiap baris agar tidak terjadi duplikasi data. Bahasa standar SQL (Structured Query Language) digunakan untuk mengambil dan menyaring data secara cepat menggunakan klausa SELECT, FROM, dan WHERE.',
      formulaHighlight: 'SELECT nama, nilai FROM siswa WHERE jurusan = "TKJ" AND nilai >= 80;',
      diagramType: 'database',
      examples: [
        {
          question:
            'Dari tabel "siswa" yang memiliki kolom (nis, nama, kelas, nilai), tuliskan query SQL untuk menampilkan nama siswa yang nilainya di atas 85!',
          steps: [
            'Pilih kolom yang ingin ditampilkan dengan SELECT nama, nilai.',
            'Tentukan sumber tabel dengan FROM siswa.',
            'Tambahkan syarat penyaringan dengan WHERE nilai > 85.',
          ],
          answer: 'SELECT nama, nilai FROM siswa WHERE nilai > 85;',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-4a',
          prompt: 'Klausa SQL yang digunakan untuk menyaring baris data berdasarkan kriteria tertentu adalah...',
          options: ['ORDER BY', 'WHERE', 'GROUP TO', 'INSERT'],
          correctIndex: 1,
          explanation: 'Klausa WHERE menyaring baris agar hanya data yang memenuhi kondisi yang ditampilkan.',
        },
      ],
      createdAt: '2026-08-14',
      completedByStudentIds: [],
    },
    {
      id: 'mat-5',
      classId: 'kelas-1',
      title: 'Keamanan Siber & Kriptografi Dasar',
      topicOrder: 5,
      estimatedMinutes: 35,
      objectives: [
        'Memahami prinsip dasar keamanan informasi: Confidentiality, Integrity, Availability (CIA Triad).',
        'Mengenali teknik enkripsi klasik Caesar Cipher untuk mengubah plaintext menjadi ciphertext.',
        'Menerapkan kebiasaan keamanan akun seperti kata sandi kuat dan autentikasi dua faktor.',
      ],
      summary:
        'Keamanan siber melindungi sistem komputer dan data dari akses tidak sah atau pencurian. Salah satu pilar utamanya adalah kerahasiaan (Confidentiality) yang sering dijaga melalui kriptografi. Pada kriptografi Caesar Cipher, setiap huruf pada teks asli (plaintext) digeser sejauh kunci K langkah dalam alfabet untuk menghasilkan teks sandi (ciphertext).',
      formulaHighlight: 'Enkripsi: E(x) = (x + K) mod 26   |   Dekripsi: D(x) = (x - K) mod 26',
      diagramType: 'cipher',
      examples: [
        {
          question:
            'Enkripsikan kata "SMK" menggunakan Caesar Cipher dengan kunci pergeseran K = 3!',
          steps: [
            'Huruf S digeser 3 langkah maju: S → T → U → V.',
            'Huruf M digeser 3 langkah maju: M → N → O → P.',
            'Huruf K digeser 3 langkah maju: K → L → M → N.',
          ],
          answer: 'Ciphertext = "VPN"',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-5a',
          prompt: 'Jika plaintext "DATA" dienkripsi dengan Caesar Cipher kunci geser K = 1, maka ciphertext-nya adalah...',
          options: ['EBUB', 'CZSZ', 'FCWC', 'EBUA'],
          correctIndex: 0,
          explanation: 'Setiap huruf maju 1 posisi: D→E, A→B, T→U, A→B sehingga menjadi EBUB.',
        },
      ],
      createdAt: '2026-08-18',
      completedByStudentIds: [],
    },
    {
      id: 'mat-6',
      classId: 'kelas-2',
      title: 'Pengenalan Pemrograman Python & Fungsi',
      topicOrder: 1,
      estimatedMinutes: 30,
      objectives: [
        'Menuliskan fungsi modular menggunakan kata kunci def pada Python.',
        'Memahami alur pengiriman parameter dan nilai kembalian (return).',
      ],
      summary:
        'Pemrograman modular membagi kode menjadi fungsi-fungsi kecil yang dapat dipanggil ulang sehingga lebih rapi, mudah diuji, dan minim kesalahan.',
      formulaHighlight: 'def hitung_nilai(tugas, kuis): return (tugas + kuis) / 2',
      diagramType: 'flowchart',
      examples: [
        {
          question: 'Jika fungsi hitung_nilai(80, 90) dipanggil, berapakah nilai keluarannya?',
          steps: ['Jumlahkan 80 + 90 = 170', 'Bagi 2: 170 / 2 = 85'],
          answer: '85',
        },
      ],
      practiceQuestions: [
        {
          id: 'pq-6a',
          prompt: 'Kata kunci dalam bahasa Python untuk mendefinisikan sebuah fungsi baru adalah...',
          options: ['func', 'define', 'def', 'function'],
          correctIndex: 2,
          explanation: 'Python menggunakan kata kunci def diikuti nama fungsi dan parameter.',
        },
      ],
      createdAt: '2026-08-19',
      completedByStudentIds: ['siswa-4', 'siswa-5'],
    },
  ],
  assignments: [
    {
      id: 'tgs-1',
      classId: 'kelas-1',
      title: 'Tugas 1: Perancangan Flowchart & Simulasi Stack',
      description:
        'Kerjakan 2 soal berikut dan tuliskan langkah penyelesaiannya:\n1. Buatlah pseudocode untuk menentukan apakah sebuah bilangan bulat merupakan bilangan genap atau ganjil.\n2. Diketahui Stack awal kosong. Jika dilakukan Push("A"), Push("B"), Pop(), Push("C"), Push("D"), Pop(), tuliskan isi akhir Stack dari bawah ke atas!',
      dueDate: '2026-12-22',
      maxScore: 100,
      createdAt: '2026-12-01',
    },
    {
      id: 'tgs-2',
      classId: 'kelas-1',
      title: 'Tugas 2: Studi Kasus Query SQL & Topologi Lab TKJ',
      description:
        'Jawablah pertanyaan berikut:\na) Tuliskan query SQL untuk menampilkan seluruh nama siswa pada tabel "siswa" yang berasal dari kelas "XI TKJ 1" dengan nilai >= 80.\nb) Jelaskan mengapa topologi Star dengan Switch lebih disarankan dibanding topologi Bus untuk lab komputer sekolah.',
      dueDate: '2026-12-28',
      maxScore: 100,
      createdAt: '2026-12-08',
    },
  ],
  submissions: [
    {
      id: 'sub-1',
      assignmentId: 'tgs-1',
      studentId: 'siswa-1',
      answerText:
        '1. INPUT n; IF (n MOD 2 == 0) THEN PRINT "Genap" ELSE PRINT "Ganjil".\n2. Urutan: [A] -> [A, B] -> [A] -> [A, C] -> [A, C, D] -> [A, C]. Jadi isi akhir dari bawah ke atas adalah A dan C.',
      attachmentName: 'jawaban_algoritma_nadia.pdf',
      submittedAt: '2026-12-05',
      score: 94,
      feedback: 'Pseudocode dan simulasi penelusuran Stack sangat tepat dan rapi. Pertahankan!',
      gradedAt: '2026-12-06',
    },
    {
      id: 'sub-2',
      assignmentId: 'tgs-1',
      studentId: 'siswa-2',
      answerText:
        '1. INPUT angka; jika angka % 2 == 0 cetak Genap, selain itu cetak Ganjil.\n2. Isi akhir Stack: [A, C].',
      attachmentName: 'tugas1_bagas.txt',
      submittedAt: '2026-12-06',
    },
    {
      id: 'sub-3',
      assignmentId: 'tgs-1',
      studentId: 'siswa-3',
      answerText:
        '1. IF n / 2 == 0 THEN Genap.\n2. Isi akhir Stack: [A, C].',
      submittedAt: '2026-12-07',
      score: 78,
      feedback: 'Nomor 2 sudah benar. Pada nomor 1 gunakan operator sisa bagi (MOD / %) bukan pembagian biasa (/).',
      gradedAt: '2026-12-08',
    },
  ],
  quizzes: [
    {
      id: 'kuis-1',
      classId: 'kelas-1',
      title: 'Kuis 1: Berpikir Komputasional & Struktur Data',
      description: 'Evaluasi pemahaman konsep flowchart, pseudocode, Stack (LIFO), dan Queue (FIFO).',
      durationMinutes: 15,
      createdAt: '2026-12-03',
      questions: [
        {
          id: 'q1-1',
          prompt: 'Memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah dikelola dalam berpikir komputasional disebut...',
          options: ['Abstraksi', 'Dekomposisi', 'Pengenalan Pola', 'Algoritma'],
          correctIndex: 1,
          explanation: 'Dekomposisi memecah permasalahan kompleks menjadi sub-masalah yang lebih sederhana.',
        },
        {
          id: 'q1-2',
          prompt: 'Prinsip kerja struktur data Stack adalah...',
          options: ['First In First Out', 'Last In First Out', 'Random Access', 'Priority Queue'],
          correctIndex: 1,
          explanation: 'Stack menggunakan prinsip LIFO (Last In, First Out): elemen terakhir masuk keluar pertama.',
        },
        {
          id: 'q1-3',
          prompt: 'Operasi untuk menambahkan elemen baru ke dalam struktur data Queue disebut...',
          options: ['Pop', 'Peek', 'Enqueue', 'Dequeue'],
          correctIndex: 2,
          explanation: 'Enqueue menambahkan elemen di bagian belakang (Rear) Queue.',
        },
        {
          id: 'q1-4',
          prompt: 'Diketahui Stack awal [5, 12]. Jika dilakukan Pop() lalu Push(20), isi Stack sekarang adalah...',
          options: ['[5, 20]', '[12, 20]', '[20, 12]', '[5, 12, 20]'],
          correctIndex: 0,
          explanation: 'Pop() mengeluarkan 12 sehingga tersisa [5], lalu Push(20) menghasilkan [5, 20].',
        },
      ],
    },
    {
      id: 'kuis-2',
      classId: 'kelas-1',
      title: 'Kuis 2: Jaringan, SQL & Keamanan Siber',
      description: 'Uji kompetensi topologi jaringan, dasar query SQL, dan kriptografi Caesar Cipher.',
      durationMinutes: 20,
      createdAt: '2026-12-10',
      questions: [
        {
          id: 'q2-1',
          prompt: 'Topologi jaringan yang menggunakan Switch sebagai pusat penghubung semua komputer klien adalah...',
          options: ['Topologi Bus', 'Topologi Ring', 'Topologi Star', 'Topologi Line'],
          correctIndex: 2,
          explanation: 'Topologi Star menghubungkan setiap node ke perangkat pusat seperti Switch.',
        },
        {
          id: 'q2-2',
          prompt: 'Perintah SQL yang benar untuk mengambil seluruh kolom dari tabel "nilai" adalah...',
          options: ['GET * FROM nilai;', 'SELECT * FROM nilai;', 'SHOW ALL nilai;', 'FETCH * IN nilai;'],
          correctIndex: 1,
          explanation: 'Sintaks standar SQL untuk mengambil seluruh kolom adalah SELECT * FROM nama_tabel.',
        },
        {
          id: 'q2-3',
          prompt: 'Kolom yang menjamin setiap baris data pada tabel basis data bernilai unik disebut...',
          options: ['Secondary Key', 'Primary Key', 'Index Key', 'Public Key'],
          correctIndex: 1,
          explanation: 'Primary Key menjadi identitas unik yang membedakan setiap record pada tabel.',
        },
        {
          id: 'q2-4',
          prompt: 'Plaintext "ABC" jika dienkripsi dengan Caesar Cipher kunci geser K = 2 akan menjadi...',
          options: ['CDE', 'BCD', 'DEF', 'ZAB'],
          correctIndex: 0,
          explanation: 'Geser 2 huruf maju: A→C, B→D, C→E sehingga menjadi CDE.',
        },
      ],
    },
  ],
  quizAttempts: [
    {
      id: 'qa-1',
      quizId: 'kuis-1',
      studentId: 'siswa-1',
      answers: [1, 1, 2, 0],
      score: 100,
      correctCount: 4,
      totalQuestions: 4,
      completedAt: '2026-12-04',
    },
    {
      id: 'qa-2',
      quizId: 'kuis-1',
      studentId: 'siswa-2',
      answers: [1, 1, 0, 0],
      score: 75,
      correctCount: 3,
      totalQuestions: 4,
      completedAt: '2026-12-04',
    },
    {
      id: 'qa-3',
      quizId: 'kuis-1',
      studentId: 'siswa-3',
      answers: [1, 0, 2, 0],
      score: 75,
      correctCount: 3,
      totalQuestions: 4,
      completedAt: '2026-12-05',
    },
    {
      id: 'qa-4',
      quizId: 'kuis-1',
      studentId: 'siswa-4',
      answers: [0, 1, 2, 2],
      score: 50,
      correctCount: 2,
      totalQuestions: 4,
      completedAt: '2026-12-06',
    },
  ],
  announcements: [
    {
      id: 'ann-1',
      classId: 'kelas-1',
      authorId: 'guru-1',
      title: 'Persiapan Praktikum SQL & Keamanan Siber Minggu Depan',
      content:
        'Anak-anak kelas XI TKJ 1, silakan pelajari modul Basis Data Relasional (SQL) dan Keamanan Siber serta selesaikan Kuis 2 sebelum hari Jumat pukul 21.00 WIB.',
      createdAt: '2026-12-12',
    },
    {
      id: 'ann-2',
      classId: 'kelas-1',
      authorId: 'guru-1',
      title: 'Pembahasan Tugas 1 Sudah Dapat Dilihat',
      content:
        'Bagi yang sudah mengumpulkan Tugas 1, sebagian nilai dan umpan balik sudah Ibu Alisha berikan di menu Tugas. Silakan cek catatan perbaikannya ya.',
      createdAt: '2026-12-08',
    },
  ],
  activities: [
    {
      id: 'act-1',
      classId: 'kelas-1',
      actorName: 'Nadia Putri',
      actorRole: 'siswa',
      action: 'Menyelesaikan materi Struktur Data: Stack & Queue',
      timestamp: '2 jam lalu',
    },
    {
      id: 'act-2',
      classId: 'kelas-1',
      actorName: 'Bagas Pratama',
      actorRole: 'siswa',
      action: 'Mengumpulkan Tugas 1: Perancangan Flowchart & Simulasi Stack',
      timestamp: '5 jam lalu',
    },
    {
      id: 'act-3',
      classId: 'kelas-1',
      actorName: 'Alisha Amaliah',
      actorRole: 'guru',
      action: 'Mempublikasikan Kuis 2: Jaringan, SQL & Keamanan Siber',
      timestamp: '1 hari lalu',
    },
    {
      id: 'act-4',
      classId: 'kelas-1',
      actorName: 'Siti Rahmawati',
      actorRole: 'siswa',
      action: 'Meraih nilai 75 pada Kuis 1: Berpikir Komputasional & Struktur Data',
      timestamp: '2 hari lalu',
    },
  ],
};
