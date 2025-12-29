<template>
  <section class="projects-section" id="projects">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Proyek Saya</h2>
        <p class="section-subtitle">
          Beberapa contoh pekerjaan yang sudah saya selesaikan. Semua project dibuat dengan fokus
          pada kecepatan, fungsionalitas, dan kemudahan penggunaan.
        </p>
      </div>

      <div class="projects-list">
        <article
          class="project-item"
          v-for="(project, index) in projects"
          :key="project.id"
          :class="{ reverse: index % 2 !== 0 }"
        >
          <!-- Media Section (60%) -->
          <div class="project-media">
            <DeviceMockup
              :poster="project.poster"
              :videoDesktop="project.videoDesktop"
              :videoMobile="project.videoMobile"
              :alt="project.name"
            />
          </div>

          <!-- Info Section (40%) -->
          <div class="project-info">
            <span class="project-number">{{ String(index + 1).padStart(2, '0') }}</span>

            <h3 class="project-name">{{ project.name }}</h3>

            <div class="project-description">
              <div class="project-block">
                <span class="project-label">Masalah</span>
                <p class="project-text">{{ project.problem }}</p>
              </div>

              <div class="project-block">
                <span class="project-label">Solusi</span>
                <p class="project-text">{{ project.solution }}</p>
              </div>
            </div>

            <div class="project-stack">
              <span class="stack-badge" v-for="tech in project.stackList" :key="tech">
                {{ tech }}
              </span>
            </div>

            <div class="project-result">
              <svg
                class="result-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
              <span>{{ project.result }}</span>
            </div>

            <a :href="project.link" class="project-link" target="_blank" rel="noopener">
              <span>Lihat Demo</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M10 6v2H5v11h11v-5h2v6a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h6zm11-3v8h-2V6.413l-7.293 7.294-1.414-1.414L17.585 5H13V3h8z"
                />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import DeviceMockup from '@/components/DeviceMockup.vue'

export default {
  name: 'FeaturedProjectsView',
  components: {
    DeviceMockup,
  },
  data() {
    return {
      projects: [
        {
          id: 1,
          name: 'Aplikasi Cashflow Personal',
          problem:
            'Klien kesulitan mencatat pemasukan, pengeluaran, dan memonitor kondisi keuangan harian.',
          solution:
            'Saya membuat aplikasi cashflow berbasis web yang mudah digunakan, lengkap dengan fitur transaksi, kategori, dan laporan keuangan real-time untuk UMKM.',
          stackList: ['Vue', 'Supabase', 'Bootstrap'],
          result: 'Menghemat waktu pencatatan hingga 70%.',
          poster: '/images/projects/cashflow/poster.png',
          videoDesktop: '/images/projects/cashflow/demo-dekstop.mp4',
          videoMobile: '/images/projects/cashflow/demo-mobile.mp4',
          link: 'https://your-demo-link.com',
        },
        {
          id: 2,
          name: 'Katalog Produk Perhiasan',
          problem: 'Halaman penjualan kurang menarik dan tidak mobile-friendly.',
          solution:
            'Saya membuat landing page baru dengan CTA yang jelas, konten tertata, dan desain modern menggunakan Vue dan Bootstrap.',
          stackList: ['Vue', 'Bootstrap'],
          result: 'Peningkatan klik-to-order hingga 30% dalam 2 minggu.',
          poster: '/images/projects/katalog/poster.jpg',
          videoDesktop: '/images/projects/katalog/demo-desktop.mp4',
          videoMobile: '/images/projects/katalog/demo-mobile.mp4',
          link: 'https://your-demo-link.com',
        },
        {
          id: 3,
          name: 'Sistem Absensi Karyawan',
          problem: 'Penjadwalan sering bentrok dan pelanggan harus antri manual.',
          solution:
            'Saya membuat aplikasi reservasi dengan slot waktu dan notifikasi otomatis untuk mengelola produk, order, dan customer dengan visualisasi data.',
          stackList: ['Vue', 'Supabase', 'API Notifikasi'],
          result: 'Mengurangi bentrok jadwal hingga 80%.',
          poster: '/images/projects/absensi/poster.jpg',
          videoDesktop: '/images/projects/absensi/demo-desktop.mp4',
          videoMobile: '/images/projects/absensi/demo-mobile.mp4',
          link: 'https://your-demo-link.com',
        },
      ],
    }
  },
}
</script>

