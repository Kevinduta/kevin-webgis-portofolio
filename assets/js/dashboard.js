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
    tags: ['QGIS', 'GeoJSON', 'Leaflet'],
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
    tags: ['GeoJSON', 'StoryMap', 'KKN-PPM'],
    description:
      'Memetakan sebaran situs sejarah, peta tata ruang, dan dokumentasi lapangan untuk mendukung pelestarian budaya, edukasi, dan wisata desa.'
  },
  {
    id: 'webgis-muja-muju',
    type: 'webgis',
    status: 'Dalam Pengembangan',
    title: 'WebGIS Kelurahan Muja Muju',
    location: 'Yogyakarta',
    year: '2026',
    url: 'projects/webgis-muja-muju/index.html',
    repoUrl: '',
    thumb: 'assets/img/thumbs/webgis-muja-muju.jpg',
    tags: ['Aset & Infrastruktur', 'Kelurahan'],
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
      { src: 'assets/img/field-docs/skripsi-01.jpg', caption: 'Kajian & pemetaan depo sampah' },
      { src: 'assets/img/field-docs/skripsi-02.jpg', caption: 'Analisis rute pengangkutan' }
    ],
    thumb: 'assets/img/thumbs/skripsi.png',
    tags: ['VRP', 'Analisis Jaringan', 'Skripsi'],
    description:
      'Memetakan wilayah layanan depo sampah dan mengoptimalkan rute pengangkutan berbasis Vehicle Routing Problem (VRP) di Kota Yogyakarta.'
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
      { src: 'assets/img/field-docs/kp-01.jpg', caption: 'Survei GNSS berbasis CORS di lapangan' },
      { src: 'assets/img/field-docs/kp-02.jpg', caption: 'Pengolahan data bidang tanah & GeoKKP' }
    ],
    thumb: 'assets/img/thumbs/kerja-praktik.png',
    tags: ['GNSS', 'PTSL', 'AutoCAD', 'PTSL',],
    description:
      'Mencakup pengukuran GNSS CORS, validasi lebih dari 500 bidang tanah PTSL, penyusunan SU-el, dan sinkronisasi data kadaster di GeoKKP.'
  },
  {
    id: 'portofolio-sketchup',
    type: 'galeri',
    status: 'Gambar dan Dokumen',
    title: 'Pemodelan 3D SketchUp',
    docs: [
      { label: 'Booklet Kota Tua', url: 'assets/img/field-docs/booklet-kota-tua.pdf' },
      { label: 'Kota Tua, Lebih Muda', url: 'assets/img/field-docs/kota-tua-lebih-muda.pdf' }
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
    id: 'dokumentasi-lapangan',
    type: 'galeri',
    status: 'Galeri Foto',
    title: 'Dokumentasi Lapangan',
    location: 'Yogyakarta & sekitarnya',
    year: '2020–2026',
    gallery: [
      { src: 'assets/img/field-docs/survei-jalan-01.jpg', caption: 'Perekaman jejak GPX dan kondisi ruas jalan' },
      { src: 'assets/img/field-docs/survei-lapangan.jpg', caption: 'Survei & pendataan wilayah' }
    ],
    thumb: 'assets/img/field-docs/survei-lapangan.jpg',
    tags: ['Survei Lapangan', 'Geotag', 'Dokumentasi'],
    description:
      'Menghimpun foto kegiatan survei lapangan, perekaman jejak GPX, dan pemeriksaan kondisi eksisting di berbagai lokasi.'
  },
  {
    id: 'peta-dan-sertifikat',
    type: 'galeri',
    status: 'Dokumen PDF',
    title: 'Dokumen Peta & Sertifikat',
    location: 'Yogyakarta & Magelang',
    year: '2020–2026',
    docs: [
      { label: 'Peta Tematik / Layout PDF', url: 'assets/docs/maps-pdf/peta-tematik-contoh.pdf' },
      { label: 'Sertifikat Pengalaman & Pelatihan', url: 'assets/docs/certificates/sertifikat-contoh.pdf' }
    ],
    thumb: '',
    tags: ['Peta PDF', 'Sertifikat', 'Dokumen'],
    description:
      'Menyediakan layout peta tematik hasil pengolahan SIG serta sertifikat pengalaman kerja dan pelatihan teknis.'
  }
];

