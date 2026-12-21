const PORTFOLIO_ITEMS = [
  {
    id: 'webgis-jalan-jogja',
    type: 'webgis',
    status: 'Live',
    title: 'WebGIS Jaringan Jalan Kota Yogyakarta',
    location: 'Kota Yogyakarta',
    year: '2026',
    url: 'https://kevinduta.github.io/webgis-jalan-jogja/',
    repoUrl: 'https://github.com/Kevinduta/webgis-jalan-jogja',
    thumb: 'assets/img/thumbs/webgis-jalan-jogja.jpg',
    tags: ['QGIS', 'GeoJSON', 'Leaflet', 'Aset & Infrastruktur'],
    description:
      'Menyajikan ruas jalan Kota Yogyakarta beserta atribut teknis hasil pemutakhiran (±32,5 km²) untuk penelusuran kondisi jalan dan perencanaan wilayah.'
  },
  {
    id: 'webgis-macan-putih',
    type: 'webgis',
    status: 'Live',
    title: 'WebGIS Situs Sejarah Desa Macan Putih',
    location: 'Kab. Banyuwangi',
    year: '2024',
    url: 'https://kevinduta.github.io/webgis-macan-putih/',
    repoUrl: 'https://github.com/Kevinduta/Webgis_macanputih',
    thumb: 'assets/img/thumbs/webgis-macan-putih.jpg',
    tags: ['QGIS', 'GeoJSON', 'Leaflet', 'StoryMap', 'KKN-PPM'],
    description:
      'Memetakan sebaran situs sejarah, peta tata ruang, dan dokumentasi lapangan untuk mendukung pelestarian budaya, edukasi, dan wisata desa.'
  },
  {
    id: 'portofolio-sketchup',
    type: 'galeri',
    status: 'PDF & Dokumentasi',
    title: 'Pemodelan 3D SketchUp',
    location: 'Kota Yogyakarta',
    year: '2019–2026',
    docs: [
      { label: 'Booklet Kota Tua', url: 'assets/docs/pdf/booklet-kota-tua.pdf' },
      { label: 'Kota Tua, Lebih Muda', url: 'assets/docs/pdf/kota-tua-lebih-muda.pdf' }
    ],
    gallery: [
      { src: 'assets/img/field-docs/sketchup-01.jpg', caption: 'Model 3D Gedung FKG UGM' },
      { src: 'assets/img/field-docs/sketchup-02.jpg', caption: 'Model 3D Rumah 1' },
      { src: 'assets/img/field-docs/sketchup-03.jpg', caption: 'Model 3D Rumah 2' },
      { src: 'assets/img/field-docs/sketchup-04.jpg', caption: 'Model 3D Rumah 3' },
      { src: 'assets/img/field-docs/sketchup-05.jpg', caption: 'Model 3D Event Kelurahan' }
    ],
    thumb: 'assets/img/thumbs/sketchup.jpg',
    tags: ['SketchUp', '3D Modeling'],
    description:
      'Membangun model 3D bangunan dan objek spasial menggunakan SketchUp untuk memperjelas bentuk fisik dan tata letak ruang.'
  },
  {
    id: 'webgis-muja-muju',
    type: 'webgis',
    status: 'Dalam Pengembangan',
    title: 'WebGIS Kelurahan Muja Muju',
    location: 'Kota Yogyakarta',
    year: '2026',
    url: 'https://kevinduta.github.io/webgis-muja-muju/',
    repoUrl: 'https://github.com/Kevinduta/webgis-muja-muju',
    thumb: 'assets/img/thumbs/webgis-muja-muju.jpg',
    tags: ['QGIS', 'GeoJSON', 'Leaflet', 'Aset & Infrastruktur'],
    description:
      'Membangun peta inventarisasi lebih dari 500 aset dan infrastruktur kelurahan sebagai acuan prioritas pembangunan wilayah.'
  },
  {
    id: 'skripsi-vrp',
    type: 'laporan',
    status: 'PDF & Dokumentasi',
    title: 'Skripsi — Optimasi Rute & Layanan Depo Sampah',
    location: 'Kota Yogyakarta',
    year: '2025',
    pdfUrl: 'assets/docs/pdf/skripsi-vrp-sampah-yogyakarta.pdf',
    gallery: [
      { src: 'assets/img/field-docs/skripsi-01.jpg', caption: 'Sidang Skripsi' },
      { src: 'assets/img/field-docs/skripsi-02.jpg', caption: 'Sidang Skripsi' },
      { src: 'assets/img/field-docs/skripsi-03.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-04.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-05.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-06.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-07.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-08.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-09.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-10.jpg', caption: 'Presentasi hasil skripsi kepada Wali Kota dan Kepala Bappeda' },
      { src: 'assets/img/field-docs/skripsi-11.jpg', caption: 'Survei lokasi Unit Pengolahan Sampah' },
      { src: 'assets/img/field-docs/skripsi-12.jpg', caption: 'Survei rute armada truk sampah' },
      { src: 'assets/img/field-docs/skripsi-13.jpg', caption: 'Survei rute armada truk sampah' },
      { src: 'assets/img/field-docs/skripsi-14.jpg', caption: 'Survei lokasi Depo/TPS' },
      { src: 'assets/img/field-docs/skripsi-15.jpg', caption: 'Survei lokasi Depo/TPS' }
    ],
    thumb: 'assets/img/thumbs/skripsi.png',
    tags: ['VRP', 'Analisis Jaringan', 'Skripsi'],
    description:
      'Pemetaan Wilayah Layanan Depo Sampah dan Optimasi Rute Pengangkutan Sampah berbasis Vehicle Routing Problem (VRP) di Kota Yogyakarta, dipresentasikan kepada Wali Kota dan Bappeda.'
  },
  {
    id: 'kerja-praktik-atrbpn',
    type: 'laporan',
    status: 'PDF & Dokumentasi',
    title: 'Kerja Praktik — Kantor Pertanahan Kulon Progo',
    location: 'Kab. Kulon Progo',
    year: '2024–2025',
    pdfUrl: 'assets/docs/pdf/laporan-kp-atrbpn-kulon-progo.pdf',
    gallery: [
      { src: 'assets/img/field-docs/kp-01.png', caption: 'Poster output kerja praktik' },
      { src: 'assets/img/field-docs/kp-02.png', caption: 'Hasil bidang tanah bebas overlap di Kalurahan Banaran' },
      { src: 'assets/img/field-docs/kp-03.png', caption: 'Hasil bidang tanah bebas overlap di Kalurahan Glagah' }
    ],
    thumb: 'assets/img/thumbs/kerja-praktik.png',
    tags: ['GNSS CORS', 'PTSL', 'AutoCAD', 'GeoKKP'],
    description:
      'Penerapan Pengelolaan Data Pertanahan Digital dalam Mendukung Program PTSL di Kabupaten Kulon Progo.'
  },
  {
    id: 'kemah-kerja-pemetaan-situasi',
    type: 'laporan',
    status: 'PDF & Dokumentasi',
    title: 'Kemah Kerja — Pemetaan Situasi Detail (1:500)',
    location: 'Kab. Kulon Progo',
    year: '2022',
    pdfUrl: 'assets/docs/pdf/laporan-kk.pdf',
    gallery: [
      { src: 'assets/img/field-docs/kk-01.jpg', caption: 'Peta Situasi Skala 1:500' },
      { src: 'assets/img/field-docs/kk-02.jpg', caption: 'Kelompok Kemah Kerja' },
      { src: 'assets/img/field-docs/kk-03.jpg', caption: 'Kelompok Kemah Kerja' },
      { src: 'assets/img/field-docs/kk-04.jpg', caption: 'Lokasi Kemah Kerja' },
      { src: 'assets/img/field-docs/kk-05.jpg', caption: 'Penggunaan alat Total Station TOPCON GM-55' },
      { src: 'assets/img/field-docs/kk-06.jpg', caption: 'Data poligon area kemah kerja' },
      { src: 'assets/img/field-docs/kk-07.jpg', caption: 'Data poligon area kemah kerja' },
      { src: 'assets/img/field-docs/kk-08.jpg', caption: 'Data poligon area kemah kerja' },
      { src: 'assets/img/field-docs/kk-09.jpg', caption: 'Data poligon area kemah kerja' }
    ],
    thumb: 'assets/img/field-docs/kk-01.jpg',
    tags: ['Total Station', 'Peta Situasi 1:500', 'Civil 3D', 'QGIS'],
    description:
      'Survei terestris menggunakan Total Station TOPCON GM-55 untuk pemetaan situasi detail skala 1:500 seluas ±3–4 ha di Kalibawang, Kulon Progo, dengan pengolahan kontur di AutoCAD Civil 3D dan uji akurasi CE90 = 0,119 m di QGIS.',
    detailBullets: [
      'Melaksanakan survei terestris menggunakan Total Station TOPCON GM-55 pada area persawahan terasering dan permukiman seluas ±3–4 hektare di Kapanewon Kalibawang, Kabupaten Kulon Progo (Januari 2022).',
      'Melakukan kalibrasi instrumen (kesalahan kolimasi -0,2", indeks vertikal 0,3") serta pengukuran Kerangka Kontrol Horizontal (KKH) poligon tertutup 7 titik sepanjang 631,63 m metode Bowditch dengan ketelitian penutup linear 1:34.493 (melampaui TOR 1:10.000).',
      'Mengukur Kerangka Kontrol Vertikal (KKV) metode trigonometris pergi-pulang dengan kesalahan penutup beda tinggi rata-rata 0,011 mm (toleransi 9,54 mm).',
      'Mengakuisisi ratusan titik detail planimetris dan spot height metode polar pada medan curam dengan beda elevasi hingga 15 meter.',
      'Mengolah model permukaan TIN dan kontur interval 0,25 m di AutoCAD Civil 3D, serta digitasi atribut (.shp), layouting kartografis (UTM Zona 49S), dan uji akurasi peta (CE90 = 0,119 m, standar SNI Kelas 2) di QGIS.'
    ]
  },
  {
    id: 'webgis-indonesia-radar-coverage',
    type: 'webgis',
    status: 'Dalam Pengembangan',
    title: 'WebGIS Indonesia Radar Coverage',
    location: 'Indonesia',
    year: '2026',
    url: '',
    repoUrl: '',
    thumb: '',
    tags: ['WebGIS', 'Radar Coverage'],
    description:
      'Visualisasi spasial cakupan radar di Indonesia yang sedang dalam tahap pengembangan.'
  },
  {
    id: 'dokumentasi-lapangan',
    type: 'galeri',
    status: 'Galeri Foto',
    title: 'Dokumentasi Lapangan',
    location: 'Kota Yogyakarta',
    year: '2020–2026',
    gallery: [
      { src: 'assets/img/field-docs/survei-jalan-01.jpg', caption: 'Survei 1' },
      { src: 'assets/img/field-docs/survei-lapangan.jpg', caption: 'Survei & pendataan wilayah' }
    ],
    thumb: 'assets/img/field-docs/survei-lapangan.jpg',
    tags: ['Survei Lapangan', 'Dokumentasi'],
    description:
      'Dokumentasi kegiatan survei lapangan.'
  },
  {
    id: 'peta-dan-sertifikat',
    type: 'galeri',
    status: 'Dokumen PDF',
    title: 'Dokumen Peta & Sertifikat',
    location: 'Kota Yogyakarta',
    year: '2020–2026',
    docs: [
      { label: 'Peta Tematik / Layout PDF', url: 'assets/docs/maps-pdf/peta-tematik-contoh.pdf' },
      { label: 'Sertifikat Pengalaman & Pelatihan', url: 'assets/docs/certificates/sertifikat-contoh.pdf' }
    ],
    thumb: '',
    tags: ['Peta', 'Sertifikat', 'Dokumen'],
    description:
      'Menyediakan layout peta serta sertifikat pengalaman kerja dan pelatihan.'
  }
];

