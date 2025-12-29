<template>
  <header class="header" :class="{ 'is-home': isHome, 'is-scrolled': isScrolled }">
    <div class="header-container d-flex align-center justify-between">
      <div class="header-logo">
        <router-link to="/" class="logo-link">
          <span class="logo-name">al-Fattah</span>
        </router-link>
      </div>

      <nav class="header-nav">
        <router-link to="/" class="nav-link" @click="closeMenu">Home</router-link>
        <router-link to="/services" class="nav-link" @click="closeMenu">Layanan</router-link>
        <router-link to="/featured-projects" class="nav-link" @click="closeMenu"
          >Portfolio</router-link
        >
        <router-link to="/contact" class="nav-link" @click="closeMenu"> Kontak </router-link>
      </nav>

      <button
        class="mobile-menu-btn"
        :class="{ 'hidden-on-home-top': isHome && !isScrolled }"
        @click="isMenuOpen = !isMenuOpen"
      >
        <i class="bi" :class="isMenuOpen ? 'bi-x-lg' : 'bi-list'"></i>
      </button>
    </div>

    <!-- Mobile Menu -->
    <nav v-show="isMenuOpen" class="mobile-menu">
      <router-link to="/" class="mobile-nav-link" @click="closeMenu">Home</router-link>
      <router-link to="/services" class="mobile-nav-link" @click="closeMenu">Layanan</router-link>
      <router-link to="/featured-projects" class="mobile-nav-link" @click="closeMenu"
        >Portfolio</router-link
      >
      <router-link to="/contact" class="mobile-nav-link" @click="closeMenu"> Kontak </router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isMenuOpen: false,
      isScrolled: false,
    }
  },
  computed: {
    isHome() {
      return this.$route.name === 'home'
    },
  },
  watch: {
    $route() {
      this.isScrolled = false
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    closeMenu() {
      this.isMenuOpen = false
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 0
    },
  },
}
</script>

<style scoped>
/* ===========================
   HEADER STYLES
   =========================== */
.header {
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

/* Header on Home Page */
.header.is-home {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: transparent;
  border-bottom: none;
  box-shadow: none;
  backdrop-filter: blur(10px);
}

/* Header on Home Page when Scrolled */
.header.is-home.is-scrolled {
  position: fixed;
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  backdrop-filter: none;
}

/* Home Header Nav Links */
.header.is-home .nav-link,
.header.is-home .logo-name {
  color: var(--color-white);
  transition: all 0.3s ease;
}

.header.is-home .nav-link:hover {
  color: var(--color-accent);
}

.header.is-home .nav-link.router-link-active {
  color: var(--color-accent);
}

/* Home Header Scrolled - restore colors */
.header.is-home.is-scrolled .nav-link,
.header.is-home.is-scrolled .logo-name {
  color: var(--color-text);
}

/* Home Header Mobile Menu Button */
.header.is-home .mobile-menu-btn {
  color: var(--color-white);
}

.header.is-home.is-scrolled .mobile-menu-btn {
  color: var(--color-dark);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  text-decoration: none;
  transition: all 0.3s ease;
}

.logo-link:hover {
  opacity: 0.8;
}

.logo-name {
  font-weight: 700;
  color: var(--color-dark);
  font-size: 1.1rem;
  letter-spacing: -0.5px;
}

/* Navigation */
.header-nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.nav-link {
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  transition: all 0.3s ease;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
}

.nav-link:hover {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.nav-link.router-link-active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
  font-weight: 600;
}

/* Mobile Menu Button */
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--color-dark);
  transition: all 0.3s ease;
}

.mobile-menu-btn:hover {
  color: var(--color-accent);
}

.mobile-menu-btn i {
  display: block;
}

/* Hide mobile menu button on home page when not scrolled */
.mobile-menu-btn.hidden-on-home-top {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

/* Mobile Menu */
.mobile-menu {
  display: none;
  position: absolute;
  top: 80px;
  left: 0;
  right: 0;
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  padding: var(--spacing-md) 0;
  flex-direction: column;
  gap: 0;
}

/* Mobile Menu on Home Page */
.header.is-home .mobile-menu {
  background: rgba(0, 0, 0, 0.95);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.header.is-home.is-scrolled .mobile-menu {
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: none;
}

/* Mobile Nav Links on Home */
.header.is-home .mobile-nav-link {
  color: var(--color-white);
}

.header.is-home.is-scrolled .mobile-nav-link {
  color: var(--color-text);
}

.header.is-home .mobile-nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-accent);
}

.header.is-home.is-scrolled .mobile-nav-link:hover {
  background: var(--color-light);
  color: var(--color-accent);
}

.mobile-nav-link {
  display: block;
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  padding: var(--spacing-md) var(--spacing-md);
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}

.mobile-nav-link:hover {
  background: var(--color-light);
  color: var(--color-accent);
  border-left-color: var(--color-accent);
}

.mobile-nav-link.router-link-active {
  background: rgba(255, 110, 49, 0.1);
  color: var(--color-accent);
  border-left-color: var(--color-accent);
  font-weight: 600;
}

/* ===========================
   RESPONSIVE DESIGN
   =========================== */
@media (max-width: 768px) {
  .header-container {
    height: 70px;
  }

  .header-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mobile-menu {
    display: flex;
    top: 70px;
  }

  .logo-name {
    display: none;
  }

  /* Show logo name on mobile when scrolled */
  .header.is-scrolled .logo-name {
    display: inline;
  }
}

@media (max-width: 480px) {
  .header-container {
    height: 60px;
  }

  .mobile-menu {
    top: 60px;
  }

  .mobile-nav-link {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 0.95rem;
  }
}
</style>
