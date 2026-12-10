export interface AreaProfile {
  name: string;
  zone: string;
  dispatchEstimate: string;
  subAreas: string;
  housingProfile: string;
  topDemand: string;
  localTip: string;
}

export const AREA_PROFILES: Record<string, AreaProfile> = {
  'pondok-indah': {
    name: 'Pondok Indah',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '15–25 menit dari kantor Lebak Bulus',
    subAreas: 'Metro Pondok Indah, Pondok Pinang, Pinang Perak, Kartika Utama, dan sekitarnya',
    housingProfile:
      'Kawasan hunian premium dengan rumah tapak bertingkat dan halaman luas membutuhkan ART yang telaten merawat area dalam maupun teras, serta Baby Sitter yang terbiasa mendampingi jadwal sekolah internasional anak.',
    topDemand: 'Baby Sitter balita berpengalaman, ART senior masak & kebersihan rumah besar, serta Perawat Lansia live-in.',
    localTip: 'Karena jarak sangat dekat dari kantor kami di Lebak Bulus, wawancara tatap muka maupun pengantaran pekerja siap kerja bisa dilakukan di hari yang sama.',
  },
  'kemang': {
    name: 'Kemang',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '25–40 menit dari kantor Lebak Bulus',
    subAreas: 'Kemang Raya, Kemang Timur, Kemang Selatan, Bangka, dan Ampera',
    housingProfile:
      'Lingkungan ekspatriat, townhouse, dan keluarga profesional muda di Kemang sering membutuhkan asisten rumah tangga yang rapi menjaga privasi serta Baby Sitter komunikatif untuk aktivitas harian anak.',
    topDemand: 'Baby Sitter pengasuh anak aktif, ART serabutan yang terbiasa standar kebersihan tinggi, dan ART harian/menginap.',
    localTip: 'Tersedia opsi wawancara video call sebelum pengantaran langsung ke area Kemang dan Bangka.',
  },
  'cilandak': {
    name: 'Cilandak',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '10–20 menit dari kantor Lebak Bulus',
    subAreas: 'Cilandak Barat, Cipete Selatan, Cilandak Timur, dan sekitar Jalan Fatmawati–Antasari',
    housingProfile:
      'Sebagai kecamatan yang sama dengan kantor pusat Jasa Mandiri, keluarga di Cilandak memiliki akses tercepat untuk penjemputan, pengantaran, maupun layanan mediasi langsung apabila dibutuhkan.',
    topDemand: 'ART rumah tangga, Baby Sitter newborn & balita, serta Perawat Lansia pendamping kontrol rumah sakit.',
    localTip: 'Klien di Cilandak dapat mengunjungi kantor kami di Jl. Gunung Balong III No. 78 atau meminta tim mengantar kandidat langsung ke rumah.',
  },
  'lebak-bulus': {
    name: 'Lebak Bulus',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '5–15 menit (lokasi kantor pusat Jasa Mandiri)',
    subAreas: 'Gunung Balong, Karang Tengah, Pasar Jumat, Cirendeu perbatasan, dan sekitar MRT Lebak Bulus',
    housingProfile:
      'Dekat dengan pusat aktivitas dan stasiun MRT Lebak Bulus, banyak pekerja kantoran membutuhkan tenaga kerja domestik yang jujur memegang rumah selama jam kerja serta siap menjaga anak maupun orang tua.',
    topDemand: 'ART menginap maupun pulang-pergi, Baby Sitter siap kirim cepat, dan Perawat Lansia non-medis.',
    localTip: 'Pengantaran pekerja di sekitar Lebak Bulus dapat diproses paling cepat setelah verifikasi administrasi selesai.',
  },
  'kebayoran': {
    name: 'Kebayoran',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '25–40 menit dari kantor Lebak Bulus',
    subAreas: 'Kebayoran Baru (Senopati, Gunawarman, Dharmawangsa, Gandaria) & Kebayoran Lama (Permata Hijau, Pondok Pinang)',
    housingProfile:
      'Hunian keluarga mapan maupun apartemen eksklusif di Kebayoran Baru dan Permata Hijau membutuhkan pekerja yang menjaga etika kerja, kerapian ruangan, serta manajemen dapur keluarga.',
    topDemand: 'ART senior masak harian, Baby Sitter newborn bersertifikat, dan Perawat Lansia.',
    localTip: 'Untuk unit apartemen di area Senopati atau Dharmawangsa, tim admin membantu memastikan kelengkapan KTP/KK untuk registrasi akses gedung.',
  },
  'kuningan': {
    name: 'Kuningan',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '35–55 menit dari kantor Lebak Bulus',
    subAreas: 'Mega Kuningan, Rasuna Said, Setiabudi, Karet Kuningan, dan Casablanca',
    housingProfile:
      'Dominasi hunian apartemen bertingkat dan eksekutif sibuk di kawasan Segitiga Emas Kuningan membutuhkan ART atau Nanny yang cekatan, terbiasa menggunakan peralatan rumah tangga modern, serta menghargai privasi.',
    topDemand: 'Baby Sitter apartemen, ART cekatan alat elektronik rumah tangga, dan pengasuh balita.',
    localTip: 'Kami menyiapkan dokumen identitas asli/salinan terverifikasi untuk mempermudah izin tinggal pekerja di pengelola apartemen kawasan Kuningan.',
  },
  'menteng': {
    name: 'Menteng',
    zone: 'Jakarta Pusat',
    dispatchEstimate: '40–60 menit dari kantor Lebak Bulus',
    subAreas: 'Menteng, Gondangdia, Cikini, Teuku Umar, dan Imam Bonjol',
    housingProfile:
      'Banyak rumah keluarga besar dan hunian multi-generasi di Menteng memerlukan pendampingan Perawat Lansia yang sabar serta ART senior yang menjaga kebersihan rumah secara menyeluruh.',
    topDemand: 'Perawat Lansia berpengalaman (medis & non-medis), ART senior terlatih, dan Baby Sitter.',
    localTip: 'Untuk kebutuhan perawatan lansia pasca rawat inap atau bedrest di wilayah Jakarta Pusat, tersedia kandidat dengan latar belakang pelatihan keperawatan dasar.',
  },
  'fatmawati': {
    name: 'Fatmawati',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '15–25 menit dari kantor Lebak Bulus',
    subAreas: 'Cipete Utara, Cipete Selatan, Gandaria Selatan, dan koridor RS Fatmawati',
    housingProfile:
      'Dekat dengan koridor RS Fatmawati dan kawasan hunian keluarga, permintaan tertinggi meliputi pendamping lansia maupun ART untuk rumah keluarga dengan anak usia sekolah.',
    topDemand: 'Perawat Lansia pendamping harian/live-in, ART momong anak, dan Baby Sitter.',
    localTip: 'Jarak yang dekat ke kantor Lebak Bulus memudahkan proses wawancara langsung maupun penggantian cepat jika dibutuhkan.',
  },
  'tb-simatupang': {
    name: 'TB Simatupang',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '15–30 menit dari kantor Lebak Bulus',
    subAreas: 'Koridor perkantoran TB Simatupang, Ragunan, Pasar Minggu Barat, dan Lenteng Agung',
    housingProfile:
      'Pasangan bekerja di kawasan bisnis TB Simatupang memerlukan dukungan tenaga kerja rumah tangga yang bisa diandalkan agar urusan anak dan kebersihan rumah tetap berjalan teratur.',
    topDemand: 'Baby Sitter balita, ART serabutan, dan Perawat Lansia live-in.',
    localTip: 'Jadwal wawancara kandidat dapat diatur fleksibel via video call di sela jam kerja kantor.',
  },
  'tanjung-barat': {
    name: 'Tanjung Barat',
    zone: 'Jakarta Selatan',
    dispatchEstimate: '25–40 menit dari kantor Lebak Bulus',
    subAreas: 'Tanjung Barat, Jagakarsa, Lenteng Agung, dan Pejaten Timur',
    housingProfile:
      'Kompleks perumahan keluarga dan klaster di Tanjung Barat dan Jagakarsa umumnya mencari ART menginap yang telaten mengurus rumah sekaligus membantu menjaga anak sepulang sekolah.',
    topDemand: 'ART momong anak, ART pemula/terlatih, dan Baby Sitter.',
    localTip: 'Pengantaran langsung oleh tim armada Jasa Mandiri tersedia setiap hari Senin–Minggu.',
  },
  'cinere': {
    name: 'Cinere',
    zone: 'Depok / Perbatasan Jakarta Selatan',
    dispatchEstimate: '15–25 menit dari kantor Lebak Bulus',
    subAreas: 'Cinere, Gandul, Pangkalan Jati, Bukit Cinere Indah, dan Limo',
    housingProfile:
      'Berbatasan langsung dengan Lebak Bulus, kawasan perumahan asri di Cinere banyak dihuni keluarga besar maupun pasangan pensiunan yang membutuhkan ART dan Perawat Lansia jangka panjang.',
    topDemand: 'Perawat Lansia non-medis/medis, ART rumah tangga, dan Baby Sitter.',
    localTip: 'Karena akses sangat dekat melalui Karang Tengah/Lebak Bulus, pengiriman dan garansi penggantian berlangsung sangat cepat.',
  },
  'kelapa-gading': {
    name: 'Kelapa Gading',
    zone: 'Jakarta Utara',
    dispatchEstimate: '50–80 menit via Tol Dalam Kota / JORR',
    subAreas: 'Kelapa Gading Barat, Kelapa Gading Timur, Pegangsaan Dua, dan kawasan Summarecon Kelapa Gading',
    housingProfile:
      'Keluarga pebisnis dan hunian klaster di Kelapa Gading sering mengutamakan pekerja yang siap menginap (live-in), terbiasa disiplin menjaga kebersihan rumah bertingkat, serta amanah menjaga anak.',
    topDemand: 'Baby Sitter newborn & balita, ART terlatih memasak & kebersihan, serta Perawat Lansia.',
    localTip: 'Kami menyediakan opsi pekerja dengan kriteria khusus masakan keluarga maupun keterangan alergi/hewan peliharaan (seperti tidak takut anjing).',
  },
  'pik': {
    name: 'PIK (Pantai Indah Kapuk)',
    zone: 'Jakarta Utara & Tangerang Utara',
    dispatchEstimate: '45–75 menit via Tol JORR W1 / Tol Bandara',
    subAreas: 'PIK 1, Golf Island, Riverwalk, PIK 2, Pantai Maju, dan sekitar PIK Avenue',
    housingProfile:
      'Hunian modern di PIK 1 maupun klaster baru PIK 2 memerlukan Baby Sitter yang terbiasa merawat bayi/balita dengan standar kebersihan tinggi serta ART yang mampu mengelola rumah modern dan rapi.',
    topDemand: 'Baby Sitter spesialis newborn/balita, ART senior bersih-bersih rumah besar, dan Perawat Lansia.',
    localTip: 'Kandidat dapat diseleksi berdasarkan pengalaman sebelumnya di perumahan PIK/Pluit serta preferensi kebutuhan rumah tangga khusus.',
  },
  'kembangan': {
    name: 'Kembangan',
    zone: 'Jakarta Barat',
    dispatchEstimate: '30–45 menit via Tol JORR W2',
    subAreas: 'Puri Indah, Kembangan Utara, Kembangan Selatan, Meruya, dan Joglo',
    housingProfile:
      'Kawasan perumahan keluarga di Puri Indah dan Meruya membutuhkan ART yang teratur mengatur pekerjaan rumah tangga harian serta Baby Sitter yang sabar mendampingi tumbuh kembang balita.',
    topDemand: 'Baby Sitter balita, ART serabutan/masak, dan Perawat Lansia.',
    localTip: 'Akses langsung Tol JORR W2 dari Lebak Bulus membuat pengantaran ke Kembangan dan Puri Indah cukup singkat.',
  },
  'bsd-city': {
    name: 'BSD City & Serpong',
    zone: 'Tangerang Selatan',
    dispatchEstimate: '35–55 menit via Tol Serpong–Cinere / Pondok Aren',
    subAreas: 'BSD City (The Zora, Greenwich, Vanya Park, Foresta), Serpong, Alam Sutera, dan Gading Serpong',
    housingProfile:
      'Kawasan kota mandiri BSD City dan Serpong didominasi keluarga muda yang bekerja dengan anak usia bayi hingga SD, sehingga membutuhkan Baby Sitter terlatih sekaligus ART yang cekatan.',
    topDemand: 'Baby Sitter newborn & batita, ART momong anak, dan ART serabutan live-in.',
    localTip: 'Tersambungnya Tol Serpong–Cinere memudahkan armada kami mengantar pekerja langsung ke gerbang klaster BSD City di hari yang sama.',
  },
  'tigaraksa': {
    name: 'Tigaraksa',
    zone: 'Kabupaten Tangerang',
    dispatchEstimate: '65–95 menit via Tol Jakarta–Merak',
    subAreas: 'Tigaraksa, Cikupa, Citra Raya perbatasan, dan Balaraja',
    housingProfile:
      'Keluarga yang tinggal di kawasan berkembang Tigaraksa dan sekitarnya memerlukan pekerja rumah tangga sistem menginap (live-in) yang siap menetap dalam kontrak kerja jangka panjang.',
    topDemand: 'ART live-in permanen, pengasuh anak, dan pendamping orang tua.',
    localTip: 'Seluruh pengiriman pekerja ke Tigaraksa tetap terlindungi kontrak resmi dan garansi penggantian selama 3 bulan (area Jabodetabek).',
  },
  'tenjo': {
    name: 'Tenjo',
    zone: 'Kabupaten Bogor Barat',
    dispatchEstimate: '75–105 menit dari Jakarta Selatan',
    subAreas: 'Kota Podomoro Tenjo, kawasan Stasiun Tenjo, dan perbatasan Parung Panjang',
    housingProfile:
      'Sebagai kawasan hunian baru yang sedang tumbuh pesat, keluarga komuter di Tenjo membutuhkan tenaga ART atau Baby Sitter menginap yang mandiri menjaga rumah saat orang tua bekerja ke Jakarta.',
    topDemand: 'ART live-in serabutan dan Baby Sitter balita.',
    localTip: 'Wawancara kandidat dapat diselesaikan secara online sebelum pekerja diantar langsung ke lokasi perumahan Anda.',
  },
  'tangerang': {
    name: 'Tangerang',
    zone: 'Kota Tangerang',
    dispatchEstimate: '40–65 menit via Tol JORR / Jakarta–Tangerang',
    subAreas: 'Karawaci, Lippo Village, Modernland, Banjar Wijaya, Ciledug, dan Cipondoh',
    housingProfile:
      'Hunian perumahan maupun apartemen di Karawaci dan Kota Tangerang memiliki permintaan tinggi terhadap ART yang rapi serta Baby Sitter dan Perawat Lansia yang siap tinggal dalam.',
    topDemand: 'Baby Sitter, ART rumah tangga & masak, serta Perawat Lansia.',
    localTip: 'Klien di Kota Tangerang berhak atas garansi penggantian hingga 3 kali dalam 3 bulan sesuai kontrak permanen Jabodetabek.',
  },
  'tangerang-selatan': {
    name: 'Tangerang Selatan',
    zone: 'Tangerang Selatan',
    dispatchEstimate: '20–40 menit dari kantor Lebak Bulus',
    subAreas: 'Ciputat, Pamulang, Pondok Aren, Serpong Utara, dan Setu',
    housingProfile:
      'Sebagai wilayah penyangga terdekat dari kantor pusat di Lebak Bulus, keluarga di Tangerang Selatan dapat mengakses layanan penyaluran cepat mulai dari ART harian hingga suster spesialis.',
    topDemand: 'ART menginap/pulang-pergi, Baby Sitter balita, dan Perawat Lansia.',
    localTip: 'Proses konsultasi hingga pekerja tiba di rumah dapat berlangsung dalam 1 hari kerja untuk kandidat berstatus Tersedia.',
  },
  'jakarta-selatan': {
    name: 'Jakarta Selatan',
    zone: 'DKI Jakarta',
    dispatchEstimate: '10–35 menit dari kantor Lebak Bulus',
    subAreas: 'Cilandak, Kebayoran Baru, Kebayoran Lama, Pasar Minggu, Jagakarsa, Mampang, Pancoran, Tebet, Setiabudi, dan Pesanggrahan',
    housingProfile:
      'Pusat operasional PT Jasa Mandiri Agency berada di Jakarta Selatan, memudahkan pengantaran langsung, wawancara tatap muka, serta pendampingan kontrak untuk seluruh kecamatan.',
    topDemand: 'Baby Sitter newborn & balita, ART profesional, serta Perawat Lansia home care.',
    localTip: 'Anda dapat melihat stok kandidat ready online lalu menjadwalkan wawancara langsung di kantor Lebak Bulus atau via video call.',
  },
  'jakarta-barat': {
    name: 'Jakarta Barat',
    zone: 'DKI Jakarta',
    dispatchEstimate: '35–55 menit via Tol JORR W2 / Tol Dalam Kota',
    subAreas: 'Kembangan, Puri Indah, Kebon Jeruk, Palmerah, Taman Sari, Tambora, Grogol Petamburan, Cengkareng, dan Kalideres',
    housingProfile:
      'Dari perumahan klaster di Kebon Jeruk dan Puri hingga kawasan niaga Grogol, banyak keluarga membutuhkan pekerja yang cekatan, dapat dipercaya, dan siap bekerja jangka panjang.',
    topDemand: 'Baby Sitter berpengalaman, ART serabutan/masak, dan Perawat Lansia.',
    localTip: 'Tim kami memastikan verifikasi KTP, KK, dan persetujuan keluarga pekerja lengkap sebelum keberangkatan ke Jakarta Barat.',
  },
  'jakarta-utara': {
    name: 'Jakarta Utara',
    zone: 'DKI Jakarta',
    dispatchEstimate: '45–75 menit via Tol Dalam Kota / JORR',
    subAreas: 'Kelapa Gading, Pantai Indah Kapuk (PIK), Pluit, Muara Karang, Sunter, Tanjung Priok, dan Cilincing',
    housingProfile:
      'Hunian modern di Pluit, Sunter, PIK, dan Kelapa Gading kerap membutuhkan Baby Sitter dan ART yang mampu beradaptasi dengan standar kerapian rumah modern serta jadwal keluarga aktif.',
    topDemand: 'Baby Sitter newborn, ART senior, dan Perawat Lansia.',
    localTip: 'Tersedia filter keahlian khusus di katalog pekerja untuk mencocokkan bahasa, pengalaman, dan preferensi keluarga.',
  },
  'jakarta-timur': {
    name: 'Jakarta Timur',
    zone: 'DKI Jakarta',
    dispatchEstimate: '35–55 menit via Tol JORR Timur',
    subAreas: 'Cipayung, Ciracas, Pasar Rebo, Kramat Jati, Duren Sawit, Jatinegara, Pulogadung, Cakung, dan Matraman',
    housingProfile:
      'Keluarga besar dan hunian asri di Duren Sawit, Pasar Rebo, hingga Cipayung banyak memerlukan ART serabutan maupun Perawat Lansia yang hangat mendampingi orang tua di rumah.',
    topDemand: 'ART rumah tangga & momong anak, Perawat Lansia non-medis, dan Baby Sitter.',
    localTip: 'Akses Tol JORR langsung menghubungkan kantor Lebak Bulus ke hampir seluruh koridor Jakarta Timur.',
  },
  'jakarta-pusat': {
    name: 'Jakarta Pusat',
    zone: 'DKI Jakarta',
    dispatchEstimate: '40–60 menit dari kantor Lebak Bulus',
    subAreas: 'Menteng, Tanah Abang, Gambir, Kemayoran, Senen, Cempaka Putih, Johar Baru, dan Sawah Besar',
    housingProfile:
      'Kombinasi rumah keluarga di Menteng/Cempaka Putih dan apartemen di Tanah Abang/Kemayoran membutuhkan pekerja yang terbiasa menjaga ketertiban rumah tangga maupun merawat lansia.',
    topDemand: 'Perawat Lansia berpengalaman, ART terlatih, dan Baby Sitter.',
    localTip: 'Seluruh pekerja dibekali kontrak tertulis yang mengatur hak, kewajiban, dan masa garansi penggantian secara transparan.',
  },
  'depok': {
    name: 'Depok',
    zone: 'Jawa Barat (Jabodetabek)',
    dispatchEstimate: '20–40 menit via Tol Desari / Cinere',
    subAreas: 'Cinere, Sawangan, Beji, Pancoran Mas, Sukmajaya, Cilodong, Cimanggis, dan Tapos',
    housingProfile:
      'Banyak keluarga muda dan dosen/profesional di Depok mencari asisten rumah tangga serta pengasuh balita dengan biaya administrasi jelas dan garansi resmi tanpa calo.',
    topDemand: 'ART momong anak, Baby Sitter balita, dan Perawat Lansia.',
    localTip: 'Dengan akses Tol Depok–Antasari (Desari), pekerja siap salur bisa diantar cepat langsung dari Lebak Bulus.',
  },
  'bogor': {
    name: 'Bogor',
    zone: 'Jawa Barat (Jabodetabek)',
    dispatchEstimate: '50–85 menit via Tol Jagorawi / Desari–Bojonggede',
    subAreas: 'Kota Bogor, Sentul City, Bogor Selatan, Bogor Timur, Cibinong, dan Gunung Putri',
    housingProfile:
      'Hunian luas di Sentul City dan Kota Bogor membutuhkan pekerja live-in yang betah tinggal dalam suasana rumah sejuk serta terampil menjaga kebersihan dan merawat anak maupun lansia.',
    topDemand: 'ART live-in rumah luas, Perawat Lansia, dan Baby Sitter.',
    localTip: 'Untuk wilayah Sentul dan Kota Bogor, tersedia layanan pengantaran langsung dengan kontrak garansi Jabodetabek.',
  },
  'bekasi': {
    name: 'Bekasi',
    zone: 'Jawa Barat (Jabodetabek)',
    dispatchEstimate: '45–75 menit via Tol JORR / Tol Becakayu / Jakarta–Cikampek',
    subAreas: 'Summarecon Bekasi, Harapan Indah, Grand Galaxy, Kemang Pratama, Jatiasih, dan Cikarang',
    housingProfile:
      'Pasangan bekerja di Bekasi dan Cikarang membutuhkan asisten rumah tangga maupun suster anak yang dapat dipercaya penuh menjaga buah hati selama orang tua berkomuter ke Jakarta.',
    topDemand: 'Baby Sitter balita, ART serabutan, dan Perawat Lansia.',
    localTip: 'Kandidat dapat diwawancarai secara video call terlebih dahulu sebelum armada resmi kami mengantarkan ke rumah Anda.',
  },
  'cibubur': {
    name: 'Cibubur',
    zone: 'Perbatasan Jakarta Timur – Bogor – Bekasi',
    dispatchEstimate: '35–55 menit via Tol JORR / Tol Cimanggis–Cibitung',
    subAreas: 'Kota Wisata, CitraGran, Legenda Wisata, Raffles Hills, dan koridor Transyogi',
    housingProfile:
      'Klaster keluarga besar di Kota Wisata, CitraGran, dan sekitarnya memiliki permintaan tinggi akan Baby Sitter, ART rumah besar, serta tenaga infal saat musim mudik atau liburan.',
    topDemand: 'Baby Sitter, ART senior kebersihan & masak, serta Perawat Lansia.',
    localTip: 'Kantor kami menangani pengiriman rutin ke klaster-klaster sepanjang Jalan Alternatif Cibubur dengan prosedur serah terima resmi.',
  },
  'bintaro': {
    name: 'Bintaro',
    zone: 'Jakarta Selatan & Tangerang Selatan',
    dispatchEstimate: '15–30 menit via Tol JORR / Pondok Aren',
    subAreas: 'Bintaro Jaya Sektor 1–9, Graha Raya, Emerald, Discovery, dan Kebayoran Residences',
    housingProfile:
      'Komunitas keluarga modern di Bintaro Jaya sangat mengutamakan keamanan identitas (KTP/KK terverifikasi), etika pengasuhan anak, dan kepastian garansi tertulis dari lembaga berizin.',
    topDemand: 'Baby Sitter newborn & batita, ART momong anak, serta Perawat Lansia.',
    localTip: 'Jarak yang sangat dekat dari Lebak Bulus menjadikan Bintaro salah satu area tercepat untuk pengiriman pekerja di hari yang sama.',
  },
};

export const TARGET_AREA_KEYS = Object.keys(AREA_PROFILES);
