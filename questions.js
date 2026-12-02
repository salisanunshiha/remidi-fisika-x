const QUESTION_BANK = [
  // ================= MATERI 1: HAKIKAT FISIKA & METODE ILMIAH (Q001 - Q012) =================
  {
    id: "Q001",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Saat mengamati tetesan air hujan pada daun talas di halaman sekolah, seorang siswa menyadari butiran air tampak membulat dan tidak membasahi permukaan daun. Ia kemudian merumuskan dugaan sementara bahwa lapisan lilin pada daun talas memperbesar tegangan permukaan air.",
    question: "Dalam tahapan metode ilmiah, kegiatan yang dilakukan siswa tersebut termasuk ke dalam langkah...",
    options: [
      { id: "A", text: "Menarik kesimpulan akhir" },
      { id: "B", text: "Menguji variabel kontrol" },
      { id: "C", text: "Menyusun hipotesis" },
      { id: "D", text: "Mengolah data eksperimen" },
      { id: "E", text: "Mengomunikasikan hasil penelitian" }
    ]
  },
  {
    id: "Q002",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Hukum kekekalan energi mekanik, rumus gaya Lorentz, dan teori relativitas merupakan kumpulan pengetahuan yang disusun secara sistematis setelah melalui serangkaian pengujian berulang oleh para fisikawan.",
    question: "Pernyataan tersebut menggambarkan hakikat Fisika sebagai...",
    options: [
      { id: "A", text: "Sikap ilmiah (a way of thinking)" },
      { id: "B", text: "Produk ilmiah (a body of knowledge)" },
      { id: "C", text: "Proses penyelidikan (a way of investigating)" },
      { id: "D", text: "Teknologi terapan langsung" },
      { id: "E", text: "Spekulasi filosofis alam" }
    ]
  },
  {
    id: "Q003",
    topic: "hakikat_fisika",
    type: "pgk",
    stimulus: "Kelompok praktikum kelas X melakukan percobaan untuk menyelidiki pengaruh panjang tali bandul terhadap periode ayunan. Selama percobaan, massa beban bandul dan sudut simpangan awal dibuat tetap sama.",
    question: "Pilihlah <strong>tiga</strong> identifikasi variabel yang benar berdasarkan rancangan percobaan di atas!",
    options: [
      { id: "A", text: "Panjang tali bandul merupakan variabel bebas." },
      { id: "B", text: "Panjang tali bandul merupakan variabel kontrol." },
      { id: "C", text: "Periode ayunan merupakan variabel terikat." },
      { id: "D", text: "Massa beban dan sudut simpangan adalah variabel kontrol." },
      { id: "E", text: "Percepatan gravitasi adalah variabel bebas." }
    ]
  },
  {
    id: "Q004",
    topic: "hakikat_fisika",
    type: "bs",
    stimulus: "Di laboratorium Fisika SMAN 9 Surabaya, terpasang poster simbol bahaya bahan kimia dan peralatan listrik bertegangan tinggi di dekat meja praktikum.",
    question: "Tentukan nilai kebenaran dari pernyataan prosedur keselamatan kerja laboratorium berikut!",
    statements: [
      "Sebelum merangkai catu daya (power supply) ke stopkontak, pastikan sakelar dalam posisi OFF.",
      "Jika terjadi percikan api kecil akibat korsleting kabel, tindakan pertama yang tepat adalah menyiramnya dengan air keran.",
      "Siswa wajib melaporkan alat ukur yang retak atau tidak terkalibrasi kepada guru/laboran sebelum praktikum dimulai."
    ]
  },
  {
    id: "Q005",
    topic: "hakikat_fisika",
    type: "jodoh",
    stimulus: "Dalam bekerja di laboratorium, fisikawan dan siswa harus menerapkan sikap ilmiah yang tepat saat menghadapi masalah eksperimen.",
    question: "Pasangkan situasi praktikum di lajur kiri dengan sikap ilmiah yang sesuai di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Mencatat angka hasil pengukuran apa adanya meski sedikit berbeda dari teori buku." },
      { id: "L2", text: "Tidak langsung percaya pada satu kali pengukuran dan mengulang pengambilan data 3 kali." },
      { id: "L3", text: "Menerima kritik teman sekelompok saat grafik hasil percobaan dinilai kurang akurat." }
    ],
    rightOptions: [
      { id: "R1", text: "Terbuka dan mau menerima pendapat orang lain" },
      { id: "R2", text: "Jujur dan objektif terhadap fakta" },
      { id: "R3", text: "Teliti, kritis, dan tidak mudah percaya tanpa bukti" }
    ]
  },
  {
    id: "Q006",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Seorang siswa ingin meneliti: <em>\"Apakah jenis cairan (air murni, larutan garam, minyak goreng) memengaruhi cepat rambat bunyi di dalam zat cair?\"</em>",
    question: "Agar kesimpulan penelitian valid, langkah evaluasi desain eksperimen yang paling tepat dilakukan adalah...",
    options: [
      { id: "A", text: "Mengubah suhu setiap cairan secara berbeda agar lebih bervariasi" },
      { id: "B", text: "Menggunakan wadah dengan panjang berbeda untuk tiap jenis cairan" },
      { id: "C", text: "Mengganti frekuensi sumber bunyi pada setiap pengujian cairan" },
      { id: "D", text: "Menjaga suhu, volume wadah, dan frekuensi sumber bunyi tetap sama pada ketiga cairan" },
      { id: "E", text: "Hanya menguji air murni dan minyak goreng tanpa pembanding" }
    ]
  },
  {
    id: "Q007",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Perkembangan teknologi panel surya pada atap gedung ramah lingkungan memanfaatkan konsep efek fotolistrik yang ditemukan melalui kajian Fisika kuantum.",
    question: "Peranan Fisika dalam kasus tersebut menunjukkan keterkaitan erat antara...",
    options: [
      { id: "A", text: "Konsep Fisika dasar dengan inovasi teknologi energi terbarukan" },
      { id: "B", text: "Pengukuran mekanika klasik dengan bidang astronomi" },
      { id: "C", text: "Hukum termodinamika dengan rekayasa genetika" },
      { id: "D", text: "Gelombang bunyi dengan sistem navigasi satelit" },
      { id: "E", text: "Optika geometri dengan teknologi pencitraan MRI" }
    ]
  },
  {
    id: "Q008",
    topic: "hakikat_fisika",
    type: "pgk",
    stimulus: "Perhatikan pernyataan berikut terkait perbedaan antara Hukum Fisika dan Teori Fisika:<br>1) Hukum Coulomb menjelaskan besar gaya tarik/tolak antarmuatan listrik secara matematis.<br>2) Teori Atom Bohr menjelaskan model lintasan elektron di sekitar inti atom.<br>3) Hukum dapat berubah menjadi teori jika ditemukan pengecualian baru.",
    question: "Pilihlah <strong>dua</strong> pernyataan yang benar mengenai konsep produk Fisika tersebut!",
    options: [
      { id: "A", text: "Teori ilmiah merupakan tingkatan lebih tinggi yang menggantikan hukum ilmiah." },
      { id: "B", text: "Hukum ilmiah mendeskripsikan pola hubungan antarbesaran fisis yang teruji konsisten." },
      { id: "C", text: "Hukum Coulomb hanya berlaku di laboratorium dan tidak berlaku di alam bebas." },
      { id: "D", text: "Teori ilmiah memberikan kerangka penjelasan mengenai 'mengapa' suatu fenomena terjadi." },
      { id: "E", text: "Hipotesis tidak perlu diuji eksperimen jika sudah disetujui banyak orang." }
    ]
  },
  {
    id: "Q009",
    topic: "hakikat_fisika",
    type: "bs",
    stimulus: "Data percobaan pengaruh luas penampang kawat terhadap hambatan listrik diperoleh sebagai berikut: saat luas penampang diperbesar 2 kali lipat (panjang dan jenis kawat tetap), hambatan kawat turun menjadi setengahnya.",
    question: "Evaluasilah pernyataan kesimpulan eksperimen di bawah ini!",
    statements: [
      "Hambatan listrik berbanding lurus dengan luas penampang kawat.",
      "Jenis bahan kawat dan panjang kawat berperan sebagai variabel kontrol.",
      "Jika luas penampang diperbesar 4 kali lipat, hambatan kawat menjadi seperempat dari semula."
    ]
  },
  {
    id: "Q010",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Saat memanaskan tabung reaksi berisi air dalam praktikum kalor menggunakan pembakar spiritus, seorang siswa mengarahkan mulut tabung ke arah teman di depannya sambil mengamati gelembung uap.",
    question: "Kesalahan prosedur keselamatan kerja yang dilakukan siswa tersebut berpotensi menimbulkan bahaya...",
    options: [
      { id: "A", text: "Sengatan listrik arus pendek" },
      { id: "B", text: "Radiasi gelombang elektromagnetik" },
      { id: "C", text: "Keracunan gas karbon monoksida" },
      { id: "D", text: "Ledakan tabung hampa udara" },
      { id: "E", text: "Semburan cairan panas mengenai wajah atau mata orang lain" }
    ]
  },
  {
    id: "Q011",
    topic: "hakikat_fisika",
    type: "jodoh",
    stimulus: "Penerapan ilmu Fisika telah banyak membantu berbagai sektor kehidupan modern di Indonesia.",
    question: "Pasangkan teknologi di lajur kiri dengan cabang ilmu Fisika yang mendasarinya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Pemeriksaan janin menggunakan alat Ultrasonografi (USG)" },
      { id: "L2", text: "Pengiriman data internet super cepat melalui kabel serat optik" },
      { id: "L3", text: "Sistem pendingin ruangan (AC) dan lemari es" }
    ],
    rightOptions: [
      { id: "R1", text: "Optika dan pemantulan internal sempurna cahaya" },
      { id: "R2", text: "Termodinamika dan perpindahan kalor" },
      { id: "R3", text: "Gelombang mekanik (bunyi ultrasonik)" }
    ]
  },
  {
    id: "Q012",
    topic: "hakikat_fisika",
    type: "pg",
    stimulus: "Dina melakukan percobaan gerak jatuh bebas dua bola berbeda massa (100 gram dan 500 gram) dari ketinggian 2 meter di dalam ruang tertutup. Ternyata kedua bola menyentuh lantai dalam selang waktu hampir bersamaan.",
    question: "Langkah metode ilmiah berikutnya yang paling tepat setelah mencatat hasil pengamatan tersebut adalah...",
    options: [
      { id: "A", text: "Membuang data karena tidak sesuai dugaan awal bahwa benda berat jatuh lebih cepat" },
      { id: "B", text: "Menganalisis data dan membandingkannya dengan teori percepatan gravitasi" },
      { id: "C", text: "Mengubah massa bola menjadi 5 kg tanpa mencatatnya di laporan" },
      { id: "D", text: "Langsung mencetak buku panduan baru tanpa diskusi" },
      { id: "E", text: "Menghentikan praktikum karena dianggap gagal" }
    ]
  },

  // ================= MATERI 2: BESARAN DAN SATUAN (Q013 - Q025) =================
  {
    id: "Q013",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Pada kemasan sebuah paket pengiriman ekspres tertulis informasi berikut:<br>• Berat bersih: 2,5 kg<br>• Dimensi kotak: 40 cm × 30 cm × 20 cm<br>• Suhu penyimpanan maksimal: 30 °C<br>• Waktu pengiriman: 24 jam",
    question: "Berdasarkan data label tersebut, kelompok besaran pokok beserta satuan Sistem Internasional (SI)-nya yang tepat adalah...",
    options: [
      { id: "A", text: "Massa (kg), volume (cm³), suhu (°C)" },
      { id: "B", text: "Berat (kg), panjang (cm), waktu (jam)" },
      { id: "C", text: "Massa (kg), panjang (m), suhu (K), waktu (s)" },
      { id: "D", text: "Massa jenis (kg/m³), suhu (K), waktu (s)" },
      { id: "E", text: "Volume (m³), panjang (m), massa (gram)" }
    ]
  },
  {
    id: "Q014",
    topic: "besaran_satuan",
    type: "pgk",
    stimulus: "Sebuah mobil listrik melaju di jalan tol Surabaya–Gempol dengan kelajuan tetap 72 km/jam selama 10 menit. Motor penggeraknya menghasilkan daya sebesar 40 kW.",
    question: "Pilihlah <strong>tiga</strong> pernyataan konversi satuan SI yang benar dari data perjalanan mobil tersebut!",
    options: [
      { id: "A", text: "Kelajuan mobil dalam satuan SI adalah 20 m/s." },
      { id: "B", text: "Selang waktu tempuh mobil dalam satuan SI adalah 600 s." },
      { id: "C", text: "Jarak yang ditempuh mobil selama 10 menit adalah 720 m." },
      { id: "D", text: "Daya motor penggerak mobil setara dengan 4.000 watt." },
      { id: "E", text: "Daya motor penggerak mobil setara dengan 40.000 watt." }
    ]
  },
  {
    id: "Q015",
    topic: "besaran_satuan",
    type: "bs",
    stimulus: "Dalam sebuah jurnal teknik mesin tercantum spesifikasi komponen sebagai berikut: tekanan ruang bakar 2 MPa, massa piston 450 gram, dan kuat arus busi 500 mA.",
    question: "Tentukan Benar atau Salah untuk hasil konversi satuan ke dalam sistem SI murni berikut ini!",
    statements: [
      "Tekanan 2 MPa setara dengan 2.000.000 Pa (atau 2 × 10⁶ N/m²).",
      "Massa piston 450 gram setara dengan 0,45 kg.",
      "Kuat arus 500 mA setara dengan 5 A."
    ]
  },
  {
    id: "Q016",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Seorang siswa mengelompokkan besaran-besaran Fisika berikut ke dalam dua kolom tabel:<br><strong>Kelompok X:</strong> Perpindahan, Gaya, Kecepatan, Momentum<br><strong>Kelompok Y:</strong> Jarak, Massa, Kelajuan, Energi Kinetik",
    question: "Dasar pengelompokan yang digunakan siswa tersebut adalah...",
    options: [
      { id: "A", text: "Kelompok X adalah besaran vektor; Kelompok Y adalah besaran skalar" },
      { id: "B", text: "Kelompok X adalah besaran pokok; Kelompok Y adalah besaran turunan" },
      { id: "C", text: "Kelompok X bersatuan SI; Kelompok Y bersatuan CGS" },
      { id: "D", text: "Kelompok X tidak memiliki dimensi; Kelompok Y berdimensi" },
      { id: "E", text: "Kelompok X diukur langsung; Kelompok Y diukur tidak langsung" }
    ]
  },
  {
    id: "Q017",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Sebuah bak penampungan air berbentuk balok memiliki volume 2.400 liter. Bak tersebut diisi air melalui keran dengan debit aliran 20 liter/menit.",
    question: "Jika dinyatakan dalam satuan SI (m³ dan m³/s), volume bak dan debit keran berturut-turut adalah...",
    options: [
      { id: "A", text: "24 m³ dan 0,2 m³/s" },
      { id: "B", text: "2,4 m³ dan 0,02 m³/s" },
      { id: "C", text: "240 m³ dan 2 m³/s" },
      { id: "D", text: "2,4 m³ dan (1/3000) m³/s" },
      { id: "E", text: "0,24 m³ dan (1/300) m³/s" }
    ]
  },
  {
    id: "Q018",
    topic: "besaran_satuan",
    type: "jodoh",
    stimulus: "Besaran turunan diturunkan dari kombinasi besaran-besaran pokok dengan satuan tertentu.",
    question: "Pasangkan nama besaran turunan di lajur kiri dengan satuan SI dasarnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Gaya (Force)" },
      { id: "L2", text: "Tekanan (Pressure)" },
      { id: "L3", text: "Usaha / Energi (Work)" }
    ],
    rightOptions: [
      { id: "R1", text: "kg · m⁻¹ · s⁻²" },
      { id: "R2", text: "kg · m · s⁻²" },
      { id: "R3", text: "kg · m² · s⁻²" }
    ]
  },
  {
    id: "Q019",
    topic: "besaran_satuan",
    type: "pgk",
    stimulus: "Perhatikan daftar tujuh besaran Fisika berikut:<br>1) Intensitas cahaya<br>2) Muatan listrik<br>3) Jumlah zat<br>4) Berat jenis<br>5) Suhu mutlak",
    question: "Pilihlah <strong>dua</strong> pernyataan yang tepat mengenai daftar besaran di atas!",
    options: [
      { id: "A", text: "Nomor 1, 3, dan 5 merupakan besaran pokok dengan satuan SI candela, mol, dan kelvin." },
      { id: "B", text: "Muatan listrik termasuk besaran pokok dengan satuan ampere." },
      { id: "C", text: "Berat jenis memiliki satuan yang sama dengan massa jenis yaitu kg/m³." },
      { id: "D", text: "Nomor 2 dan 4 merupakan besaran turunan." },
      { id: "E", text: "Suhu mutlak bersatuan derajat Celsius dalam sistem SI." }
    ]
  },
  {
    id: "Q020",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Massa jenis minyak goreng tercatat sebesar 0,8 g/cm³. Dalam proses pengemasan industri, minyak tersebut dialirkan ke dalam tangki berkapasitas 5 m³.",
    question: "Massa minyak goreng yang dapat ditampung penuh oleh tangki tersebut adalah...",
    options: [
      { id: "A", text: "4 kg" },
      { id: "B", text: "400 kg" },
      { id: "C", text: "4.000 kg" },
      { id: "D", text: "800 kg" },
      { id: "E", text: "8.000 kg" }
    ]
  },
  {
    id: "Q021",
    topic: "besaran_satuan",
    type: "bs",
    stimulus: "Roni berlari mengelilingi lapangan sepak bola sebanyak 2 putaran penuh dan kembali tepat ke titik awal start dalam waktu 4 menit. Keliling satu putaran lapangan adalah 400 meter.",
    question: "Tentukan kebenaran analisis besaran skalar dan vektor pada aktivitas Roni berikut!",
    statements: [
      "Besar perpindahan total yang ditempuh Roni adalah 800 meter.",
      "Jarak total yang ditempuh Roni adalah 800 meter.",
      "Kecepatan rata-rata Roni selama berlari adalah 3,33 m/s."
    ]
  },
  {
    id: "Q022",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Sebuah stasiun radio lokal di Surabaya mengudara pada frekuensi 104,5 MHz (megahertz), sedangkan jaringan Wi-Fi sekolah bekerja pada frekuensi 2,4 GHz (gigahertz).",
    question: "Perbandingan nilai awalan satuan Mega (M) terhadap Giga (G) dalam eksponen 10 adalah...",
    options: [
      { id: "A", text: "10³ : 10⁶" },
      { id: "B", text: "10⁶ : 10⁹" },
      { id: "C", text: "10⁹ : 10¹²" },
      { id: "D", text: "10⁻⁶ : 10⁻⁹" },
      { id: "E", text: "10² : 10³" }
    ]
  },
  {
    id: "Q023",
    topic: "besaran_satuan",
    type: "pg",
    stimulus: "Pada spesifikasi sebuah mikroprosesor komputer tertulis ukuran fabrikasi transistor sebesar 5 nm (nanometer).",
    question: "Jika dinyatakan dalam satuan meter (m), ketebalan transistor tersebut sama dengan...",
    options: [
      { id: "A", text: "5 × 10⁻³ m" },
      { id: "B", text: "5 × 10⁻⁶ m" },
      { id: "C", text: "5 × 10⁻⁷ m" },
      { id: "D", text: "5 × 10⁻¹² m" },
      { id: "E", text: "5 × 10⁻⁹ m" }
    ]
  },
  {
    id: "Q024",
    topic: "besaran_satuan",
    type: "pgk",
    stimulus: "Dalam sistem Satuan Internasional (SI), ditetapkan 7 besaran pokok beserta satuan bakunya agar hasil pengukuran di seluruh dunia seragam.",
    question: "Pilihlah <strong>tiga</strong> pasangan besaran pokok dan alat ukurnya yang sesuai!",
    options: [
      { id: "A", text: "Massa diukur menggunakan neraca pegas (dinamometer)." },
      { id: "B", text: "Suhu diukur menggunakan termometer." },
      { id: "C", text: "Kuat arus listrik diukur menggunakan amperemeter." },
      { id: "D", text: "Waktu diukur menggunakan stopwatch." },
      { id: "E", text: "Intensitas cahaya diukur menggunakan barometer." }
    ]
  },
  {
    id: "Q025",
    topic: "besaran_satuan",
    type: "jodoh",
    stimulus: "Awalan metrik memudahkan penulisan angka yang sangat besar atau sangat kecil dalam Fisika.",
    question: "Pasangkan awalan satuan di lajur kiri dengan faktor pengalinya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Mikro (μ)" },
      { id: "L2", text: "Kilo (k)" },
      { id: "L3", text: "Mili (m)" }
    ],
    rightOptions: [
      { id: "R1", text: "10⁻³" },
      { id: "R2", text: "10³" },
      { id: "R3", text: "10⁻⁶" }
    ]
  },
  // ================= MATERI 3: PENGUKURAN (Q026 - Q043) =================
  {
    id: "Q026",
    topic: "pengukuran",
    type: "pg",
    stimulus: `Seorang teknisi mengukur diameter dalam sebuah cincin piston menggunakan jangka sorong berketelitian 0,01 cm. Hasil pembacaan skala utama dan skala nonius ditunjukkan pada ilustrasi berikut:<br>
    <svg width="320" height="95" viewBox="0 0 320 95" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <text x="10" y="18" font-size="11" fill="#334155" font-weight="bold">Skala Utama (cm)</text>
      <line x1="20" y1="45" x2="300" y2="45" stroke="#0f172a" stroke-width="1.5"/>
      <!-- 2 cm to 3.5 cm -->
      <line x1="40" y1="25" x2="40" y2="45" stroke="#0f172a" stroke-width="2"/><text x="36" y="22" font-size="12" font-weight="bold">2</text>
      <line x1="60" y1="33" x2="60" y2="45" stroke="#0f172a"/>
      <line x1="80" y1="33" x2="80" y2="45" stroke="#0f172a"/>
      <line x1="100" y1="33" x2="100" y2="45" stroke="#0f172a"/>
      <line x1="120" y1="33" x2="120" y2="45" stroke="#0f172a"/>
      <line x1="140" y1="28" x2="140" y2="45" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="160" y1="33" x2="160" y2="45" stroke="#0f172a"/>
      <line x1="180" y1="33" x2="180" y2="45" stroke="#0f172a"/>
      <line x1="200" y1="33" x2="200" y2="45" stroke="#0f172a"/>
      <line x1="220" y1="33" x2="220" y2="45" stroke="#0f172a"/>
      <line x1="240" y1="25" x2="240" y2="45" stroke="#0f172a" stroke-width="2"/><text x="236" y="22" font-size="12" font-weight="bold">3</text>
      <!-- Nonius: 0 tepat setelah 2,3 cm; garis ke-6 berimpit dengan 2,9 cm -->
      <line x1="106" y1="45" x2="106" y2="62" stroke="#dc2626" stroke-width="1.5"/><text x="102" y="75" font-size="11" fill="#dc2626" font-weight="bold">0</text>
      <line x1="125" y1="45" x2="125" y2="57" stroke="#0f172a"/>
      <line x1="144" y1="45" x2="144" y2="57" stroke="#0f172a"/>
      <line x1="163" y1="45" x2="163" y2="57" stroke="#0f172a"/>
      <line x1="182" y1="45" x2="182" y2="57" stroke="#0f172a"/>
      <line x1="201" y1="45" x2="201" y2="60" stroke="#0f172a"/><text x="197" y="75" font-size="11">5</text>
      <line x1="220" y1="45" x2="220" y2="63" stroke="#16a34a" stroke-width="2"/><text x="216" y="75" font-size="11" fill="#16a34a" font-weight="bold">6</text>
      <line x1="239" y1="45" x2="239" y2="57" stroke="#0f172a"/>
      <line x1="258" y1="45" x2="258" y2="57" stroke="#0f172a"/>
      <line x1="277" y1="45" x2="277" y2="57" stroke="#0f172a"/>
      <line x1="296" y1="45" x2="296" y2="60" stroke="#0f172a"/><text x="290" y="75" font-size="11">10</text>
      <text x="10" y="90" font-size="10" fill="#475569">Skala Nonius (garis ke-6 berimpit lurus)</text>
    </svg>`,
    question: "Hasil pengukuran diameter dalam cincin piston tersebut adalah...",
    options: [
      { id: "A", text: "2,06 cm" },
      { id: "B", text: "2,30 cm" },
      { id: "C", text: "2,36 cm" },
      { id: "D", text: "2,63 cm" },
      { id: "E", text: "2,96 cm" }
    ]
  },
  {
    id: "Q027",
    topic: "pengukuran",
    type: "pg",
    stimulus: `Dalam praktikum pengukuran ketebalan pelat aluminium, seorang siswa menggunakan mikrometer sekrup dengan hasil skala seperti pada gambar berikut:<br>
    <svg width="310" height="105" viewBox="0 0 310 105" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <!-- Selubung utama -->
      <rect x="20" y="25" width="160" height="55" fill="#f8fafc" stroke="#0f172a"/>
      <line x1="20" y1="52" x2="180" y2="52" stroke="#0f172a" stroke-width="1.5"/>
      <!-- Skala atas: 0, 1, 2, 3, 4 -->
      <line x1="35" y1="36" x2="35" y2="52" stroke="#0f172a"/><text x="31" y="33" font-size="11">0</text>
      <line x1="65" y1="36" x2="65" y2="52" stroke="#0f172a"/><text x="61" y="33" font-size="11">1</text>
      <line x1="95" y1="36" x2="95" y2="52" stroke="#0f172a"/><text x="91" y="33" font-size="11">2</text>
      <line x1="125" y1="36" x2="125" y2="52" stroke="#0f172a"/><text x="121" y="33" font-size="11">3</text>
      <line x1="155" y1="36" x2="155" y2="52" stroke="#0f172a"/><text x="151" y="33" font-size="11">4</text>
      <!-- Skala bawah (0.5 mm): 0.5, 1.5, 2.5, 3.5, 4.5 -->
      <line x1="50" y1="52" x2="50" y2="65" stroke="#0f172a"/>
      <line x1="80" y1="52" x2="80" y2="65" stroke="#0f172a"/>
      <line x1="110" y1="52" x2="110" y2="65" stroke="#0f172a"/>
      <line x1="140" y1="52" x2="140" y2="65" stroke="#0f172a"/>
      <line x1="170" y1="52" x2="170" y2="65" stroke="#dc2626" stroke-width="1.5"/>
      <!-- Selubung putar -->
      <rect x="180" y="15" width="75" height="75" fill="#e2e8f0" stroke="#0f172a"/>
      <line x1="180" y1="26" x2="205" y2="26" stroke="#0f172a"/><text x="210" y="30" font-size="11">35</text>
      <line x1="180" y1="39" x2="200" y2="39" stroke="#0f172a"/>
      <line x1="180" y1="52" x2="208" y2="52" stroke="#16a34a" stroke-width="2"/><text x="212" y="56" font-size="11" fill="#16a34a" font-weight="bold">30</text>
      <line x1="180" y1="65" x2="200" y2="65" stroke="#0f172a"/>
      <line x1="180" y1="78" x2="205" y2="78" stroke="#0f172a"/><text x="210" y="82" font-size="11">25</text>
      <text x="20" y="100" font-size="10" fill="#475569">Skala utama dalam mm (garis 4,5 mm terlihat jelas)</text>
    </svg>`,
    question: "Berdasarkan pembacaan skala mikrometer sekrup di atas, ketebalan pelat aluminium adalah...",
    options: [
      { id: "A", text: "4,30 mm" },
      { id: "B", text: "4,80 mm" },
      { id: "C", text: "4,53 mm" },
      { id: "D", text: "4,50 mm" },
      { id: "E", text: "4,83 mm" }
    ]
  },
  {
    id: "Q028",
    topic: "pengukuran",
    type: "pgk",
    stimulus: "Sebuah bengkel otomotif ingin memeriksa kelayakan komponen berikut:<br>1) Ketebalan kampas rem cakram (sekitar 4,5 mm) dengan toleransi 0,1 mm.<br>2) Diameter kawat tembaga lilitan dinamo (sekitar 0,65 mm) yang membutuhkan ketelitian hingga 0,01 mm.<br>3) Panjang kabel aki mobil (sekitar 1,2 meter).",
    question: "Pilihlah <strong>tiga</strong> rekomendasi pemilihan alat ukur panjang yang paling efektif dan akurat sesuai kebutuhan bengkel tersebut!",
    options: [
      { id: "A", text: "Ketebalan kampas rem paling praktis diukur menggunakan jangka sorong." },
      { id: "B", text: "Diameter kawat tembaga dinamo cukup diukur menggunakan mistar plastik." },
      { id: "C", text: "Diameter kawat tembaga dinamo harus diukur menggunakan mikrometer sekrup." },
      { id: "D", text: "Panjang kabel aki mobil tepat diukur menggunakan meteran gulung (rol meter)." },
      { id: "E", text: "Panjang kabel aki mobil harus diukur menggunakan mikrometer sekrup." }
    ]
  },
  {
    id: "Q029",
    topic: "pengukuran",
    type: "bs",
    stimulus: "Pada penimbangan serbuk belerang menggunakan neraca Ohauss tiga lengan di laboratorium Kimia-Fisika, posisi anting penunjuk menunjukkan:<br>• Lengan belakang (ratusan): 200 gram<br>• Lengan tengah (puluhan): 40 gram<br>• Lengan depan (satuan): 6,5 gram",
    question: "Evaluasilah kebenaran pernyataan hasil penimbangan neraca Ohauss tersebut!",
    statements: [
      "Massa total serbuk belerang yang terukur adalah 246,5 gram.",
      "Jika dinyatakan dalam satuan SI, massa serbuk tersebut adalah 2,465 kg.",
      "Sebelum menimbang, tombol kalibrasi (zero adjust) harus diputar agar garis penunjuk sejajar dengan angka nol."
    ]
  },
  {
    id: "Q030",
    topic: "pengukuran",
    type: "jodoh",
    stimulus: "Setiap alat ukur panjang memiliki nilai skala terkecil (NST) dan batas ketelitian (½ × NST) yang berbeda.",
    question: "Pasangkan jenis alat ukur panjang di lajur kiri dengan nilai skala terkecilnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Mistar / Penggaris sekolah standar" },
      { id: "L2", text: "Mikrometer sekrup" },
      { id: "L3", text: "Jangka sorong nonius 10 skala" }
    ],
    rightOptions: [
      { id: "R1", text: "0,1 mm (0,01 cm)" },
      { id: "R2", text: "1 mm (0,1 cm)" },
      { id: "R3", text: "0,01 mm (0,001 cm)" }
    ]
  },
  {
    id: "Q031",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Dua buah balok kayu identik diukur panjangnya menggunakan mistar berketelitian 0,1 cm dan dilaporkan sebagai <em>L = (12,4 ± 0,05) cm</em>.",
    question: "Makna fisis dari penulisan hasil pengukuran tunggal tersebut adalah...",
    options: [
      { id: "A", text: "Panjang balok pasti tepat 12,45 cm" },
      { id: "B", text: "Panjang balok pasti tepat 12,35 cm" },
      { id: "C", text: "Kesalahan pembacaan siswa sebesar 5%" },
      { id: "D", text: "Nilai panjang sebenarnya berada di antara 12,35 cm sampai 12,45 cm" },
      { id: "E", text: "Mistar tidak layak digunakan karena ada ketidakpastian" }
    ]
  },
  {
    id: "Q032",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Dalam lomba lari 100 meter antar-kelas di lapangan SMAN 9 Surabaya, juri mencatat waktu pelari menggunakan stopwatch analog. Jarum kecil (menit) menunjuk tepat di angka 0, sedangkan jarum besar (detik) menunjuk angka 13,4 detik.",
    question: "Jika ketidakpastian mutlak stopwatch tersebut adalah 0,05 detik, pelaporan waktu lari yang tepat adalah...",
    options: [
      { id: "A", text: "(13,40 ± 0,05) s" },
      { id: "B", text: "(13,4 ± 0,05) s" },
      { id: "C", text: "(13 ± 0,5) s" },
      { id: "D", text: "(13,400 ± 0,05) s" },
      { id: "E", text: "(0,134 ± 0,05) menit" }
    ]
  },
  {
    id: "Q033",
    topic: "pengukuran",
    type: "pgk",
    stimulus: "Perhatikan tabel hasil pengukuran berulang kuat arus listrik pada sebuah rangkaian resistor oleh empat kelompok siswa:<br><table class='stimulus-table'><tr><th>Percobaan ke-</th><th>Kuat Arus (mA)</th></tr><tr><td>1</td><td>20,0</td></tr><tr><td>2</td><td>20,2</td></tr><tr><td>3</td><td>19,8</td></tr><tr><td>4</td><td>20,0</td></tr></table>",
    question: "Pilihlah <strong>dua</strong> analisis yang tepat berdasarkan data percobaan berulang di atas!",
    options: [
      { id: "A", text: "Pengukuran berulang bertujuan memperbesar ketidakpastian relatif." },
      { id: "B", text: "Nilai rata-rata kuat arus dari keempat percobaan tersebut adalah 20,0 mA." },
      { id: "C", text: "Data percobaan ke-3 harus dihapus karena paling kecil." },
      { id: "D", text: "Satuan kuat arus pada tabel sudah dalam sistem SI." },
      { id: "E", text: "Pengukuran dilakukan secara berulang untuk mengurangi pengaruh kesalahan acak." }
    ]
  },
  {
    id: "Q034",
    topic: "pengukuran",
    type: "bs",
    stimulus: "Saat mengukur panjang sebuah pensil dengan mistar, Andi melihat skala dari arah samping kanan (tidak tegak lurus dengan mata), sedangkan Budi mengukur dengan ujung mistar yang sudah patah 2 mm tanpa menggeser titik awal pembacaan.",
    question: "Tentukan kebenaran analisis jenis kesalahan pengukuran yang dialami Andi dan Budi berikut!",
    statements: [
      "Kesalahan yang dilakukan Andi termasuk kesalahan kalibrasi alat.",
      "Kesalahan pembacaan sudut pandang mata Andi disebut kesalahan paralaks.",
      "Kesalahan yang dialami Budi termasuk kesalahan sistematis (kesalahan titik nol)."
    ]
  },
  {
    id: "Q035",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Sebuah pelat logam persegi panjang diukur panjangnya (10,0 ± 0,1) cm dan lebarnya (5,0 ± 0,1) cm.",
    question: "Berdasarkan aturan perambatan ketidakpastian relatif pada perkalian, ketidakpastian relatif luas pelat logam tersebut adalah...",
    options: [
      { id: "A", text: "1%" },
      { id: "B", text: "3%" },
      { id: "C", text: "2%" },
      { id: "D", text: "5%" },
      { id: "E", text: "0,2%" }
    ]
  },
  {
    id: "Q036",
    topic: "pengukuran",
    type: "jodoh",
    stimulus: "Jangka sorong memiliki tiga bagian pengukur utama dengan fungsi spesifik pada benda kerja.",
    question: "Pasangkan bagian jangka sorong di lajur kiri dengan fungsi pengukurannya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Tangkai ukur kedalaman (depth probe)" },
      { id: "L2", text: "Rahang tetap dan rahang geser bawah" },
      { id: "L3", text: "Rahang tetap dan rahang geser atas" }
    ],
    rightOptions: [
      { id: "R1", text: "Mengukur diameter luar pipa atau ketebalan balok" },
      { id: "R2", text: "Mengukur diameter dalam cincin atau lubang tabung" },
      { id: "R3", text: "Mengukur kedalaman lubang bor atau tabung reaksi" }
    ]
  },
  {
    id: "Q037",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Sebelum digunakan mengukur diameter kelereng, rahang mikrometer sekrup dirapatkan penuh. Ternyata garis nol pada selubung putar berada 2 skala di bawah garis horizontal skala utama (kesalahan nol positif +0,02 mm). Setelah kelereng dijepit, skala menunjukkan angka 8,45 mm.",
    question: "Diameter kelereng yang sebenarnya setelah dikoreksi kesalahan nol adalah...",
    options: [
      { id: "A", text: "8,47 mm" },
      { id: "B", text: "8,65 mm" },
      { id: "C", text: "8,25 mm" },
      { id: "D", text: "8,45 mm" },
      { id: "E", text: "8,43 mm" }
    ]
  },
  {
    id: "Q038",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Sebuah batu tidak beraturan dimasukkan ke dalam gelas ukur berisi 40 mL air. Setelah batu tenggelam sepenuhnya, permukaan air naik hingga menunjuk angka 65 mL.",
    question: "Jika massa batu terukur 75 gram, maka massa jenis batu tersebut dalam satuan SI adalah...",
    options: [
      { id: "A", text: "3 kg/m³" },
      { id: "B", text: "300 kg/m³" },
      { id: "C", text: "3.000 kg/m³" },
      { id: "D", text: "1.875 kg/m³" },
      { id: "E", text: "1.150 kg/m³" }
    ]
  },
  {
    id: "Q039",
    topic: "pengukuran",
    type: "pgk",
    stimulus: "Tiga siswa mengukur tebal buku tulis yang sama menggunakan alat berbeda:<br>• Siswa 1 (Mistar): 1,2 cm<br>• Siswa 2 (Jangka Sorong): 1,24 cm<br>• Siswa 3 (Mikrometer Sekrup): 12,42 mm",
    question: "Pilihlah <strong>tiga</strong> kesimpulan yang benar dari perbandingan hasil pengukuran ketiga siswa tersebut!",
    options: [
      { id: "A", text: "Hasil pengukuran Siswa 3 memiliki tingkat ketelitian paling tinggi." },
      { id: "B", text: "Hasil Siswa 2 setara dengan 12,4 mm." },
      { id: "C", text: "Hasil Siswa 1 dan Siswa 3 bertentangan karena angkanya berbeda jauh." },
      { id: "D", text: "Ketiga hasil pengukuran tersebut konsisten menunjukkan tebal buku sekitar 1,24 cm." },
      { id: "E", text: "Mistar lebih teliti daripada jangka sorong karena skalanya lebih panjang." }
    ]
  },
  {
    id: "Q040",
    topic: "pengukuran",
    type: "bs",
    stimulus: "Dalam laporan praktikum Ayunan Sederhana, tercatat data hasil pengukuran periode ayunan sebagai berikut: T = (1,50 ± 0,03) s.",
    question: "Tentukan kebenaran analisis ketelitian pengukuran periode ayunan di atas!",
    statements: [
      "Ketidakpastian mutlak pengukuran tersebut adalah 0,03 s.",
      "Ketidakpastian relatif pengukuran tersebut adalah 2%.",
      "Ketelitian (akurasi) pengukuran tersebut adalah 95%."
    ]
  },
  {
    id: "Q041",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Pada pengukuran diameter sebuah bola besi dengan jangka sorong diperoleh skala utama 1,8 cm dan garis skala nonius ke-4 berimpit lurus dengan skala utama.",
    question: "Jika ketelitian jangka sorong 0,01 cm, maka jari-jari bola besi tersebut adalah...",
    options: [
      { id: "A", text: "0,92 cm" },
      { id: "B", text: "1,84 cm" },
      { id: "C", text: "0,90 cm" },
      { id: "D", text: "3,68 cm" },
      { id: "E", text: "0,46 cm" }
    ]
  },
  {
    id: "Q042",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Seorang siswa ingin mengukur massa jenis zat cair secara langsung tanpa melakukan perhitungan pembagian massa dan volume.",
    question: "Alat ukur khusus yang paling tepat digunakan untuk mengukur massa jenis zat cair secara langsung adalah...",
    options: [
      { id: "A", text: "Barometer" },
      { id: "B", text: "Manometer" },
      { id: "C", text: "Higrometer" },
      { id: "D", text: "Hidrometer" },
      { id: "E", text: "Kalorimeter" }
    ]
  },
  {
    id: "Q043",
    topic: "pengukuran",
    type: "pg",
    stimulus: "Pada praktikum pengukuran hambatan listrik dengan metode jembatan Wheatstone, Rina melakukan pengukuran sebanyak 5 kali dan memperoleh ketidakpastian relatif sebesar 0,4%.",
    question: "Berdasarkan aturan penulisan hasil pengukuran berulang (KR sekitar 0,1% – 1%), jumlah angka penting yang berhak dilaporkan Rina adalah...",
    options: [
      { id: "A", text: "2 angka penting" },
      { id: "B", text: "3 angka penting" },
      { id: "C", text: "4 angka penting" },
      { id: "D", text: "5 angka penting" },
      { id: "E", text: "1 angka penting" }
    ]
  },

  // ================= MATERI 4: DIMENSI BESARAN (Q044 - Q060) =================
  {
    id: "Q044",
    topic: "dimensi",
    type: "pgk",
    stimulus: "Dalam mekanika klasik, tiga besaran pokok utama memiliki lambang dimensi: Panjang = [L], Massa = [M], dan Waktu = [T].",
    question: "Pilihlah <strong>dua</strong> pernyataan yang benar mengenai dimensi besaran turunan berikut!",
    options: [
      { id: "A", text: "Dimensi percepatan adalah [L][T]⁻²." },
      { id: "B", text: "Dimensi kecepatan adalah [L][T]⁻¹ dan dimensi kelajuan adalah [L][T]⁻²." },
      { id: "C", text: "Dimensi gaya adalah [M][L][T]⁻²." },
      { id: "D", text: "Dimensi massa jenis adalah [M][L]³." },
      { id: "E", text: "Dimensi luas adalah [L]³." }
    ]
  },
  {
    id: "Q045",
    topic: "dimensi",
    type: "bs",
    stimulus: "Seorang mahasiswa teknik menganalisis persamaan energi kinetik <em>Ek = ½ m v²</em> dan energi potensial gravitasi <em>Ep = m g h</em>.",
    question: "Tentukan Benar atau Salah untuk pernyataan analisis dimensi energi berikut ini!",
    statements: [
      "Faktor angka ½ pada rumus Ek memiliki dimensi [M]⁰[L]¹[T]⁰.",
      "Dimensi energi kinetik dan energi potensial adalah identik, yaitu [M][L]²[T]⁻².",
      "Dimensi usaha berbeda dengan dimensi energi karena usaha melibatkan perpindahan."
    ]
  },
  {
    id: "Q046",
    topic: "dimensi",
    type: "jodoh",
    stimulus: "Analisis dimensi membantu mengidentifikasi kesetaraan antara dua besaran Fisika yang tampak berbeda namanya.",
    question: "Pasangkan besaran di lajur kiri dengan besaran lain di lajur kanan yang memiliki dimensi sama!",
    leftItems: [
      { id: "L1", text: "Impuls (F · Δt)" },
      { id: "L2", text: "Tekanan (F / A)" },
      { id: "L3", text: "Kalor (Q)" }
    ],
    rightOptions: [
      { id: "R1", text: "Tegangan permukaan atau Modulus Young (Stress)" },
      { id: "R2", text: "Momentum (m · v)" },
      { id: "R3", text: "Usaha mekanik (W)" }
    ]
  },
  {
    id: "Q047",
    topic: "dimensi",
    type: "pg",
    stimulus: "Daya listrik atau daya mekanik (<em>P</em>) didefinisikan sebagai besar usaha (<em>W</em>) yang dilakukan tiap satuan waktu (<em>t</em>), dirumuskan dengan <em>P = W / t</em>.",
    question: "Dimensi dari besaran daya adalah...",
    options: [
      { id: "A", text: "[M][L][T]⁻²" },
      { id: "B", text: "[M][L]²[T]⁻²" },
      { id: "C", text: "[M][L]²[T]⁻³" },
      { id: "D", text: "[M][L]⁻¹[T]⁻²" },
      { id: "E", text: "[M][L]²[T]⁻¹" }
    ]
  },
  {
    id: "Q048",
    topic: "dimensi",
    type: "pg",
    stimulus: "Hukum Gravitasi Universal Newton dinyatakan dengan persamaan:<br><strong>F = G · (m₁ · m₂) / r²</strong><br>dengan <em>F</em> adalah gaya tarik gravitasi, <em>m₁</em> dan <em>m₂</em> massa benda, serta <em>r</em> jarak antarpusat massa.",
    question: "Berdasarkan analisis dimensi, dimensi dari konstanta gravitasi umum (<em>G</em>) adalah...",
    options: [
      { id: "A", text: "[M][L]³[T]⁻²" },
      { id: "B", text: "[M]⁻¹[L]²[T]⁻²" },
      { id: "C", text: "[M]⁻¹[L]³[T]⁻¹" },
      { id: "D", text: "[M]⁻²[L]³[T]⁻²" },
      { id: "E", text: "[M]⁻¹[L]³[T]⁻²" }
    ]
  },
  {
    id: "Q049",
    topic: "dimensi",
    type: "pgk",
    stimulus: "Sebuah persamaan gerak lurus berubah beraturan dituliskan sebagai:<br><strong>s = v₀ · t + ½ · a · t²</strong><br>dengan <em>s</em> = jarak, <em>v₀</em> = kecepatan awal, <em>a</em> = percepatan, dan <em>t</em> = waktu.",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar berdasarkan prinsip homogenitas dimensi pada persamaan tersebut!",
    options: [
      { id: "A", text: "Suku v₀ · t memiliki dimensi [L][T]⁻¹." },
      { id: "B", text: "Suku v₀ · t memiliki dimensi [L]." },
      { id: "C", text: "Suku ½ · a · t² memiliki dimensi [L]." },
      { id: "D", text: "Persamaan tersebut salah secara dimensi karena menjumlahkan kecepatan dan percepatan." },
      { id: "E", text: "Suatu persamaan Fisika valid secara dimensional jika setiap suku yang dijumlahkan memiliki dimensi yang sama." }
    ]
  },
  {
    id: "Q050",
    topic: "dimensi",
    type: "bs",
    stimulus: "Dalam sistem Satuan Internasional terdapat 7 besaran pokok dengan lambang dimensi masing-masing: Panjang [L], Massa [M], Waktu [T], Kuat Arus [I], Suhu [Θ], Jumlah Zat [N], dan Intensitas Cahaya [J].",
    question: "Tentukan Benar atau Salah untuk pernyataan dimensi besaran berikut!",
    statements: [
      "Dimensi muatan listrik (q = I · t) adalah [I][T].",
      "Dimensi suhu mutlak adalah [K] sesuai satuannya Kelvin.",
      "Dimensi frekuensi (f = 1 / T) adalah [T]⁻¹."
    ]
  },
  {
    id: "Q051",
    topic: "dimensi",
    type: "pg",
    stimulus: "Besar gaya pegas memenuhi Hukum Hooke: <strong>F = k · Δx</strong>, dengan <em>F</em> adalah gaya pemulih (N) dan <em>Δx</em> adalah pertambahan panjang pegas (m).",
    question: "Dimensi dari konstanta gaya pegas (<em>k</em>) adalah...",
    options: [
      { id: "A", text: "[M][T]⁻²" },
      { id: "B", text: "[M][L][T]⁻²" },
      { id: "C", text: "[M][L]⁻¹[T]⁻²" },
      { id: "D", text: "[M][L]²[T]⁻²" },
      { id: "E", text: "[M]⁻¹[T]²" }
    ]
  },
  {
    id: "Q052",
    topic: "dimensi",
    type: "jodoh",
    stimulus: "Perhatikan rumus beberapa besaran mekanika berikut: Momentum (<em>p = m·v</em>), Debit air (<em>Q = V/t</em>), dan Momen Gaya/Torsi (<em>τ = F·r</em>).",
    question: "Pasangkan besaran di lajur kiri dengan rumus dimensinya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Debit aliran fluida (Q)" },
      { id: "L2", text: "Momentum linear (p)" },
      { id: "L3", text: "Momen gaya / Torsi (τ)" }
    ],
    rightOptions: [
      { id: "R1", text: "[M][L]²[T]⁻²" },
      { id: "R2", text: "[M][L][T]⁻¹" },
      { id: "R3", text: "[L]³[T]⁻¹" }
    ]
  },
  {
    id: "Q053",
    topic: "dimensi",
    type: "pg",
    stimulus: "Sebuah pipa dialiri air sehingga menimbulkan tekanan hidrostatis sebesar <strong>P = ρ · g · h</strong>, dengan <em>ρ</em> massa jenis air, <em>g</em> percepatan gravitasi, dan <em>h</em> kedalaman.",
    question: "Hasil perkalian dimensi [ρ] × [g] × [h] menghasilkan dimensi...",
    options: [
      { id: "A", text: "[M][L][T]⁻²" },
      { id: "B", text: "[M][L]²[T]⁻²" },
      { id: "C", text: "[M][L]⁻²[T]⁻²" },
      { id: "D", text: "[M][L]⁻¹[T]⁻²" },
      { id: "E", text: "[M][L]⁻¹[T]⁻¹" }
    ]
  },
  {
    id: "Q054",
    topic: "dimensi",
    type: "pg",
    stimulus: "Seorang siswa mencoba menurunkan rumus kecepatan gelombang pada dawai (<em>v</em>) yang bergantung pada gaya tegangan tali (<em>F</em>) dan massa per satuan panjang dawai (<em>μ = m/L</em>). Ia mengusulkan dua kandidat rumus:<br>• Rumus 1: <em>v = √(F / μ)</em><br>• Rumus 2: <em>v = √(F · μ)</em>",
    question: "Berdasarkan uji analisis dimensi, kesimpulan yang tepat adalah...",
    options: [
      { id: "A", text: "Rumus 1 salah karena menghasilkan dimensi [L]²[T]⁻²" },
      { id: "B", text: "Rumus 1 benar karena menghasilkan dimensi kecepatan [L][T]⁻¹" },
      { id: "C", text: "Rumus 2 benar karena menghasilkan dimensi kecepatan [L][T]⁻¹" },
      { id: "D", text: "Kedua rumus benar secara dimensi" },
      { id: "E", text: "Kedua rumus salah karena kecepatan tidak boleh mengandung akar" }
    ]
  },
  {
    id: "Q055",
    topic: "dimensi",
    type: "pgk",
    stimulus: "Diketahui rumus kalor untuk menaikkan suhu benda adalah <strong>Q = m · c · ΔT</strong>, dengan <em>Q</em> adalah kalor (energi), <em>m</em> adalah massa, <em>c</em> adalah kalor jenis, dan <em>ΔT</em> adalah perubahan suhu (dimensi [Θ]).",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar mengenai dimensi dan satuan kalor jenis (<em>c</em>)!",
    options: [
      { id: "A", text: "Dimensi kalor Q adalah [M][L]²[T]⁻²." },
      { id: "B", text: "Dimensi kalor jenis c bergantung pada massa benda [M]." },
      { id: "C", text: "Satuan SI kalor jenis adalah J·kg/K." },
      { id: "D", text: "Dimensi kalor jenis c adalah [L]²[T]⁻²[Θ]⁻¹." },
      { id: "E", text: "Satuan SI kalor jenis adalah J/(kg·K) atau m²·s⁻²·K⁻¹." }
    ]
  },
  {
    id: "Q056",
    topic: "dimensi",
    type: "bs",
    stimulus: "Perhatikan tiga besaran berikut: Regangan (<em>ε = ΔL / L₀</em>), Sudut bidang datar (<em>θ = s / R</em>), dan Indeks bias cahaya (<em>n = c / v</em>).",
    question: "Evaluasilah pernyataan mengenai besaran tak berdimensi di bawah ini!",
    statements: [
      "Regangan merupakan perbandingan dua besaran panjang sehingga tidak memiliki dimensi.",
      "Indeks bias merupakan perbandingan dua kelajuan sehingga tidak berdimensi.",
      "Semua besaran yang tidak memiliki dimensi pasti tidak memiliki nama satuan sama sekali."
    ]
  },
  {
    id: "Q057",
    topic: "dimensi",
    type: "pg",
    stimulus: "Gaya gesek fluida pada bola kecil yang bergerak dalam cairan kental dinyatakan oleh Hukum Stokes: <strong>F = 6 · π · η · r · v</strong>, dengan <em>F</em> = gaya, <em>r</em> = jari-jari bola, <em>v</em> = kecepatan bola, dan <em>η</em> = koefisien viskositas.",
    question: "Dimensi dari koefisien viskositas (<em>η</em>) adalah...",
    options: [
      { id: "A", text: "[M][L]⁻¹[T]⁻²" },
      { id: "B", text: "[M][L][T]⁻¹" },
      { id: "C", text: "[M][L]⁻¹[T]⁻¹" },
      { id: "D", text: "[M][L]²[T]⁻¹" },
      { id: "E", text: "[M]⁻¹[L][T]⁻¹" }
    ]
  },
  {
    id: "Q058",
    topic: "dimensi",
    type: "jodoh",
    stimulus: "Berikut adalah ekspresi dimensi dari tiga besaran turunan yang sering muncul dalam soal mekanika.",
    question: "Pasangkan ekspresi dimensi di lajur kiri dengan nama besaran yang tepat di lajur kanan!",
    leftItems: [
      { id: "L1", text: "[M][L]⁻³" },
      { id: "L2", text: "[M][L]²[T]⁻¹" },
      { id: "L3", text: "[M][T]⁻²" }
    ],
    rightOptions: [
      { id: "R1", text: "Tegangan permukaan (γ = F / L)" },
      { id: "R2", text: "Massa jenis (ρ = m / V)" },
      { id: "R3", text: "Momentum sudut (L = m · v · r)" }
    ]
  },
  {
    id: "Q059",
    topic: "dimensi",
    type: "pg",
    stimulus: "Persamaan posisi suatu partikel yang bergerak dinyatakan oleh <strong>x = A·t + B·t³</strong>, dengan <em>x</em> dalam meter (m) dan <em>t</em> dalam sekon (s).",
    question: "Dimensi dari konstanta <em>A</em> dan <em>B</em> berturut-turut adalah...",
    options: [
      { id: "A", text: "[L][T]⁻¹ dan [L][T]⁻³" },
      { id: "B", text: "[L][T] dan [L][T]³" },
      { id: "C", text: "[L][T]⁻² dan [L][T]⁻³" },
      { id: "D", text: "[L]⁻¹[T] dan [L]⁻³[T]" },
      { id: "E", text: "[M][T]⁻¹ dan [M][T]⁻³" }
    ]
  },
  {
    id: "Q060",
    topic: "dimensi",
    type: "pgk",
    stimulus: "Analisis dimensi merupakan alat verifikasi penting dalam Fisika dan rekayasa teknik.",
    question: "Pilihlah <strong>dua</strong> manfaat utama analisis dimensi dalam mempelajari Fisika!",
    options: [
      { id: "A", text: "Menentukan nilai konstanta angka murni seperti π atau ½ dalam suatu rumus." },
      { id: "B", text: "Menguji kebenaran atau kesetaraan suatu persamaan Fisika secara dimensional." },
      { id: "C", text: "Menggantikan sepenuhnya kebutuhan melakukan eksperimen di laboratorium." },
      { id: "D", text: "Menurunkan hubungan kesebandingan antarbesaran dalam suatu fenomena fisis." },
      { id: "E", text: "Mengubah besaran skalar menjadi besaran vektor." }
    ]
  },
  {
    id: "Q061",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Dalam laporan analisis kualitas air sungai Kalimas Surabaya, tercatat kadar timbal terlarut sebesar <strong>0,004050 gram/liter</strong>.",
    question: "Jumlah angka penting yang terkandung dalam bilangan hasil pengukuran tersebut adalah...",
    options: [
      { id: "A", text: "2 angka penting" },
      { id: "B", text: "3 angka penting" },
      { id: "C", text: "4 angka penting" },
      { id: "D", text: "6 angka penting" },
      { id: "E", text: "7 angka penting" }
    ]
  },
  {
    id: "Q062",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Seorang siswa mengukur panjang dan lebar selembar kertas karton menggunakan mistar:<br>• Panjang = 25,4 cm<br>• Lebar = 12,0 cm",
    question: "Berdasarkan aturan angka penting pada perkalian, luas kertas karton yang harus dilaporkan adalah...",
    options: [
      { id: "A", text: "304,8 cm²" },
      { id: "B", text: "305 cm²" },
      { id: "C", text: "304 cm²" },
      { id: "D", text: "3,0 × 10² cm²" },
      { id: "E", text: "304,80 cm²" }
    ]
  },
  {
    id: "Q063",
    topic: "angka_penting",
    type: "pgk",
    stimulus: "Perhatikan empat hasil pencatatan data percobaan Fisika berikut:<br>1) 4,500 × 10³ m<br>2) 0,0720 kg<br>3) 50.000 s (tanpa tanda garis bawah)<br>4) 102,05 °C",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar mengenai jumlah angka penting pada data di atas!",
    options: [
      { id: "A", text: "Data nomor 1 memiliki 4 angka penting." },
      { id: "B", text: "Data nomor 2 memiliki 5 angka penting." },
      { id: "C", text: "Data nomor 2 memiliki 3 angka penting." },
      { id: "D", text: "Data nomor 3 memiliki 5 angka penting." },
      { id: "E", text: "Data nomor 4 memiliki 5 angka penting." }
    ]
  },
  {
    id: "Q064",
    topic: "angka_penting",
    type: "bs",
    stimulus: "Tiga potongan kawat tembaga disambung memanjang. Panjang masing-masing kawat hasil pengukuran adalah 12,45 cm, 8,2 cm, dan 5,125 cm.",
    question: "Evaluasilah kebenaran penerapan aturan angka penting pada penjumlahan panjang kawat berikut!",
    statements: [
      "Hasil penjumlahan matematis biasa ketiga panjang kawat adalah 25,775 cm.",
      "Berdasarkan aturan penjumlahan angka penting, hasil akhirnya harus ditulis 25,78 cm.",
      "Hasil akhir yang sesuai aturan angka penting adalah 25,8 cm (1 angka taksiran di belakang koma)."
    ]
  },
  {
    id: "Q065",
    topic: "angka_penting",
    type: "jodoh",
    stimulus: "Notasi ilmiah ditulis dalam bentuk <em>a × 10ⁿ</em> dengan <em>1 ≤ a < 10</em> dan mempertahankan jumlah angka pentingnya.",
    question: "Pasangkan bilangan di lajur kiri dengan bentuk notasi ilmiah yang tepat di lajur kanan!",
    leftItems: [
      { id: "L1", text: "0,0000380 m" },
      { id: "L2", text: "640.000 m (3 angka penting)" },
      { id: "L3", text: "0,0405 m" }
    ],
    rightOptions: [
      { id: "R1", text: "4,05 × 10⁻² m" },
      { id: "R2", text: "3,80 × 10⁻⁵ m" },
      { id: "R3", text: "6,40 × 10⁵ m" }
    ]
  },
  {
    id: "Q066",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Sebuah tangki berisi 145,8 liter bahan bakar dikurangi sebanyak 32,45 liter untuk mengisi generator cadangan sekolah.",
    question: "Sisa bahan bakar di dalam tangki berdasarkan aturan angka penting adalah...",
    options: [
      { id: "A", text: "113,35 liter" },
      { id: "B", text: "113,3 liter" },
      { id: "C", text: "113 liter" },
      { id: "D", text: "113,4 liter" },
      { id: "E", text: "1,1 × 10² liter" }
    ]
  },
  {
    id: "Q067",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Massa sebuah balok besi terukur 450,0 gram dan volumenya 60 cm³.",
    question: "Nilai massa jenis balok besi tersebut berdasarkan aturan pembagian angka penting adalah...",
    options: [
      { id: "A", text: "7,5 g/cm³" },
      { id: "B", text: "7,50 g/cm³" },
      { id: "C", text: "7,500 g/cm³" },
      { id: "D", text: "8 g/cm³" },
      { id: "E", text: "7,0 g/cm³" }
    ]
  },
  {
    id: "Q068",
    topic: "angka_penting",
    type: "pgk",
    stimulus: "Dalam perhitungan Fisika, terdapat perbedaan perlakuan antara <strong>angka penting</strong> (hasil pengukuran) dan <strong>angka eksak</strong> (hasil membilang/konstanta rumus).",
    question: "Pilihlah <strong>dua</strong> pernyataan yang benar mengenai angka eksak dan angka penting!",
    options: [
      { id: "A", text: "Jika diameter lingkaran terukur 14,0 cm (3 AP), maka jari-jarinya r = d / 2 ditulis 7 cm (1 AP)." },
      { id: "B", text: "Jika massa 1 kelereng terukur 12,4 gram (3 AP), maka massa 8 kelereng identik ditulis 99,2 gram (3 AP)." },
      { id: "C", text: "Angka 8 pada pernyataan B memiliki 1 angka penting sehingga hasil kali harus dibulatkan menjadi 100 gram." },
      { id: "D", text: "Bilangan hasil membilang jumlah siswa (misal: 36 siswa) merupakan bilangan eksak." },
      { id: "E", text: "Semua angka nol di sebelah kiri angka bukan nol termasuk angka penting." }
    ]
  },
  {
    id: "Q069",
    topic: "angka_penting",
    type: "bs",
    stimulus: "Dalam aturan pembulatan Fisika, jika angka tepat di sebelah kanan digit terakhir yang dipertahankan adalah angka 5 yang tidak diikuti angka bukan nol lagi, maka dilakukan pembulatan ke bilangan genap terdekat.",
    question: "Tentukan Benar atau Salah untuk hasil pembulatan hingga 3 angka penting berikut!",
    statements: [
      "Bilangan 24,65 dibulatkan menjadi 24,7.",
      "Bilangan 24,65 dibulatkan menjadi 24,6.",
      "Bilangan 18,35 dibulatkan menjadi 18,4."
    ]
  },
  {
    id: "Q070",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Sebuah ubin lantai berbentuk persegi memiliki luas terukur sebesar <strong>625 cm²</strong>.",
    question: "Berdasarkan aturan penarikan akar pada angka penting, panjang sisi ubin tersebut adalah...",
    options: [
      { id: "A", text: "25 cm" },
      { id: "B", text: "2,5 × 10¹ cm" },
      { id: "C", text: "25,00 cm" },
      { id: "D", text: "30 cm" },
      { id: "E", text: "25,0 cm" }
    ]
  },
  {
    id: "Q071",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Jarak rata-rata Bumi ke Matahari (1 Satuan Astronomi) adalah sekitar <strong>149.600.000.000 meter</strong>.",
    question: "Penulisan notasi ilmiah yang benar dengan mempertahankan 4 angka penting adalah...",
    options: [
      { id: "A", text: "14,96 × 10¹⁰ m" },
      { id: "B", text: "1,496 × 10¹¹ m" },
      { id: "C", text: "1,50 × 10¹¹ m" },
      { id: "D", text: "0,1496 × 10¹² m" },
      { id: "E", text: "1,496 × 10⁹ m" }
    ]
  },
  {
    id: "Q072",
    topic: "angka_penting",
    type: "jodoh",
    stimulus: "Hitunglah operasi bilangan hasil pengukuran berikut sesuai aturan angka penting.",
    question: "Pasangkan operasi perhitungan di lajur kiri dengan hasil akhirnya yang sesuai aturan angka penting di lajur kanan!",
    leftItems: [
      { id: "L1", text: "2,5 cm × 3,12 cm" },
      { id: "L2", text: "12,45 m + 3,1 m" },
      { id: "L3", text: "(4,0 cm)²" }
    ],
    rightOptions: [
      { id: "R1", text: "15,6 m" },
      { id: "R2", text: "16 cm²" },
      { id: "R3", text: "7,8 cm²" }
    ]
  },
  {
    id: "Q073",
    topic: "angka_penting",
    type: "pgk",
    stimulus: "Perhatikan penulisan angka berikut yang menggunakan tanda garis bawah pada angka nol terakhir untuk menunjukkan batas angka taksiran:<br>• Bilangan P = 45.0<u>0</u>0<br>• Bilangan Q = 4.500",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang tepat mengenai kedua bilangan tersebut!",
    options: [
      { id: "A", text: "Bilangan P memiliki 4 angka penting." },
      { id: "B", text: "Bilangan Q memiliki 2 angka penting." },
      { id: "C", text: "Bilangan P dan Q memiliki jumlah angka penting yang sama." },
      { id: "D", text: "Tanda garis bawah berfungsi menandai angka signifikan terakhir pada bilangan bulat besar." },
      { id: "E", text: "Bilangan Q memiliki 4 angka penting." }
    ]
  },
  {
    id: "Q074",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Kecepatan cahaya di ruang hampa adalah <strong>3,00 × 10⁸ m/s</strong>. Cahaya dari sebuah bintang memerlukan waktu <strong>2,0 × 10² sekon</strong> untuk sampai ke detektor satelit.",
    question: "Jarak bintang tersebut ke satelit sesuai aturan angka penting dan notasi ilmiah adalah...",
    options: [
      { id: "A", text: "6,00 × 10¹⁰ m" },
      { id: "B", text: "6 × 10¹⁰ m" },
      { id: "C", text: "6,0 × 10¹⁰ m" },
      { id: "D", text: "6,0 × 10⁶ m" },
      { id: "E", text: "0,6 × 10¹¹ m" }
    ]
  },
  {
    id: "Q075",
    topic: "angka_penting",
    type: "bs",
    stimulus: "Seorang siswa menjumlahkan dua besaran massa: m₁ = 2,4 × 10³ gram dan m₂ = 3,5 × 10² gram.",
    question: "Evaluasilah langkah-langkah perhitungan penjumlahan notasi ilmiah berikut!",
    statements: [
      "Sebelum dijumlahkan, pangkat sepuluh kedua bilangan harus disamakan terlebih dahulu (misal menjadi 10³).",
      "Hasil penjumlahan yang benar adalah 5,9 × 10⁵ gram.",
      "Hasil penjumlahan yang sesuai aturan angka penting adalah 2,75 × 10³ gram."
    ]
  },
  {
    id: "Q076",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Muatan satu buah elektron sebesar <strong>0,0000000000000000001602 C</strong> (terdapat 18 angka nol di belakang koma sebelum angka 1).",
    question: "Penulisan notasi ilmiah yang paling tepat untuk muatan elektron tersebut adalah...",
    options: [
      { id: "A", text: "1,602 × 10⁻¹⁹ C" },
      { id: "B", text: "1,602 × 10⁻¹⁸ C" },
      { id: "C", text: "16,02 × 10⁻²⁰ C" },
      { id: "D", text: "1,6 × 10⁻¹⁹ C" },
      { id: "E", text: "1,602 × 10¹⁹ C" }
    ]
  },
  {
    id: "Q077",
    topic: "angka_penting",
    type: "pg",
    stimulus: "Sebuah taman sekolah berbentuk segitiga siku-siku dengan panjang alas terukur 8,40 m dan tinggi terukur 5,0 m.",
    question: "Luas taman tersebut (L = ½ × alas × tinggi) menurut aturan angka penting adalah...",
    options: [
      { id: "A", text: "21,0 m²" },
      { id: "B", text: "21,00 m²" },
      { id: "C", text: "20 m²" },
      { id: "D", text: "21 m²" },
      { id: "E", text: "2,10 × 10¹ m²" }
    ]
  },
  {
    id: "Q078",
    topic: "angka_penting",
    type: "jodoh",
    stimulus: "Identifikasi jumlah angka penting pada masing-masing hasil pengukuran alat laboratorium berikut.",
    question: "Pasangkan hasil pengukuran di lajur kiri dengan jumlah angka pentingnya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "0,08040 m" },
      { id: "L2", text: "0,009 m" },
      { id: "L3", text: "10,00 s" }
    ],
    rightOptions: [
      { id: "R1", text: "1 angka penting" },
      { id: "R2", text: "4 angka penting (nol di tengah & akhir desimal)" },
      { id: "R3", text: "4 angka penting (nol di belakang koma)" }
    ]
  },

  // ================= MATERI 6: VEKTOR (Q079 - Q100) =================
  {
    id: "Q079",
    topic: "vektor",
    type: "pg",
    stimulus: `Dua petugas kebersihan menarik sebuah kontainer sampah di halaman sekolah dengan gaya masing-masing <strong>F₁ = 6 N</strong> ke arah timur dan <strong>F₂ = 8 N</strong> ke arah utara seperti pada diagram koordinat berikut:<br>
    <svg width="240" height="150" viewBox="0 0 240 150" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <line x1="40" y1="120" x2="210" y2="120" stroke="#94a3b8" stroke-dasharray="3,3"/>
      <line x1="40" y1="15" x2="40" y2="125" stroke="#94a3b8" stroke-dasharray="3,3"/>
      <!-- F2 ke atas (Utara) -->
      <line x1="40" y1="120" x2="40" y2="30" stroke="#2563eb" stroke-width="2.5"/>
      <polygon points="40,22 35,34 45,34" fill="#2563eb"/>
      <text x="50" y="42" font-size="11" fill="#2563eb" font-weight="bold">F₂ = 8 N (Utara)</text>
      <!-- F1 ke kanan (Timur) -->
      <line x1="40" y1="120" x2="150" y2="120" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="158,120 146,115 146,125" fill="#dc2626"/>
      <text x="115" y="138" font-size="11" fill="#dc2626" font-weight="bold">F₁ = 6 N (Timur)</text>
      <!-- Sudut siku -->
      <rect x="40" y="108" width="12" height="12" fill="none" stroke="#0f172a"/>
    </svg>`,
    question: "Besar resultan kedua gaya tarik yang bekerja pada kontainer tersebut adalah...",
    options: [
      { id: "A", text: "2 N" },
      { id: "B", text: "14 N" },
      { id: "C", text: "10 N" },
      { id: "D", text: "48 N" },
      { id: "E", text: "100 N" }
    ]
  },
  {
    id: "Q080",
    topic: "vektor",
    type: "pg",
    stimulus: `Seorang anak menarik mobil-mobilan dengan tali membentuk sudut <strong>60°</strong> terhadap lantai mendatar dengan gaya <strong>F = 20 N</strong> (cos 60° = 0,5; sin 60° = 0,5√3):<br>
    <svg width="260" height="130" viewBox="0 0 260 130" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <line x1="20" y1="105" x2="240" y2="105" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="40" y="75" width="45" height="30" rx="4" fill="#cbd5e1" stroke="#334155"/>
      <line x1="85" y1="90" x2="185" y2="30" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="192,26 179,28 184,36" fill="#dc2626"/>
      <line x1="85" y1="90" x2="195" y2="90" stroke="#64748b" stroke-dasharray="4,3"/>
      <text x="120" y="84" font-size="11" fill="#0f172a">60°</text>
      <text x="145" y="25" font-size="11" fill="#dc2626" font-weight="bold">F = 20 N</text>
    </svg>`,
    question: "Komponen gaya pada arah horizontal (<em>Fₓ</em>) yang efektif menarik mobil-mobilan maju ke depan adalah...",
    options: [
      { id: "A", text: "20 N" },
      { id: "B", text: "10 N" },
      { id: "C", text: "10√3 N" },
      { id: "D", text: "5 N" },
      { id: "E", text: "10√2 N" }
    ]
  },
  {
    id: "Q081",
    topic: "vektor",
    type: "pgk",
    stimulus: `Perhatikan gambar penjumlahan tiga buah vektor <strong>A</strong>, <strong>B</strong>, dan <strong>C</strong> dengan metode poligon berikut:<br>
    <svg width="260" height="120" viewBox="0 0 260 120" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <!-- A: (40,90) ke (110,90) -->
      <line x1="40" y1="90" x2="105" y2="90" stroke="#2563eb" stroke-width="2"/>
      <polygon points="110,90 100,86 100,94" fill="#2563eb"/>
      <text x="70" y="105" font-size="11" fill="#2563eb" font-weight="bold">A</text>
      <!-- B: (110,90) ke (160,30) -->
      <line x1="110" y1="90" x2="156" y2="35" stroke="#16a34a" stroke-width="2"/>
      <polygon points="160,30 151,35 157,40" fill="#16a34a"/>
      <text x="142" y="65" font-size="11" fill="#16a34a" font-weight="bold">B</text>
      <!-- C: (40,90) ke (160,30) -->
      <line x1="40" y1="90" x2="154" y2="33" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
      <polygon points="160,30 149,31 153,38" fill="#dc2626"/>
      <text x="85" y="52" font-size="11" fill="#dc2626" font-weight="bold">C</text>
    </svg>`,
    question: "Pilihlah <strong>tiga</strong> persamaan aljabar vektor yang benar sesuai gambar poligon di atas!",
    options: [
      { id: "A", text: "C = A + B" },
      { id: "B", text: "A + B + C = 0" },
      { id: "C", text: "A = C − B" },
      { id: "D", text: "B = C − A" },
      { id: "E", text: "A = B + C" }
    ]
  },
  {
    id: "Q082",
    topic: "vektor",
    type: "bs",
    stimulus: "Dua buah vektor gaya masing-masing besarnya F₁ = 5 N dan F₂ = 5 N bekerja pada satu titik tangkap yang sama.",
    question: "Tentukan Benar atau Salah untuk hasil resultan kedua vektor pada berbagai sudut apit berikut!",
    statements: [
      "Jika sudut apit kedua vektor 0° (searah), besar resultannya adalah 10 N.",
      "Jika sudut apit kedua vektor 120°, besar resultannya adalah 5 N.",
      "Jika sudut apit kedua vektor 180° (berlawanan arah), besar resultannya adalah 10 N."
    ]
  },
  {
    id: "Q083",
    topic: "vektor",
    type: "jodoh",
    stimulus: "Sebuah vektor gaya <strong>F = 40 N</strong> berada pada kuadran I membentuk sudut <strong>30°</strong> terhadap sumbu-X positif (sin 30° = 0,5; cos 30° = 0,5√3).",
    question: "Pasangkan besaran komponen vektor di lajur kiri dengan nilainya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Komponen vertikal (Fy)" },
      { id: "L2", text: "Komponen horizontal (Fx)" },
      { id: "L3", text: "Besar resultan √(Fx² + Fy²)" }
    ],
    rightOptions: [
      { id: "R1", text: "40 N" },
      { id: "R2", text: "20√3 N" },
      { id: "R3", text: "20 N" }
    ]
  },
  {
    id: "Q084",
    topic: "vektor",
    type: "pg",
    stimulus: "Seorang kurir paket mengendarai motor dari posko menuju rumah pelanggan: mula-mula ia bergerak ke timur sejauh <strong>300 meter</strong>, lalu belok ke utara sejauh <strong>400 meter</strong>, dan terakhir belok ke barat sejauh <strong>600 meter</strong>.",
    question: "Besar perpindahan total kurir paket dari posko hingga titik tujuan adalah...",
    options: [
      { id: "A", text: "1.300 m" },
      { id: "B", text: "700 m" },
      { id: "C", text: "100 m" },
      { id: "D", text: "500 m" },
      { id: "E", text: "300 m" }
    ]
  },
  {
    id: "Q085",
    topic: "vektor",
    type: "pg",
    stimulus: "Sebuah perahu motor menyeberangi sungai yang lebarnya 120 meter dengan kecepatan perahu tegak lurus arus sebesar <strong>4 m/s</strong>. Pada saat yang sama, air sungai mengalir ke hilir dengan kecepatan <strong>3 m/s</strong>.",
    question: "Besar kecepatan resultan perahu terhadap tepi sungai adalah...",
    options: [
      { id: "A", text: "5 m/s" },
      { id: "B", text: "7 m/s" },
      { id: "C", text: "1 m/s" },
      { id: "D", text: "12 m/s" },
      { id: "E", text: "25 m/s" }
    ]
  },
  {
    id: "Q086",
    topic: "vektor",
    type: "pgk",
    stimulus: "Diketahui dua vektor satuan dalam bidang Cartesius: <strong>A = 3i + 4j</strong> dan <strong>B = 5i − 4j</strong>.",
    question: "Pilihlah <strong>dua</strong> pernyataan yang benar hasil operasi kedua vektor tersebut!",
    options: [
      { id: "A", text: "Vektor resultan A + B adalah 8i + 8j." },
      { id: "B", text: "Vektor resultan A + B adalah 8i." },
      { id: "C", text: "Besar (magnitudo) vektor A adalah 7 satuan." },
      { id: "D", text: "Selisih vektor A − B adalah −2i." },
      { id: "E", text: "Besar (magnitudo) vektor A adalah 5 satuan." }
    ]
  },
  {
    id: "Q087",
    topic: "vektor",
    type: "bs",
    stimulus: "Dua buah vektor gaya masing-masing bernilai 3 N dan 7 N dapat dikombinasikan dengan berbagai variasi sudut apit α.",
    question: "Evaluasilah kemungkinan besar resultan (R) yang dapat dihasilkan oleh kedua vektor tersebut!",
    statements: [
      "Resultan kedua vektor mungkin bernilai 2 N.",
      "Resultan maksimum kedua vektor adalah 10 N.",
      "Resultan minimum kedua vektor adalah 4 N."
    ]
  },
  {
    id: "Q088",
    topic: "vektor",
    type: "pg",
    stimulus: `Tiga buah vektor gaya bekerja pada satu titik tangkap seperti pada diagram berikut (sin 37° = 0,6; cos 37° = 0,8):<br>
    • <strong>F₁ = 10 N</strong> searah sumbu-X positif<br>
    • <strong>F₂ = 15 N</strong> membentuk sudut 37° di atas sumbu-X positif<br>
    • <strong>F₃ = 9 N</strong> searah sumbu-Y negatif`,
    question: "Besar komponen resultan gaya pada sumbu-X (<em>ΣFx</em>) dan sumbu-Y (<em>ΣFy</em>) berturut-turut adalah...",
    options: [
      { id: "A", text: "ΣFx = 19 N dan ΣFy = 0 N" },
      { id: "B", text: "ΣFx = 22 N dan ΣFy = 9 N" },
      { id: "C", text: "ΣFx = 22 N dan ΣFy = 0 N" },
      { id: "D", text: "ΣFx = 12 N dan ΣFy = 18 N" },
      { id: "E", text: "ΣFx = 25 N dan ΣFy = −9 N" }
    ]
  },
  {
    id: "Q089",
    topic: "vektor",
    type: "pg",
    stimulus: "Dua buah vektor gaya masing-masing besarnya <strong>F₁ = 3 N</strong> dan <strong>F₂ = 5 N</strong> mengapit sudut <strong>60°</strong> (cos 60° = 0,5).",
    question: "Dengan menggunakan rumus kosinus jajargenjang <em>R = √(F₁² + F₂² + 2·F₁·F₂·cos α)</em>, besar resultan kedua gaya adalah...",
    options: [
      { id: "A", text: "8 N" },
      { id: "B", text: "√34 N" },
      { id: "C", text: "√19 N" },
      { id: "D", text: "6 N" },
      { id: "E", text: "7 N" }
    ]
  },
  {
    id: "Q090",
    topic: "vektor",
    type: "jodoh",
    stimulus: "Dalam metode penguraian vektor pada koordinat Cartesius (kuadran I s.d. IV), tanda positif (+) atau negatif (−) menentukan arah komponen.",
    question: "Pasangkan posisi arah vektor di lajur kiri dengan tanda komponen (Fx, Fy) di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Kuadran II (Barat Laut)" },
      { id: "L2", text: "Kuadran III (Barat Daya)" },
      { id: "L3", text: "Kuadran IV (Tenggara)" }
    ],
    rightOptions: [
      { id: "R1", text: "Fx positif (+), Fy negatif (−)" },
      { id: "R2", text: "Fx negatif (−), Fy positif (+)" },
      { id: "R3", text: "Fx negatif (−), Fy negatif (−)" }
    ]
  },
  {
    id: "Q091",
    topic: "vektor",
    type: "pg",
    stimulus: `Pada kertas berpetak (1 kotak = 1 satuan), sebuah vektor perpindahan <strong>S</strong> digambarkan dari titik koordinat (2, 1) menuju titik (6, 4):<br>
    <svg width="200" height="130" viewBox="0 0 200 130" style="background:#fff;border:1px solid #cbd5e1;border-radius:6px;margin-top:6px;">
      <line x1="25" y1="110" x2="185" y2="110" stroke="#64748b"/>
      <line x1="25" y1="15" x2="25" y2="110" stroke="#64748b"/>
      <circle cx="65" cy="90" r="3.5" fill="#0f172a"/><text x="55" y="104" font-size="10">(2,1)</text>
      <circle cx="145" cy="30" r="3.5" fill="#dc2626"/><text x="148" y="28" font-size="10">(6,4)</text>
      <line x1="65" y1="90" x2="140" y2="34" stroke="#dc2626" stroke-width="2.5"/>
      <polygon points="145,30 134,33 139,40" fill="#dc2626"/>
      <text x="92" y="55" font-size="11" fill="#dc2626" font-weight="bold">S</text>
    </svg>`,
    question: "Panjang (besar) vektor perpindahan <strong>S</strong> tersebut adalah...",
    options: [
      { id: "A", text: "7 satuan" },
      { id: "B", text: "5 satuan" },
      { id: "C", text: "4 satuan" },
      { id: "D", text: "3 satuan" },
      { id: "E", text: "12 satuan" }
    ]
  },
  {
    id: "Q092",
    topic: "vektor",
    type: "pgk",
    stimulus: "Sebuah drone terbang mendatar ke arah timur dengan kecepatan <strong>12 m/s</strong>, kemudian tertiup angin dari arah selatan menuju utara dengan kecepatan <strong>5 m/s</strong>.",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar mengenai gerak drone tersebut!",
    options: [
      { id: "A", text: "Arah gerak resultan drone berbelok ke arah timur laut." },
      { id: "B", text: "Besar kelajuan resultan drone adalah 17 m/s." },
      { id: "C", text: "Besar kelajuan resultan drone adalah 7 m/s." },
      { id: "D", text: "Besar kelajuan resultan drone adalah 13 m/s." },
      { id: "E", text: "Dalam waktu 10 detik, perpindahan total drone mencapai 130 meter." }
    ]
  },
  {
    id: "Q093",
    topic: "vektor",
    type: "bs",
    stimulus: "Dua vektor <strong>P = 2i + 3j</strong> dan <strong>Q = −3i + 2j</strong> dianalisis menggunakan perkalian titik (dot product).",
    question: "Tentukan kebenaran analisis hubungan kedua vektor berikut!",
    statements: [
      "Hasil perkalian titik P · Q bernilai nol.",
      "Kedua vektor P dan Q saling sejajar dan searah.",
      "Sudut yang dibentuk antara vektor P dan Q adalah 90° (saling tegak lurus)."
    ]
  },
  {
    id: "Q094",
    topic: "vektor",
    type: "pg",
    stimulus: "Sebuah benda bermassa 4 kg berada di atas bidang miring licin yang memiliki sudut kemiringan <strong>30°</strong> terhadap bidang datar (g = 10 m/s², sin 30° = 0,5).",
    question: "Besar komponen gaya berat benda yang sejajar bidang miring (penyebab benda meluncur turun) adalah...",
    options: [
      { id: "A", text: "20 N" },
      { id: "B", text: "40 N" },
      { id: "C", text: "20√3 N" },
      { id: "D", text: "10 N" },
      { id: "E", text: "4 N" }
    ]
  },
  {
    id: "Q095",
    topic: "vektor",
    type: "pg",
    stimulus: "Dua buah vektor yang sama besar (<em>F₁ = F₂ = F</em>) menghasilkan vektor resultan yang besarnya juga sama dengan <em>F</em> (<em>R = F</em>).",
    question: "Besar sudut apit antara kedua vektor tersebut adalah...",
    options: [
      { id: "A", text: "30°" },
      { id: "B", text: "45°" },
      { id: "C", text: "60°" },
      { id: "D", text: "120°" },
      { id: "E", text: "90°" }
    ]
  },
  {
    id: "Q096",
    topic: "vektor",
    type: "pgk",
    stimulus: "Dalam menggambar penjumlahan vektor secara grafis di kertas milimeter blok, terdapat dua metode utama yaitu metode <strong>segitiga/poligon</strong> dan metode <strong>jajargenjang</strong>.",
    question: "Pilihlah <strong>dua</strong> aturan penggambaran vektor grafis yang benar!",
    options: [
      { id: "A", text: "Pada metode poligon, pangkal vektor kedua diletakkan berimpit pada ujung kepala vektor pertama." },
      { id: "B", text: "Pada metode jajargenjang, pangkal vektor kedua diletakkan di ujung vektor pertama." },
      { id: "C", text: "Pada metode jajargenjang, pangkal kedua vektor dipertemukan pada satu titik tangkap yang sama." },
      { id: "D", text: "Vektor resultan pada metode poligon ditarik dari ujung vektor terakhir menuju pangkal vektor pertama." },
      { id: "E", text: "Panjang anak panah vektor tidak perlu disesuaikan dengan skala nilai vektornya." }
    ]
  },
  {
    id: "Q097",
    topic: "vektor",
    type: "jodoh",
    stimulus: "Diketahui dua vektor gaya: <strong>F₁ = 12 N</strong> dan <strong>F₂ = 5 N</strong>.",
    question: "Pasangkan kondisi sudut antara F₁ dan F₂ di lajur kiri dengan besar resultannya di lajur kanan!",
    leftItems: [
      { id: "L1", text: "Saling tegak lurus (α = 90°)" },
      { id: "L2", text: "Berlawanan arah (α = 180°)" },
      { id: "L3", text: "Searah (α = 0°)" }
    ],
    rightOptions: [
      { id: "R1", text: "13 N" },
      { id: "R2", text: "17 N" },
      { id: "R3", text: "7 N" }
    ]
  },
  {
    id: "Q098",
    topic: "vektor",
    type: "bs",
    stimulus: "Seorang siswa berjalan 60 meter ke utara, lalu 80 meter ke timur dalam selang waktu total 20 sekon.",
    question: "Evaluasilah pernyataan kinematika vektor berikut berdasarkan perjalanan siswa tersebut!",
    statements: [
      "Besar perpindahan siswa tersebut adalah 140 meter.",
      "Besar kecepatan rata-rata siswa tersebut adalah 5 m/s.",
      "Kelajuan rata-rata siswa tersebut sama besar dengan kecepatan rata-ratanya."
    ]
  },
  {
    id: "Q099",
    topic: "vektor",
    type: "pg",
    stimulus: "Sebuah vektor kecepatan memiliki komponen horizontal <em>vx = −6 m/s</em> dan komponen vertikal <em>vy = 6 m/s</em>.",
    question: "Arah vektor kecepatan tersebut terhadap sumbu-X positif (diukur berlawanan arah jarum jam) adalah...",
    options: [
      { id: "A", text: "45°" },
      { id: "B", text: "135°" },
      { id: "C", text: "225°" },
      { id: "D", text: "315°" },
      { id: "E", text: "90°" }
    ]
  },
  {
    id: "Q100",
    topic: "vektor",
    type: "pgk",
    stimulus: "Sebuah benda diam di lantai licin mendapat tiga gaya mendatar: <strong>F₁ = 10 N</strong> ke kanan, <strong>F₂ = 6 N</strong> ke kiri, dan <strong>F₃</strong> agar benda tetap dalam keadaan setimbang (<em>ΣF = 0</em>).",
    question: "Pilihlah <strong>tiga</strong> pernyataan yang benar agar kondisi kesetimbangan benda tercapai!",
    options: [
      { id: "A", text: "Besar gaya F₃ harus sebesar 16 N." },
      { id: "B", text: "Besar gaya F₃ harus sebesar 4 N." },
      { id: "C", text: "Arah gaya F₃ harus menuju ke kiri (searah dengan F₂)." },
      { id: "D", text: "Resultan dari F₁ dan F₂ saja sebelum diberi F₃ adalah 4 N ke kanan." },
      { id: "E", text: "Arah gaya F₃ harus menuju ke kanan (searah dengan F₁)." }
    ]
  }
];