const EXPERIENCES = [
  {
    id: 'exp-ugm',
    role: 'Asisten Penelitian',
    org: 'Teknik Geodesi UGM — Ir. Heri Sutanta, S.T., M.Sc., Ph.D.',
    period: 'Apr 2026 – Sekarang',
    context: 'Pemutakhiran data jaringan jalan dan pola pengangkutan sampah Kota Yogyakarta.',
    bullets: [
      'Memutakhirkan basis data jaringan jalan (±32,5 km²) secara mandiri lewat rekaman GPX, foto geotag, pencatatan atribut jalan, dan digitasi QGIS.',
      'Memetakan lokasi depo sampah serta rute gerobak pengangkut tingkat RW ke dalam basis data spasial untuk analisis jaringan.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-ugm-01.jpg', caption: 'Survei GPX & dokumentasi jalan Kota Yogyakarta' },
      { src: 'assets/img/field-docs/exp-ugm-02.jpg', caption: 'Pendataan depo & rute pengangkutan sampah' }
    ],
    documents: [
      { label: 'Surat Keterangan / Dokumen Penelitian UGM', url: 'assets/docs/certificates/sertifikat-asisten-penelitian-ugm.pdf' }
    ]
  },
  {
    id: 'exp-lpmk',
    role: 'Sekretaris',
    org: 'LPMK Kelurahan Muja Muju, Kota Yogyakarta',
    period: 'Jan 2023 – Sekarang',
    context: 'Koordinasi perencanaan pembangunan RW/RT dan WebGIS aset kelurahan.',
    bullets: [
      'Menyelaraskan lebih dari 100 usulan Musrenbang dari 12 RW dan 55 RT dengan rencana pembangunan daerah serta berkoordinasi dengan OPD dan DPRD.',
      'Membangun WebGIS inventarisasi lebih dari 500 aset dan infrastruktur kelurahan, lalu mempresentasikannya kepada DPRD dan Bappeda.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-lpmk-01.jpg', caption: 'Kegiatan perencanaan & koordinasi wilayah Muja Muju' }
    ],
    documents: [
      { label: 'SK / Surat Keterangan LPMK Muja Muju', url: 'assets/docs/certificates/sk-lpmk-muja-muju.pdf' }
    ]
  },
  {
    id: 'exp-atrbpn',
    role: 'Kerja Praktik',
    org: 'Kantor Pertanahan Kulon Progo, Kementerian ATR/BPN',
    period: 'Des 2024 – Feb 2025',
    context: 'Pengukuran bidang tanah GNSS CORS, validasi PTSL, dan administrasi kadaster.',
    bullets: [
      'Mengukur ulang dan memecah bidang tanah menggunakan GNSS CORS dengan ketelitian tingkat sentimeter.',
      'Memvalidasi lebih dari 500 bidang tanah terindikasi tumpang tindih untuk PTSL, menyusun SU-el, dan mengonfigurasi AutoCAD Map 3D dengan GeoKKP.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/kp-01.jpg', caption: 'Pengukuran GNSS CORS di lapangan' },
      { src: 'assets/img/field-docs/kp-02.jpg', caption: 'Pengolahan & validasi bidang tanah' }
    ],
    documents: [
      { label: 'Sertifikat Kerja Praktik ATR/BPN', url: 'assets/docs/certificates/sertifikat-kp-atrbpn-kulon-progo.pdf' },
      { label: 'Laporan Kerja Praktik', url: 'assets/docs/pdf/laporan-kp-atrbpn-kulon-progo.pdf' }
    ]
  },
  {
    id: 'exp-kkn',
    role: 'Peserta KKN-PPM UGM',
    org: 'Desa Macan Putih, Kecamatan Kabat, Kabupaten Banyuwangi',
    period: 'Jun 2024 – Agu 2024',
    context: 'Pemetaan situs sejarah dan analisis spasial aksesibilitas sekolah desa.',
    bullets: [
      'Memetakan lebih dari 15 situs bersejarah melalui survei lapangan dan interpretasi citra ke dalam basis data spasial desa.',
      'Menganalisis aksesibilitas fasilitas pendidikan secara spasial untuk membantu penanganan angka putus sekolah.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-kkn-01.jpg', caption: 'Survei & pemetaan situs sejarah Desa Macan Putih' }
    ],
    documents: [
      { label: 'Sertifikat KKN-PPM UGM', url: 'assets/docs/certificates/sertifikat-kkn-macan-putih.pdf' }
    ]
  },
  {
    id: 'exp-bps',
    role: 'Petugas Lapangan & Pengolahan Data',
    org: 'Badan Pusat Statistik (BPS) Kota Yogyakarta',
    period: 'Mar 2022 – Feb 2023',
    context: 'Pemutakhiran batas Wilkerstat serta verifikasi data Regsosek dan Sensus Penduduk.',
    bullets: [
      'Memvalidasi dan memperbarui peta Wilayah Kerja Statistik (Wilkerstat) melalui pemeriksaan lapangan berbasis SIG.',
      'Memverifikasi lebih dari 2.000 data sosial ekonomi rumah tangga Regsosek dan melakukan wawancara Sensus Penduduk.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-bps-01.jpg', caption: 'Pemeriksaan Wilkerstat & pendataan lapangan' }
    ],
    documents: [
      { label: 'Surat Keterangan / Sertifikat BPS Kota Yogyakarta', url: 'assets/docs/certificates/sertifikat-bps-kota-yogyakarta.pdf' }
    ]
  },
  {
    id: 'exp-umbulharjo',
    role: 'Surveyor',
    org: 'Pemerintah Kota Yogyakarta, Kemantren Umbulharjo',
    period: 'Agu 2021 – Sep 2021',
    context: 'Inventarisasi titik sarana prasarana dan peta tematik kemantren.',
    bullets: [
      'Mendata koordinat dan kondisi lebih dari 200 titik infrastruktur (jalan, drainase, PJU, dan fasilitas umum).',
      'Menyusun peta tematik sebaran infrastruktur menggunakan ArcGIS dan QGIS.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-umbulharjo-01.jpg', caption: 'Inventarisasi titik infrastruktur Kemantren Umbulharjo' }
    ],
    documents: [
      { label: 'Surat Keterangan Pengalaman Surveyor Umbulharjo', url: 'assets/docs/certificates/surat-keterangan-umbulharjo.pdf' }
    ]
  },
  {
    id: 'exp-bpkad',
    role: 'GIS Officer',
    org: 'Badan Pengelola Keuangan dan Aset Daerah (BPKAD) Kota Magelang',
    period: 'Agu 2020 – Mei 2021',
    context: 'Basis data spasial aset tanah daerah untuk audit dan perencanaan.',
    bullets: [
      'Memutakhirkan peta bidang tanah untuk lebih dari 1.200 aset daerah menggunakan AutoCAD Map 3D, ArcGIS, dan QGIS.',
      'Membangun basis data spasial aset tanah serta menyusun peta agregat dan laporan teknis pendukung audit aset.'
    ],
    gallery: [
      { src: 'assets/img/field-docs/exp-bpkad-01.jpg', caption: 'Pengelolaan & pemutakhiran data aset BPKAD Kota Magelang' }
    ],
    documents: [
      { label: 'Surat Keterangan Pengalaman GIS Officer BPKAD', url: 'assets/docs/certificates/surat-keterangan-bpkad-magelang.pdf' }
    ]
  }
];

