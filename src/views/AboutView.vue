<template>
    <section class="about-section">
      <div class="container">
        <div class="about-content">
          <h2 class="section-title">Tentang Saya</h2>
          <p class="about-text">
            Saya seorang web developer yang fokus mengerjakan website dan aplikasi sederhana untuk
            kebutuhan bisnis. Pendekatan saya adalah membuat solusi yang cepat selesai, mudah
            digunakan, dan membantu pemilik usaha menjalankan aktivitas harian dengan lebih efisien.
          </p>
        </div>

        <div class="skills-content">
          <h3 class="skills-title">Core Skills</h3>
          <div class="skills-grid">
            <div class="skill-item" v-for="skill in skills" :key="skill">
              <span class="skill-bullet">▸</span>
              <span class="skill-name">{{ skill }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      skills: [
        'JavaScript (ES6+)',
        'Vue.js & Vuex',
        'HTML5 & CSS3',
        'Bootstrap',
        'Node.js & Express',
        'RESTful API Integration',
        'Database Management (Supabase, Firebase)',
        'Version Control (Git & GitHub)',
        'Responsive Web Design',
      ],
    }
  },
}
</script>

<style scoped>
.about-section {
  background: var(--color-white);
}

.about-content {
  max-width: 800px;
  margin: 0 auto var(--spacing-2xl);
  text-align: center;
}

.about-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-text);
}

.skills-content {
  max-width: 900px;
  margin: 0 auto;
}

.skills-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--spacing-md);
}

.skill-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-light);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  transition: all 0.2s ease;
}

.skill-item:hover {
  background: var(--color-white);
  border-color: var(--color-accent);
  transform: translateX(4px);
}

.skill-bullet {
  color: var(--color-accent);
  font-size: 1.25rem;
}

.skill-name {
  font-weight: 500;
  color: var(--color-text);
}
</style>