<style scoped>
/* ===========================
   PROJECTS SECTION
   =========================== */
.projects-section {
  background: var(--color-light);
  padding: var(--spacing-3xl) 0;
  scroll-margin-top: 80px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.section-header {
  text-align: center;
  max-width: 800px;
  margin: 0 auto var(--spacing-3xl);
}

.section-title {
  font-size: clamp(1.875rem, 4vw, 2.5rem);
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: var(--spacing-md);
  letter-spacing: -0.5px;
}

.section-subtitle {
  font-size: 1.125rem;
  color: var(--color-text-light);
  line-height: 1.7;
}

/* ===========================
   PROJECTS LIST - ZIGZAG LAYOUT
   =========================== */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
}

.project-item {
  display: grid;
  grid-template-columns: 60% 40%;
  gap: var(--spacing-xl);
  align-items: center;
}

.project-item.reverse {
  grid-template-columns: 40% 60%;
}

.project-item.reverse .project-media {
  order: 2;
}

.project-item.reverse .project-info {
  order: 1;
  text-align: right;
}

.project-item.reverse .project-info .project-stack {
  justify-content: flex-end;
}

.project-item.reverse .project-info .project-result {
  justify-content: flex-end;
}

/* ===========================
   PROJECT MEDIA
   =========================== */
.project-media {
  position: relative;
}

/* ===========================
   PROJECT INFO
   =========================== */
.project-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.project-number {
  font-size: 4rem;
  font-weight: 800;
  color: var(--color-accent);
  opacity: 0.15;
  line-height: 1;
  letter-spacing: -2px;
}

.project-name {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  color: var(--color-dark);
  margin: 0;
  margin-top: calc(var(--spacing-md) * -1);
}

.project-description {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.project-block {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.project-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.project-text {
  color: var(--color-text);
  line-height: 1.7;
  margin: 0;
  font-size: 0.95rem;
}

/* ===========================
   TECH STACK BADGES
   =========================== */
.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-sm);
}

.stack-badge {
  background: var(--color-dark);
  color: var(--color-white);
  padding: 0.375rem 0.875rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* ===========================
   PROJECT RESULT
   =========================== */
.project-result {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-success);
  font-weight: 600;
  font-size: 0.9rem;
}

.result-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* ===========================
   PROJECT LINK
   =========================== */
.project-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-accent);
  font-weight: 600;
  text-decoration: none;
  padding: var(--spacing-sm) 0;
  transition: all 0.3s ease;
  width: fit-content;
}

.project-link:hover {
  gap: var(--spacing-sm);
  color: var(--color-dark);
}

.project-link svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s ease;
}

.project-link:hover svg {
  transform: translate(2px, -2px);
}

.project-item.reverse .project-link {
  margin-left: auto;
}

/* ===========================
   RESPONSIVE DESIGN
   =========================== */
@media (max-width: 1024px) {
  .project-item,
  .project-item.reverse {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .projects-section {
    padding: var(--spacing-2xl) 0;
  }

  .projects-list {
    gap: var(--spacing-2xl);
  }

  .project-item,
  .project-item.reverse {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .project-item .project-media,
  .project-item.reverse .project-media {
    order: 1;
  }

  .project-item .project-info,
  .project-item.reverse .project-info {
    order: 2;
    text-align: left;
  }

  .project-item.reverse .project-info .project-stack,
  .project-item.reverse .project-info .project-result {
    justify-content: flex-start;
  }

  .project-item.reverse .project-link {
    margin-left: 0;
  }

  .project-number {
    font-size: 3rem;
  }
}

@media (max-width: 480px) {
  .section-header {
    margin-bottom: var(--spacing-xl);
  }

  .project-number {
    font-size: 2.5rem;
  }

  .project-name {
    font-size: 1.25rem;
  }
}
</style>