const SKILLS = [
  { label: 'Sistem Informasi Geografis', items: 'ArcGIS, QGIS, AutoCAD Map 3D, Global Mapper' },
  { label: 'Survei dan Pemetaan', items: 'Total Station, Survei GNSS, Surpac, Agisoft, Google Earth Engine' },
  { label: 'Pemrograman dan Basis Data', items: 'Python, SQL, HTML, CSS, JavaScript, Bootstrap' },
  { label: 'Pengolahan Data dan Visualisasi', items: 'Microsoft Excel, Word, PowerPoint' }
];

const INITIAL_EXP_COUNT = 4;
let activeFilter = 'all';
let showAllExperiences = false;

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const items = activeFilter === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.type === activeFilter);

  grid.innerHTML = items.map(item => `
    <article class="bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-300">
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
          ? `<a href="${item.repoUrl}" target="_blank" rel="noopener" class="text-xs sm:text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Repositori</a>`
          : `<span class="text-xs text-neutral-500">${item.location}</span>`
        }
        <button onclick="openPreviewModal('${item.id}')" class="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium transition-colors shrink-0">
          ${item.type === 'webgis' ? 'Buka Peta' : 'Pratinjau'}
        </button>
      </div>
    </article>
  `).join('');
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

async function initCareerMap() {
  const mapEl = document.getElementById('career-map');
  const statusEl = document.getElementById('career-map-status');
  if (!mapEl || typeof L === 'undefined') return;

  careerMap = L.map('career-map', {
    center: [-7.7956, 110.3695],
    zoom: 8,
    scrollWheelZoom: false
  });

  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(careerMap);

  const satelit = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri'
  });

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
        L.marker([pt.lat, pt.lng])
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
      }
    });

    if (bounds.length > 0) {
      careerMap.fitBounds(bounds, { padding: [36, 36] });
      statusEl.textContent = `${bounds.length} lokasi tercatat.`;
    }
  } catch (_) {
    statusEl.textContent = 'Lokasi belum dapat dimuat.';
  }
}

function resetCareerMap() {
  if (careerMap) careerMap.flyTo([-7.7956, 110.3695], 8, { duration: 0.7 });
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
    `<h2 class="font-bold uppercase tracking-wide text-xs text-neutral-900 border-b border-neutral-200 pb-1.5">Pengalaman Profesional</h2>` +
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

function renderGalleryBlock(gallery) {
  if (!Array.isArray(gallery) || gallery.length === 0) return '';
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      ${gallery.map(img => `
        <figure class="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          <img src="${img.src}" alt="${img.caption || 'Dokumentasi'}"
               onerror="this.parentElement.innerHTML='<div class=\\'p-6 text-center text-xs text-neutral-500\\'>Gambar belum tersedia</div>';"
               class="w-full h-48 object-cover bg-neutral-100" />
          ${img.caption ? `<figcaption class="px-3 py-2 text-xs text-neutral-600 border-t border-neutral-100">${img.caption}</figcaption>` : ''}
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

  const firstDocUrl = exp.documents && exp.documents[0]?.url;
  const firstImgUrl = exp.gallery && exp.gallery[0]?.src;
  extLink.href = (isDocs ? firstDocUrl : firstImgUrl) || firstDocUrl || firstImgUrl || '#';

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

  const primaryUrl = item.url || item.pdfUrl || (item.docs && item.docs[0]?.url) || (item.gallery && item.gallery[0]?.src) || '#';
  extLink.href = primaryUrl;

  const body = document.getElementById('preview-body');
  const descBox = `<p class="text-sm text-neutral-700 bg-white p-3.5 rounded-lg border border-neutral-200 leading-relaxed">${item.description}</p>`;

  if (item.type === 'webgis') {
    body.innerHTML = `
      <iframe src="${item.url}" class="w-full h-[440px] rounded-lg border border-neutral-200 bg-white" title="${item.title}"></iframe>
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
  navigator.clipboard?.writeText(text);
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'bg-neutral-900 text-white px-4 py-2.5 rounded-lg shadow-md text-xs sm:text-sm font-medium';
  toast.textContent = `${label} disalin`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

window.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
  renderExperienceAndSkills();
  initCareerMap();
});