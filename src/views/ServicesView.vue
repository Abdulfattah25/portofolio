<template>
  <section class="services-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Layanan yang Saya Sediakan</h2>
        <p class="section-subtitle">
          Fokus saya adalah memberikan solusi digital yang praktis dan langsung bisa dipakai untuk
          operasional bisnis Anda.
        </p>
      </div>

      <div class="services-grid">
        <div class="service-card" v-for="(item, index) in services" :key="item.title">
          <div class="service-number">{{ index + 1 }}</div>
          <h3 class="service-title">{{ item.title }}</h3>
          <p class="service-desc">{{ item.desc }}</p>
          <div class="service-tech">
            <span class="tech-label">Tech:</span>
            <span class="tech-value">{{ item.tech }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServicesView',
  data() {
    return {
      services: [
        {
          title: 'Landing Page Cepat',
          desc: 'Bangun landing page profesional untuk jualan, promosi, atau portofolio bisnis. Mobile-ready, loading cepat, dan mudah di-maintain.',
          tech: 'Vue, Bootstrap, Netlify',
        },
        {
          title: 'Mini Web App untuk Operasional',
          desc: 'Aplikasi kecil untuk kebutuhan internal seperti cashflow, booking, katalog produk, manajemen pelanggan, dan automasi proses.',
          tech: 'Vue, Supabase, Node.js',
        },
        {
          title: 'Integrasi API & Automasi',
          desc: 'Hubungkan aplikasi, WhatsApp, atau sistem internal Anda untuk mengurangi pekerjaan manual dan mempercepat alur kerja.',
          tech: 'API integration, AI automation',
        },
      ],
    }
  },
}
</script>

<style scoped>
/* ===========================
   SERVICES SECTION
   =========================== */
.services-section {
  background: var(--color-white);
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
  margin: 0 auto var(--spacing-2xl);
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

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}

.service-card {
  background: var(--color-white);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 0;
  background: var(--color-accent);
  transition: height 0.3s ease;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
  border-color: var(--color-accent);
}

.service-card:hover::before {
  height: 100%;
}

.service-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--color-accent) 0%, #ff8c5a 100%);
  color: var(--color-white);
  border-radius: var(--radius-md);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-md);
  box-shadow: 0 4px 12px rgba(255, 110, 49, 0.3);
}

.service-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: var(--spacing-sm);
}

.service-desc {
  color: var(--color-text);
  line-height: 1.7;
  margin-bottom: var(--spacing-md);
}

.service-tech {
  display: flex;
  gap: var(--spacing-xs);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border);
  font-size: 0.875rem;
}

.tech-label {
  color: var(--color-text-light);
  font-weight: 600;
}

.tech-value {
  color: var(--color-accent);
  font-weight: 500;
}

/* ===========================
   RESPONSIVE DESIGN
   =========================== */
@media (max-width: 768px) {
  .services-section {
    padding: var(--spacing-2xl) 0;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .service-card {
    padding: var(--spacing-md);
  }
}
</style>