const EXPERIENCES = [
  {
    id: 'exp-ugm',
    role: 'Asisten Penelitian',
    org: 'Departemen Teknik Geodesi, UGM — Supervisor: Ir. Heri Sutanta, S.T., M.Sc., Ph.D.',
    period: 'April 2026 – Sekarang',
    context: 'Basis data jaringan jalan dan sistem pengangkutan sampah per RW di Kota Yogyakarta.',
    bullets: [
      'Merencanakan dan melaksanakan pemutakhiran seluruh jaringan jalan Kota Yogyakarta (±32,5 km²) secara mandiri, mulai dari survei lapangan (jejak GPS, koordinat, foto bergeotag) hingga pengolahan atribut jalan (nama, jenis jalan, aksesibilitas kendaraan).',
      'Mendigitasi jaringan serta menyusun geometri dan atribut di QGIS sebagai dasar analisis area layanan (service area) fasilitas kesehatan dan pemadam kebakaran serta pengembangan WebGIS interaktif.',
      'Melakukan survei depo sampah dan rute penggerobak sampah per RW, kemudian mengolah dan memverifikasi data menjadi basis data spasial untuk analisis jaringan dan kajian rute.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-ugm-01.jpg', caption: 'Survei & dokumentasi jalan Kota Yogyakarta' },
      { src: 'assets/img/field-docs/exp-ugm-02.jpg', caption: 'Survei & dokumentasi jalan Kota Yogyakarta' },
      { src: 'assets/img/field-docs/exp-ugm-03.jpg', caption: 'Survei & dokumentasi jalan Kota Yogyakarta' },
      { src: 'assets/img/field-docs/exp-ugm-04.jpg', caption: 'Survei & dokumentasi jalan Kota Yogyakarta' },
      { src: 'assets/img/field-docs/exp-ugm-05.jpg', caption: 'Pendataan depo & rute pengangkutan sampah' },
      { src: 'assets/img/field-docs/exp-ugm-06.jpg', caption: 'Pendataan depo & rute pengangkutan sampah' }
    ],
    documents: [
      { label: 'Dokumen Penelitian', url: 'assets/docs/certificates/sertifikat-asisten-penelitian-ugm.pdf' }
    ]
  },
  {
    id: 'exp-lpmk',
    role: 'Sekretaris',
    org: 'LPMK Kelurahan Muja Muju, Kota Yogyakarta',
    period: 'Januari 2023 – Sekarang',
    context: 'Koordinasi perencanaan pembangunan RW/RT dan WebGIS aset kelurahan.',
    bullets: [
      'Mengintegrasikan usulan pembangunan dari 12 RW dan 55 RT dalam Musrenbang, menyelaraskan lebih dari 100 program dengan rencana pembangunan daerah, serta berkoordinasi dengan OPD, DPRD, dan sektor swasta.',
      'Mengembangkan WebGIS kelurahan untuk menginventarisasi lebih dari 500 aset dan infrastruktur, lalu mempresentasikannya kepada DPRD dan Bappeda sebagai dasar perencanaan pembangunan berbasis spasial.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-lpmk-01.jpg', caption: 'Presentasi WebGIS Kelurahan dalam agenda Musrenbang' },
      { src: 'assets/img/field-docs/exp-lpmk-02.jpg', caption: 'Presentasi WebGIS Kelurahan dalam agenda Musrenbang' },
      { src: 'assets/img/field-docs/exp-lpmk-03.jpg', caption: 'Presentasi WebGIS Kelurahan dalam agenda Musrenbang' },
      { src: 'assets/img/field-docs/exp-lpmk-04.jpg', caption: 'Presentasi WebGIS Kelurahan dalam agenda Musrenbang' },
      { src: 'assets/img/field-docs/exp-lpmk-05.jpg', caption: 'Bersama Wali Kota Yogyakarta dalam kegiatan pembangunan Kelurahan' }
    ],
    documents: [
      { label: 'SK LPMK Muja Muju', url: 'assets/docs/certificates/sk-lpmk-muja-muju.pdf' }
    ]
  },
  {
    id: 'exp-atrbpn',
    role: 'Kerja Praktik',
    org: 'Kantor Pertanahan Kabupaten Kulon Progo, Kementerian ATR/BPN',
    period: 'Desember 2024 – Februari 2025',
    context: 'Pengukuran bidang tanah GNSS CORS, validasi PTSL, dan administrasi kadaster.',
    bullets: [
      'Melakukan survei GNSS berbasis CORS (ketelitian tingkat sentimeter) untuk pengukuran ulang dan pemecahan bidang tanah.',
      'Mendigitasi dan memvalidasi lebih dari 500 bidang tanah, termasuk penyelesaian tumpang tindih batas dengan peta dasar foto udara, untuk mendukung PTSL dan percepatan Kabupaten Lengkap.',
      'Melakukan alih media dan validasi Buku Tanah serta Surat Ukur menjadi dokumen elektronik melalui SITATA dan portal ATR/BPN, serta mengontrol kualitas topologi dan memutakhirkan data persil dengan AutoCAD Map 3D dan plugin GeoKKP.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-kp-01.jpg', caption: 'Pengukuran HGB Pertamina Menggunakan GNSS CORS' },
      { src: 'assets/img/field-docs/exp-kp-02.jpg', caption: 'Formulir Gambar Ukur' },
      { src: 'assets/img/field-docs/exp-kp-03.jpg', caption: 'Sketsa Hasil Pengukuran HGB Pertamina' },
      { src: 'assets/img/field-docs/exp-kp-04.jpg', caption: 'Pemecahan Bidang Tanah Menggunakan GNSS CORS' },
      { src: 'assets/img/field-docs/exp-kp-05.jpg', caption: 'Pengukuran GNSS CORS di lapangan' },
      { src: 'assets/img/field-docs/exp-kp-06.jpg', caption: 'Pengukuran GNSS CORS di lapangan' },
      { src: 'assets/img/field-docs/exp-kp-07.jpg', caption: 'Penelusuran Batas Bidang Tanah' },
      { src: 'assets/img/field-docs/exp-kp-08.jpg', caption: 'Pengisian Gambar Ukur dan Berita Acara' },
      { src: 'assets/img/field-docs/exp-kp-09.jpg', caption: 'Foto bersama pegawai Kantah Kulon Progo' }
    ],
    documents: [
      { label: 'Sertifikat Kerja Praktik ATR/BPN', url: 'assets/docs/certificates/sertifikat-kp-atrbpn-kulon-progo.pdf' },
      { label: 'Laporan Kerja Praktik', url: 'assets/docs/pdf/laporan-kp-atrbpn-kulon-progo.pdf' }
    ]
  },
  {
    id: 'exp-kkn',
    role: 'Peserta',
    org: 'KKN PPM UGM, Desa Macan Putih, Kabupaten Banyuwangi',
    period: 'Juni – Agustus 2024',
    context: 'Pemetaan kawasan bersejarah dan analisis spasial aksesibilitas sekolah desa.',
    bullets: [
      'Memimpin pemetaan kawasan bersejarah melalui survei lapangan dan dokumentasi dalam peta dan basis data spasial untuk mendukung pelestarian, wisata, dan edukasi, serta menyajikan hasil pemetaan dan analisis melalui WebGIS.',
      'Menganalisis aksesibilitas fasilitas pendidikan untuk mendukung penanganan angka putus sekolah.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-kkn-01.jpg', caption: 'Survei & pemetaan situs sejarah Desa Macan Putih' },
      { src: 'assets/img/field-docs/exp-kkn-02.jpg', caption: 'Survei & pemetaan situs sejarah Desa Macan Putih' },
      { src: 'assets/img/field-docs/exp-kkn-03.jpg', caption: 'Bersama tokoh masyarakat pengelola sejarah Bapak Irwan Hidayatnanta' },
      { src: 'assets/img/field-docs/exp-kkn-04.jpg', caption: 'Penyerahan Hasil Program Kerja ke Pemerintah Desa Macan Putih' }
    ],
    documents: [
      { label: 'Laporan Akhir KKN-PPM UGM', url: 'assets/docs/pdf/laporan-akhir-kkn.pdf' }
    ]
  },
  {
    id: 'exp-bps',
    role: 'Petugas Lapangan dan Pengolahan Data',
    org: 'BPS Kota Yogyakarta (kontrak periodik)',
    period: 'Maret 2022 – Februari 2023',
    context: 'Pemutakhiran batas Wilkerstat serta verifikasi data Regsosek dan Sensus Penduduk.',
    bullets: [
      'Memutakhirkan dan memvalidasi data spasial Wilayah Kerja Statistik (Wilkerstat) melalui pemeriksaan lapangan berbasis SIG.',
      'Mengolah dan memverifikasi lebih dari 2.000 data sosial ekonomi rumah tangga (Regsosek) dan mengumpulkan data demografi melalui wawancara terstruktur pada Sensus Penduduk.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-bps-01.jpg', caption: 'Contoh Peta Wilkerstat' },
      { src: 'assets/img/field-docs/exp-bps-02.jpg', caption: 'Pendataan lapangan' },
      { src: 'assets/img/field-docs/exp-bps-03.jpg', caption: 'Pendataan lapangan' },
      { src: 'assets/img/field-docs/exp-bps-04.jpg', caption: 'Pengolahan data Regsosek' }
    ],
    documents: [
      { label: 'Surat Tugas', url: 'assets/docs/certificates/sertifikat-bps-kota-yogyakarta.pdf' }
    ]
  },
  {
    id: 'exp-umbulharjo',
    role: 'Surveyor',
    org: 'Pemerintah Kota Yogyakarta, Kemantren Umbulharjo',
    period: 'Agustus – September 2021',
    context: 'Inventarisasi titik infrastruktur beserta koordinat, basis data, dan visualisasinya.',
    bullets: [
      'Menginventarisasi lebih dari 200 titik infrastruktur (jalan, drainase, penerangan jalan umum, fasilitas umum) beserta koordinatnya, lalu mengolah basis data dan visualisasinya.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-umbulharjo-01.jpg', caption: 'Inventarisasi titik infrastruktur Kemantren Umbulharjo' }
    ],
    documents: [
      { label: 'Surat Keterangan Pengalaman Surveyor Umbulharjo', url: 'assets/docs/certificates/surat-keterangan-umbulharjo.pdf' }
    ]
  },
  {
    id: 'exp-konsultan',
    role: 'Operator SIG',
    org: 'Konsultan, Kota Yogyakarta (paruh waktu)',
    period: 'Agustus 2020 – Mei 2021',
    context: 'Proyek: Inventarisasi Tanah Milik Pemerintah Daerah Kota Magelang (BPKAD Kota Magelang); Penyusunan Sistem Informasi Pertanahan Kabupaten Wonogiri (Dinas Perumahan Rakyat, Kawasan Permukiman dan Pertanahan Kabupaten Wonogiri).',
    bullets: [
      'Mengolah poligon bidang aset hasil survei lapangan menjadi data spasial untuk pemetaan aset tanah dan infrastruktur daerah.',
      'Menyusun basis data atribut di ArcGIS melalui verifikasi dan input data tabel dari instansi klien.',
      'Menyusun peta aset per wilayah administrasi, peta rekapitulasi, layout per bidang di AutoCAD, dan laporan teknis inventarisasi.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-kon-01.jpg', caption: 'Peta Wilayah Tanah Aset Giriwoyo, Wonogiri' },
      { src: 'assets/img/field-docs/exp-kon-02.jpg', caption: 'Peta Inventarisasi Tanah Kec. Magelang Tengah' },
      { src: 'assets/img/field-docs/exp-kon-03.jpg', caption: 'Peta Inventarisasi Tanah Kel. Rejowinangun Utara' },
      { src: 'assets/img/field-docs/exp-kon-04.jpg', caption: 'Peta Bidang Tanah HP 40' }
    ],
    documents: [
      { label: 'Draft Tabel Inventaris Aset', url: 'assets/docs/pdf/tabel-inventaris-magelang.pdf' }
    ]
  }
];

