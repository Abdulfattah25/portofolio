<template>
    <section class="testimonial-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Apa Kata Mereka</h2>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card" v-for="item in testimonials" :key="item.name">
            <div class="quote-icon">"</div>
            <p class="testimonial-text">{{ item.text }}</p>
            <div class="testimonial-author">
              <div class="author-avatar">{{ item.name.charAt(0) }}</div>
              <span class="author-name">{{ item.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: 'TestimonialView',
  data() {
    return {
      testimonials: [
        {
          name: 'Andi Wijaya',
          text: 'Layanan pembuatan website yang sangat profesional dan cepat. Hasilnya melebihi ekspektasi saya!',
        },
        {
          name: 'Siti Rahma',
          text: 'Web app yang dibuat sangat membantu operasional bisnis kami. Sangat direkomendasikan!',
        },
      ],
    }
  },
}
</script>

<style scoped>
.testimonial-section {
  background: var(--color-white);
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1000px;
  margin: 0 auto;
}

.testimonial-card {
  background: var(--color-light);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  position: relative;
  border: 2px solid var(--color-border);
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-lg);
}

.quote-icon {
  font-size: 4rem;
  color: var(--color-accent);
  line-height: 1;
  margin-bottom: var(--spacing-sm);
  opacity: 0.3;
}

.testimonial-text {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--color-text);
  margin-bottom: var(--spacing-lg);
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 2px solid var(--color-border);
}

.author-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-accent) 0%, #ff8c5a 100%);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
}

.author-name {
  font-weight: 600;
  color: var(--color-dark);
}
</style>
