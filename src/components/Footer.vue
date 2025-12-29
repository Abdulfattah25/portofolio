<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand Section -->
          <div class="footer-brand">
            <div class="footer-logo">
              <span class="logo-text">AF</span>
            </div>
            <h3 class="footer-title">Abdul Fattah</h3>
            <p class="footer-desc">Web Developer & Digital Solutions untuk UMKM Indonesia</p>
            <div class="footer-socials">
              <a href="https://github.com" class="social-link" title="GitHub">
                <i class="bi bi-github"></i>
              </a>
              <a href="https://linkedin.com" class="social-link" title="LinkedIn">
                <i class="bi bi-linkedin"></i>
              </a>
              <a href="https://twitter.com" class="social-link" title="Twitter">
                <i class="bi bi-twitter"></i>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer-section">
            <h4 class="footer-section-title">Navigasi</h4>
            <ul class="footer-links">
              <li><router-link to="/">Home</router-link></li>
              <li><router-link to="/services">Layanan</router-link></li>
              <li><router-link to="/featured-projects">Portfolio</router-link></li>
              <li><router-link to="/contact">Konsultasi</router-link></li>
            </ul>
          </div>

          <!-- Services -->
          <div class="footer-section">
            <h4 class="footer-section-title">Layanan</h4>
            <ul class="footer-links">
              <li><a href="/services">Landing Page</a></li>
              <li><a href="/services">Web App</a></li>
              <li><a href="/services">API Integration</a></li>
              <li><a href="/services">Automasi</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="footer-section">
            <h4 class="footer-section-title">Hubungi</h4>
            <ul class="footer-links">
              <li>
                <a href="mailto:your-email@example.com"> <i class="bi bi-envelope"></i> Email </a>
              </li>
              <li>
                <a href="https://wa.me/628xxxxxxxx"> <i class="bi bi-whatsapp"></i> WhatsApp </a>
              </li>
              <li>
                <a href="https://linkedin.com"> <i class="bi bi-linkedin"></i> LinkedIn </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-divider"></div>

        <!-- Bottom -->
        <div class="footer-bottom">
          <p class="footer-text">© 2025 Abdul Fattah. All rights reserved.</p>
          <div class="footer-links-bottom">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
}
</script>

<style scoped>
/* ===========================
   FOOTER STYLES
   =========================== */
.footer {
  background: var(--color-dark);
  color: rgba(255, 255, 255, 0.8);
  padding: var(--spacing-3xl) 0 var(--spacing-xl);
  margin-top: var(--spacing-3xl);
}

.footer-content {
  width: 100%;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-2xl);
}

/* Brand Section */
.footer-brand {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--color-accent) 0%, #ff8c5a 100%);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 12px rgba(255, 110, 49, 0.3);
}

.logo-text {
  color: var(--color-white);
  font-weight: 700;
  font-size: 1.5rem;
}

.footer-title {
  margin: 0;
  color: var(--color-white);
  font-size: 1.25rem;
  font-weight: 700;
}

.footer-desc {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
}

.footer-socials {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-white);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.25rem;
}

.social-link:hover {
  background: var(--color-accent);
  transform: translateY(-4px);
}

/* Section */
.footer-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.footer-section-title {
  margin: 0;
  color: var(--color-white);
  font-size: 1.05rem;
  font-weight: 600;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.footer-links li {
  margin: 0;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.footer-links a:hover {
  color: var(--color-accent);
  transform: translateX(4px);
}

/* Divider */
.footer-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: var(--spacing-xl);
}

/* Bottom */
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-lg);
}

.footer-text {
  margin: 0;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
}

.footer-links-bottom {
  display: flex;
  gap: var(--spacing-lg);
}

.footer-links-bottom a {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.footer-links-bottom a:hover {
  color: var(--color-accent);
}

/* ===========================
   RESPONSIVE DESIGN
   =========================== */
@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
  }
}

@media (max-width: 768px) {
  .footer {
    padding: var(--spacing-2xl) 0 var(--spacing-lg);
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }

  .footer-links-bottom {
    flex-direction: column;
    gap: var(--spacing-sm);
  }
}

@media (max-width: 480px) {
  .footer {
    padding: var(--spacing-xl) 0 var(--spacing-md);
  }

  .footer-grid {
    gap: var(--spacing-xl);
  }

  .footer-section-title {
    font-size: 1rem;
  }

  .footer-links a {
    font-size: 0.9rem;
  }

  .footer-text {
    font-size: 0.8rem;
  }
}
</style>