const SKILLS = [
  { label: 'Sistem Informasi Geografis (SIG)', items: 'ArcGIS, QGIS, AutoCAD Map 3D, Global Mapper' },
  { label: 'Survei dan Pemetaan', items: 'Total Station, Survei GNSS, Surpac, Agisoft Metashape, Google Earth Engine' },
  { label: 'Pemrograman dan Basis Data', items: 'Python, SQL, HTML, CSS, JavaScript, Bootstrap' },
  { label: 'Pengolahan Data dan Visualisasi', items: 'Microsoft Excel, Word, PowerPoint' }
];

const INITIAL_EXP_COUNT = 4;
let activeFilter = 'all';
let showAllExperiences = false;
let activeGalleryList = [];
let activeGalleryIndex = 0;

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const query = (document.getElementById('portfolio-search')?.value || '').trim().toLowerCase();
  const items = PORTFOLIO_ITEMS.filter(item =>
    (activeFilter === 'all' || item.type === activeFilter) &&
    [item.title, item.location, item.description, ...item.tags].join(' ').toLowerCase().includes(query));

  grid.innerHTML = items.map(item => {
    const hasAction = Boolean(item.url || item.pdfUrl || (item.docs && item.docs.length) || (item.gallery && item.gallery.length));
    const cardClickAttr = hasAction
      ? `onclick="openPreviewModal('${item.id}')" role="button" tabindex="0" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();openPreviewModal('${item.id}');}"`
      : '';

    return `
      <article ${cardClickAttr} class="bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-300 ${hasAction ? 'cursor-pointer' : ''}">
        <div>
          <div class="h-32 bg-neutral-100 relative overflow-hidden border-b border-neutral-200">
            ${item.thumb ? `
              <img src="${item.thumb}" alt="${item.title}"
                   onerror="this.style.display='none';"
                   class="w-full h-full object-cover" />
            ` : ''}
            <div class="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/20 to-transparent p-3.5 flex items-end justify-between text-white text-xs">
              <span>${item.location}</span>
              <span class="text-neutral-200">${item.year}</span>
            </div>
          </div>

          <div class="p-4 space-y-2">
            <div class="text-xs font-medium text-neutral-500">${item.status}</div>
            <h3 class="font-semibold text-neutral-900 text-sm leading-snug">${item.title}</h3>
            <p class="text-sm text-neutral-600 leading-relaxed">${item.description}</p>
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${item.tags.map(t => `<span class="px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 text-xs">${t}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="px-4 py-3 bg-[#fafafa] border-t border-neutral-200/80 flex items-center justify-between gap-2">
          ${item.repoUrl
            ? `<a href="${item.repoUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="text-xs sm:text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Repositori</a>`
            : `<span class="text-xs text-neutral-500">${item.location}</span>`
          }
          ${hasAction
            ? `<span class="px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-xs sm:text-sm font-medium shrink-0">
                 ${item.type === 'webgis' ? 'Buka Peta' : 'Pratinjau'}
               </span>`
            : `<span class="px-3 py-1.5 rounded-lg bg-neutral-200 text-neutral-600 text-xs font-medium shrink-0">Segera Hadir</span>`
          }
        </div>
      </article>
    `;
  }).join('') || '<p class="text-sm text-neutral-600">Tidak ada proyek yang cocok. Coba kata kunci lain atau pilih Semua.</p>';
}

function filterPortfolio(filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.className = isActive
      ? 'filter-btn active px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-neutral-900 text-white'
      : 'filter-btn px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white border border-neutral-300 text-neutral-700 hover:text-neutral-900';
  });
  renderPortfolio();
}

let careerMap = null;
let careerBounds = [];

async function initCareerMap() {
  const mapEl = document.getElementById('career-map');
  const statusEl = document.getElementById('career-map-status');
  if (!mapEl) return;
  if (typeof L === 'undefined') {
    statusEl.textContent = 'Peta gagal dimuat. Periksa koneksi internet, lalu muat ulang.';
    return;
  }

  careerMap = L.map('career-map', {
    center: [-7.7956, 110.3695],
    zoom: 8,
    scrollWheelZoom: true
  });

  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(careerMap);

  const satelit = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri'
  });

  L.control.scale({ imperial: false }).addTo(careerMap);

  L.control.layers({ 'Peta': osm, 'Satelit': satelit }).addTo(careerMap);

  try {
    const res = await fetch('assets/data/career-points.json');
    if (!res.ok) throw new Error('Belum ada data');
    const points = await res.json();

    if (!Array.isArray(points) || points.length === 0) {
      statusEl.textContent = 'Belum ada lokasi.';
      return;
    }

    const bounds = [];
    points.forEach(pt => {
      if (typeof pt.lat === 'number' && typeof pt.lng === 'number') {
        const contextLabel = pt.category ? `${pt.category} · ` : '';
        const marker = L.circleMarker([pt.lat, pt.lng], { radius: 8, color: '#fff', weight: 2, fillColor: '#1d4ed8', fillOpacity: 1 })
          .addTo(careerMap)
          .bindPopup(`
            <div style="font-family:Inter,sans-serif; min-width:185px;">
              <div style="font-size:11px; color:#525252;">${contextLabel}${pt.period || ''}</div>
              <strong style="font-size:13px; color:#171717;">${pt.title || 'Lokasi'}</strong><br/>
              <span style="font-size:12px; color:#404040;">${pt.role || ''}</span>
              ${pt.notes ? `<p style="font-size:12px; color:#525252; margin-top:4px; margin-bottom:0;">${pt.notes}</p>` : ''}
            </div>
          `);
        bounds.push([pt.lat, pt.lng]);

        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip';
        chip.textContent = pt.title || 'Lokasi';
        chip.onclick = () => {
          document.querySelectorAll('.chip').forEach(el => el.classList.toggle('on', el === chip));
          careerMap.closePopup();
          careerMap.once('moveend', () => marker.openPopup());
          careerMap.flyTo([pt.lat, pt.lng], 13, { duration: 1.2 });
        };
        document.getElementById('map-places').appendChild(chip);
      }
    });

    if (bounds.length > 0) {
      careerBounds = bounds;
      careerMap.fitBounds(bounds, { padding: [36, 36] });
      statusEl.textContent = '';
    }
  } catch (_) {
    statusEl.textContent = 'Lokasi belum dapat dimuat.';
  }
}

function resetCareerMap() {
  document.querySelectorAll('.chip.on').forEach(el => el.classList.remove('on'));
  if (!careerMap) return;
  careerMap.closePopup();
  if (careerBounds.length) careerMap.flyToBounds(careerBounds, { padding: [36, 36], duration: 0.7 });
  else careerMap.flyTo([-7.7956, 110.3695], 8, { duration: 0.7 });
}

function buildExperienceCardHTML(exp, includeActions = true) {
  return `
    <div class="cv-entry border-l-2 border-neutral-300 pl-4 space-y-2">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h3 class="font-semibold text-sm text-neutral-900">${exp.role}</h3>
        <span class="text-xs text-neutral-500">${exp.period}</span>
      </div>
      <div class="text-sm font-medium text-neutral-700">${exp.org}</div>
      ${exp.context ? `<p class="text-sm text-neutral-600">${exp.context}</p>` : ''}
      <ul class="list-disc pl-4 space-y-1 text-sm text-neutral-600 leading-relaxed">
        ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
      ${includeActions ? `
        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="openExperienceMedia('${exp.id}', 'gallery')"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-neutral-300 hover:border-neutral-400 text-xs font-medium text-neutral-800 transition-colors">
            <i class="fa-regular fa-images text-neutral-500"></i>
            <span>Galeri</span>
          </button>
          <button type="button" onclick="openExperienceMedia('${exp.id}', 'documents')"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-neutral-300 hover:border-neutral-400 text-xs font-medium text-neutral-800 transition-colors">
            <i class="fa-regular fa-file-lines text-neutral-500"></i>
            <span>Dokumen &amp; Sertifikat</span>
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

function toggleAllExperiences() {
  showAllExperiences = !showAllExperiences;
  renderExperienceAndSkills();
}

function renderExperienceAndSkills() {
  const expContainer = document.getElementById('experience-list');
  const toggleWrap = document.getElementById('experience-toggle-wrap');
  const cvExpContainer = document.getElementById('cv-modal-exp-container');
  const cvSkillsContainer = document.getElementById('cv-modal-skills-container');

  const visibleExps = showAllExperiences
    ? EXPERIENCES
    : EXPERIENCES.slice(0, INITIAL_EXP_COUNT);

  expContainer.innerHTML = visibleExps.map(exp => buildExperienceCardHTML(exp, true)).join('');

  if (toggleWrap) {
    const remaining = EXPERIENCES.length - INITIAL_EXP_COUNT;
    toggleWrap.innerHTML = remaining > 0 ? `
      <button type="button" onclick="toggleAllExperiences()"
              class="w-full py-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-xs sm:text-sm font-medium text-neutral-800 transition-colors">
        ${showAllExperiences ? 'Tampilkan lebih sedikit' : `Lihat semua pengalaman (${EXPERIENCES.length})`}
      </button>
    ` : '';
  }

  cvExpContainer.innerHTML =
    `<h2 class="font-bold uppercase tracking-wide text-xs text-neutral-900 border-b border-neutral-200 pb-1.5">Pengalaman</h2>` +
    EXPERIENCES.map(exp => buildExperienceCardHTML(exp, false)).join('');

  const skillsHTML = SKILLS.map(s => `
    <div class="p-3.5 rounded-xl bg-white border border-neutral-200 space-y-1">
      <div class="font-semibold text-neutral-900">${s.label}</div>
      <div class="text-neutral-600 leading-relaxed">${s.items}</div>
    </div>
  `).join('');

  document.getElementById('skills-list').innerHTML = skillsHTML;

  if (cvSkillsContainer) {
    cvSkillsContainer.innerHTML =
      `<h2 class="font-bold uppercase tracking-wide text-xs text-neutral-900 pb-1">Keahlian</h2>` +
      `<div class="space-y-1.5 text-sm">${SKILLS.map(s => `<div class="cv-entry"><span class="font-semibold text-neutral-900">${s.label}:</span> <span class="text-neutral-700">${s.items}</span></div>`).join('')}</div>`;
  }
}

function registerGallery(gallery) {
  activeGalleryList = Array.isArray(gallery) ? gallery : [];
  return activeGalleryList.length > 0;
}

function openLightbox(index) {
  if (!activeGalleryList.length) return;
  activeGalleryIndex = (index + activeGalleryList.length) % activeGalleryList.length;
  const current = activeGalleryList[activeGalleryIndex];

  let lightbox = document.getElementById('image-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'image-lightbox';
    lightbox.className = 'fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/85 backdrop-blur-[2px] p-3 sm:p-6';
    lightbox.onclick = (e) => {
      if (e.target === lightbox) closeLightbox();
    };
    document.body.appendChild(lightbox);
  }

  const hasMultiple = activeGalleryList.length > 1;
  lightbox.innerHTML = `
    <div class="bg-white rounded-xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-neutral-200">
      <div class="px-4 py-3 border-b border-neutral-200 flex items-center justify-between gap-3 bg-white">
        <div class="text-xs sm:text-sm font-medium text-neutral-800 truncate">
          ${current.caption || 'Pratinjau Gambar'}
          <span class="text-neutral-400 ml-1.5">(${activeGalleryIndex + 1}/${activeGalleryList.length})</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <a href="${current.src}" target="_blank" rel="noopener"
             class="px-2.5 py-1.5 rounded-lg border border-neutral-200 hover:border-neutral-300 text-xs font-medium text-neutral-700">
            Tab Baru
          </a>
          <button type="button" onclick="closeLightbox()"
                  class="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900" aria-label="Tutup pratinjau gambar">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <div class="relative flex-1 bg-neutral-950 flex items-center justify-center overflow-auto p-3 sm:p-5 min-h-[260px]">
        <img src="${current.src}" alt="${current.caption || 'Pratinjau gambar'}"
             class="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded" />
        ${hasMultiple ? `
          <button type="button" onclick="openLightbox(${activeGalleryIndex - 1})"
                  aria-label="Gambar sebelumnya"
                  class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-neutral-900 flex items-center justify-center shadow">
            <i class="fa-solid fa-chevron-left text-xs"></i>
          </button>
          <button type="button" onclick="openLightbox(${activeGalleryIndex + 1})"
                  aria-label="Gambar berikutnya"
                  class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-neutral-900 flex items-center justify-center shadow">
            <i class="fa-solid fa-chevron-right text-xs"></i>
          </button>
        ` : ''}
      </div>
    </div>
  `;

  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
}

function closeLightbox() {
  const lightbox = document.getElementById('image-lightbox');
  if (lightbox) {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightbox.innerHTML = '';
  }
}

document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('image-lightbox');
  const isOpen = lightbox && !lightbox.classList.contains('hidden');
  if (!isOpen) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(activeGalleryIndex - 1);
  if (e.key === 'ArrowRight') openLightbox(activeGalleryIndex + 1);
});

function renderGalleryBlock(gallery) {
  if (!registerGallery(gallery)) return '';
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      ${gallery.map((img, idx) => `
        <figure onclick="openLightbox(${idx})" role="button" tabindex="0"
                onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox(${idx});}"
                class="group bg-white rounded-lg border border-neutral-200 hover:border-neutral-400 overflow-hidden cursor-pointer transition-colors">
          <div class="relative overflow-hidden bg-neutral-100">
            <img src="${img.src}" alt="${img.caption || 'Dokumentasi'}"
                 onerror="this.parentElement.innerHTML='<div class=\\'p-6 text-center text-xs text-neutral-500\\'>Gambar belum tersedia</div>';"
                 class="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-[1.02]" />
          </div>
          ${img.caption ? `<figcaption class="px-3 py-2 text-xs text-neutral-600 border-t border-neutral-100 flex items-center justify-between gap-2"><span>${img.caption}</span><span class="text-neutral-400 shrink-0">Lihat utuh</span></figcaption>` : ''}
        </figure>
      `).join('')}
    </div>
  `;
}

function renderDocumentsBlock(docs) {
  if (!Array.isArray(docs) || docs.length === 0) return '';
  return `
    <div class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${docs.map(d => `
          <a href="${d.url}" target="_blank" rel="noopener" class="p-4 rounded-lg bg-white border border-neutral-200 hover:border-neutral-300 flex items-center justify-between gap-3 text-sm transition-colors">
            <div>
              <div class="font-semibold text-neutral-900">${d.label}</div>
              <div class="text-xs text-neutral-500 mt-0.5">Buka dokumen</div>
            </div>
            <i class="fa-solid fa-arrow-up-right-from-square text-neutral-500 shrink-0"></i>
          </a>
        `).join('')}
      </div>
      <iframe src="${docs[0].url}" class="w-full h-[360px] rounded-lg border border-neutral-200 bg-white" title="${docs[0].label}"></iframe>
    </div>
  `;
}

function openExperienceMedia(expId, mode) {
  const exp = EXPERIENCES.find(e => e.id === expId);
  if (!exp) return;

  const modal = document.getElementById('preview-modal');
  const extLink = document.getElementById('preview-external-link');
  const isDocs = mode === 'documents';

  document.getElementById('preview-badge').textContent = isDocs ? 'Dokumen & Sertifikat' : 'Galeri Pengalaman';
  document.getElementById('preview-title').textContent = `${exp.role} — ${exp.org}`;

  // Tombol Buka Penuh disembunyikan karena galeri/dokumen memiliki beberapa item atau pratinjau langsung
  extLink.classList.add('hidden');
  extLink.removeAttribute('href');

  const infoBox = `
    <div class="text-sm text-neutral-700 bg-white p-3.5 rounded-lg border border-neutral-200 leading-relaxed">
      <strong class="text-neutral-900">${exp.org}</strong> &bull; <span>${exp.period}</span>
    </div>
  `;

  document.getElementById('preview-body').innerHTML = isDocs
    ? `${renderDocumentsBlock(exp.documents)}${infoBox}`
    : `${renderGalleryBlock(exp.gallery)}${infoBox}`;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openPreviewModal(id) {
  const item = PORTFOLIO_ITEMS.find(p => p.id === id);
  if (!item) return;

  const modal = document.getElementById('preview-modal');
  const extLink = document.getElementById('preview-external-link');
  document.getElementById('preview-badge').textContent = item.status;
  document.getElementById('preview-title').textContent = item.title;

  // Tombol Buka Penuh hanya relevan untuk kategori WebGIS yang memiliki tautan peta penuh
  if (item.type === 'webgis' && item.url) {
    extLink.href = item.url;
    extLink.classList.remove('hidden');
  } else {
    extLink.classList.add('hidden');
    extLink.removeAttribute('href');
  }

  const body = document.getElementById('preview-body');
  const descBox = `
    <div class="text-sm text-neutral-700 bg-white p-3.5 rounded-lg border border-neutral-200 leading-relaxed space-y-2">
      <p>${item.description}</p>
      ${Array.isArray(item.detailBullets) && item.detailBullets.length > 0 ? `
        <ul class="list-disc pl-4 space-y-1 text-neutral-600 pt-1">
          ${item.detailBullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      ` : ''}
    </div>
  `;

  if (item.type === 'webgis') {
    body.innerHTML = `
      ${item.url
        ? `<iframe src="${item.url}" class="w-full h-[440px] rounded-lg border border-neutral-200 bg-white" title="${item.title}"></iframe>`
        : `<div class="p-6 rounded-lg border border-neutral-200 bg-white text-center text-sm text-neutral-600">Tautan WebGIS masih dalam tahap pengembangan.</div>`
      }
      ${descBox}
    `;
  } else if (item.type === 'laporan') {
    body.innerHTML = `
      ${item.pdfUrl ? `
        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs sm:text-sm text-neutral-600">
            <span>Dokumen PDF</span>
            <a href="${item.pdfUrl}" target="_blank" rel="noopener" class="underline hover:text-neutral-900">Buka PDF di tab baru</a>
          </div>
          <iframe src="${item.pdfUrl}" class="w-full h-[380px] rounded-lg border border-neutral-200 bg-white" title="${item.title}"></iframe>
        </div>
      ` : ''}
      ${renderGalleryBlock(item.gallery)}
      ${descBox}
    `;
  } else {
    body.innerHTML = `
      ${renderDocumentsBlock(item.docs)}
      ${renderGalleryBlock(item.gallery)}
      ${descBox}
    `;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closePreviewModal() {
  closeLightbox();
  const modal = document.getElementById('preview-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.getElementById('preview-body').innerHTML = '';
}

function openCVModal() {
  document.getElementById('cv-modal').classList.remove('hidden');
  document.getElementById('cv-modal').classList.add('flex');
}

function closeCVModal() {
  document.getElementById('cv-modal').classList.add('hidden');
  document.getElementById('cv-modal').classList.remove('flex');
}

function copyContact(text, label) {
  const copy = navigator.clipboard
    ? navigator.clipboard.writeText(text)
    : Promise.reject();
  copy.then(() => showToast(`${label} disalin`))
      .catch(() => showToast(`Gagal menyalin. Salin manual: ${text}`));
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'bg-neutral-900 text-white px-4 py-2.5 rounded-lg shadow-md text-xs sm:text-sm font-medium';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

const PROFILE_PHOTOS = [
  { src: 'assets/img/profile/profile-01.JPG', alt: 'Foto profil Kevin Duta Mulia 1' },
  { src: 'assets/img/profile/profile-02.JPG', alt: 'Foto profil Kevin Duta Mulia 2' },
  { src: 'assets/img/profile/profile-03.jpg', alt: 'Foto profil Kevin Duta Mulia 3' }
];

const PROFILE_SLIDE_INTERVAL_MS = 4000;
let activeProfileIndex = 0;
let profileSlideTimer = null;

function renderProfileSlider() {
  const imgEl = document.getElementById('profile-slider-img');
  const fallbackEl = document.getElementById('profile-slider-fallback');
  const dotsEl = document.getElementById('profile-slider-dots');
  if (!imgEl || !PROFILE_PHOTOS.length) return;

  const current = PROFILE_PHOTOS[activeProfileIndex];
  const show = () => {
    if (fallbackEl) fallbackEl.style.display = 'none';
    imgEl.style.display = 'block';
    imgEl.alt = current.alt;
    imgEl.src = current.src;
  };
  if (imgEl.getAttribute('src') !== current.src) {
    // muat dulu di belakang layar, lalu lebur dari foto lama ke foto baru
    const next = new Image();
    next.onload = () => {
      if (PROFILE_PHOTOS[activeProfileIndex] !== current) return;
      imgEl.parentElement.querySelectorAll('.fade-old').forEach(el => el.remove());
      const old = imgEl.cloneNode();
      old.removeAttribute('id');
      old.removeAttribute('onerror');
      old.classList.add('fade-old');
      imgEl.after(old);
      show();
      setTimeout(() => old.remove(), 1000);
    };
    next.onerror = show;
    next.src = current.src;
  }

  if (dotsEl) {
    dotsEl.innerHTML = PROFILE_PHOTOS.map((_, idx) => {
      const isActive = idx === activeProfileIndex;
      return `
        <button type="button" onclick="goToProfilePhoto(${idx})"
                aria-label="Pilih foto profil ${idx + 1}"
                class="h-2 rounded-full transition-all ${isActive ? 'w-5 bg-neutral-900' : 'w-2 bg-neutral-300 hover:bg-neutral-400'}">
        </button>
      `;
    }).join('');
  }
}

function handleProfileImgError(imgEl) {
  imgEl.style.display = 'none';
  const fallbackEl = document.getElementById('profile-slider-fallback');
  if (fallbackEl) fallbackEl.style.display = 'flex';
}

function startProfileAutoSlide() {
  stopProfileAutoSlide();
  if (PROFILE_PHOTOS.length <= 1) return;
  // jangan putar otomatis saat kursor di atas foto atau pengguna meminta gerakan minimal
  const box = document.getElementById('profile-slider-img')?.parentElement;
  if (box?.matches(':hover') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  profileSlideTimer = setInterval(() => {
    activeProfileIndex = (activeProfileIndex + 1) % PROFILE_PHOTOS.length;
    renderProfileSlider();
  }, PROFILE_SLIDE_INTERVAL_MS);
}

function stopProfileAutoSlide() {
  if (profileSlideTimer) {
    clearInterval(profileSlideTimer);
    profileSlideTimer = null;
  }
}

function prevProfilePhoto() {
  activeProfileIndex = (activeProfileIndex - 1 + PROFILE_PHOTOS.length) % PROFILE_PHOTOS.length;
  renderProfileSlider();
  startProfileAutoSlide();
}

function nextProfilePhoto() {
  activeProfileIndex = (activeProfileIndex + 1) % PROFILE_PHOTOS.length;
  renderProfileSlider();
  startProfileAutoSlide();
}

function goToProfilePhoto(idx) {
  activeProfileIndex = idx;
  renderProfileSlider();
  startProfileAutoSlide();
}

function initProfileSlider() {
  renderProfileSlider();
  startProfileAutoSlide();

  const imgEl = document.getElementById('profile-slider-img');
  const sliderContainer = imgEl ? imgEl.parentElement : null;
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopProfileAutoSlide);
    sliderContainer.addEventListener('mouseleave', startProfileAutoSlide);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopProfileAutoSlide();
    } else {
      startProfileAutoSlide();
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initProfileSlider();
  renderPortfolio();
  renderExperienceAndSkills();
  initCareerMap();
  drawContours();
  ['preview-modal', 'cv-modal'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      if (e.target.id !== id) return;
      id === 'cv-modal' ? closeCVModal() : closePreviewModal();
    });
  });
});
// Escape menutup modal; lightbox ditutup lebih dulu oleh handler-nya sendiri
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const lb = document.getElementById('image-lightbox');
  if (lb && !lb.classList.contains('hidden')) return;
  closePreviewModal();
  closeCVModal();
}, true);

// Garis kontur yang bergerak pelan dan mengikuti kursor
function drawContours() {
  const svg = document.getElementById('contours');
  if (!svg) return;
  const hero = svg.parentElement;
  const paths = Array.from({ length: 16 }, (_, i) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('stroke-width', (i + 1) % 5 ? 0.8 : 1.8);
    return svg.appendChild(p);
  });
  let x = 790, y = 240, tx = x, ty = y, visible = true, last = 0;

  const draw = t => paths.forEach((path, n) => {
    const i = n + 1;
    let d = '';
    for (let k = 0; k < 72; k++) {
      const a = k / 72 * Math.PI * 2;
      const r = i * 34 * (1 + 0.16 * Math.sin(3 * a + i * 0.25 + t) + 0.08 * Math.cos(5 * a - i * 0.4 - t * 0.7));
      d += `${k ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * 0.72 * Math.sin(a)).toFixed(1)}`;
    }
    path.setAttribute('d', d + 'Z');
  });

  draw(0);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hero.addEventListener('pointermove', e => {
    const box = hero.getBoundingClientRect();
    tx = 790 + ((e.clientX - box.left) / box.width - 0.5) * 160;
    ty = 240 + ((e.clientY - box.top) / box.height - 0.5) * 110;
  });
  hero.addEventListener('pointerleave', () => { tx = 790; ty = 240; });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);
  const frame = now => {
    requestAnimationFrame(frame);
    if (!visible || now - last < 33) return;
    last = now;
    x += (tx - x) * 0.05;
    y += (ty - y) * 0.05;
    draw(now / 4000);
  };
  requestAnimationFrame(frame);
}

// Pencarian, bilah progres, dan penanda menu aktif
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('portfolio-search').addEventListener('input', renderPortfolio);
  const bar = document.getElementById('progress');
  const links = document.querySelectorAll('header nav a');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let current = '';
    ['projects', 'career-map-section', 'experience', 'contact'].forEach(id => {
      if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4) current = '#' + id;
    });
    if (max > 0 && scrollY >= max - 4) current = '#contact';
    links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === current));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
});
