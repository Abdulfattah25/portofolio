<template>
<section class="contact-section">
      <div class="container">
        <h2 class="section-title">Hubungi Saya</h2>
        <div class="contact-grid">
          <div class="contact-item">
            <div class="contact-icon">📧</div>
            <div class="contact-info">
              <span class="contact-label">Email</span>
              <a href="mailto:your-email@example.com" class="contact-link"
                >your-email@example.com</a
              >
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon">💬</div>
            <div class="contact-info">
              <span class="contact-label">WhatsApp</span>
              <a href="https://wa.me/628xxxxxxxx" class="contact-link">08xxxxxxxx</a>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon">👨‍💻</div>
            <div class="contact-info">
              <span class="contact-label">GitHub</span>
              <a href="https://github.com/username" target="_blank" class="contact-link"
                >github.com/username</a
              >
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: 'ContactView',
}   
</script>

<style scoped>
.contact-section {
  background: var(--color-white);
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  max-width: 900px;
  margin: var(--spacing-xl) auto 0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--color-light);
  border-radius: var(--radius-md);
  border: 2px solid var(--color-border);
  transition: all 0.3s ease;
}

.contact-item:hover {
  border-color: var(--color-accent);
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.contact-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.contact-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.contact-link {
  color: var(--color-dark);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.contact-link:hover {
  color: var(--color-accent);
}
</style>
