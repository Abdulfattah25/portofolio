<template>
 <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Siap Mulai Proyek Anda?</h2>
          <p class="cta-subtitle">
            Hubungi saya untuk diskusi kebutuhan Anda. Saya siap bantu dari tahap perencanaan hingga
            live.
          </p>
          <a href="/contact" class="btn-cta">
            Konsultasi Gratis Sekarang
            <span class="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: 'CtaView',
}
</script>

<style scoped>
.cta-section {
  background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-slate) 100%);
  color: var(--color-white);
  position: relative;
  overflow: hidden;
}

.cta-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(255, 110, 49, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.cta-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
}

.cta-title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}

.cta-subtitle {
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: var(--spacing-xl);
}

.btn-cta {
  background: var(--color-accent);
  color: var(--color-white);
  padding: 1.125rem 2.5rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  font-weight: 700;
  font-size: 1.125rem;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(255, 110, 49, 0.4);
}

.btn-cta:hover {
  background: var(--color-accent-hover);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 110, 49, 0.5);
}

.btn-cta .arrow {
  transition: transform 0.3s ease;
}

.btn-cta:hover .arrow {
  transform: translateX(5px);
}
</style>
