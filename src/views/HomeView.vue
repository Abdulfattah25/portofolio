<template>
  <div class="portfolio-container">
    <!-- HERO SECTION -->
    <section class="hero-section">
      <!-- Three.js Wave Mesh Background -->
      <div ref="threeContainer" class="three-container"></div>

      <div class="container">
        <div class="hero-content">
          <!-- Large Headline -->
          <h1 class="hero-headline">
            <span class="headline-main">Butuh Website?</span>
            <span class="headline-accent">Di Sini Solusinya</span>
          </h1>

          <p class="hero-subtitle">
            Dari landing page hingga aplikasi berbasis web — dibangun dengan rapi, cepat, dan sesuai kebutuhan
            Anda.
          </p>

          <div class="hero-cta mt-5">
            <router-link to="/contact" class="btn-primary-custom">
              Mulai Konsultasi
              <span class="arrow">→</span>
            </router-link>
            <router-link to="/featured-projects" class="btn-secondary-custom">
              Lihat Portfolio
            </router-link>
          </div>
        </div>
      </div>
    </section>
<!--
    SERVICES SECTION
    <ServicesView /> -->

    <!-- FEATURED PROJECTS SECTION -->
    <FeaturedProjectsView />

    <!-- ABOUT + SKILLS -->
    <AboutView />

    <!-- TESTIMONIAL -->
    <TestimonialView />

    <!-- CTA SECTION -->
    <CtaView />

    <!-- CONTACT -->
    <ContactView />
  </div>
</template>

<script>
import * as THREE from 'three'
import ServicesView from '@/views/ServicesView.vue'
import FeaturedProjectsView from '@/views/FeaturedProjectsView.vue'
import AboutView from '@/views/AboutView.vue'
import TestimonialView from '@/views/TestimonialView.vue'
import CtaView from '@/views/CtaView.vue'
import ContactView from '@/views/ContactView.vue'

export default {
  name: 'HomeView',
  components: {
    ServicesView,
    FeaturedProjectsView,
    AboutView,
    TestimonialView,
    CtaView,
    ContactView,
  },
  data() {
    return {
      isMobileView: false,
      // Mouse tracking for Three.js
      mouse: { x: 0, y: 0 },
      targetMouse: { x: 0, y: 0 },
    }
  },
  // Three.js objects stored outside Vue's reactivity system
  created() {
    this.three = {
      scene: null,
      camera: null,
      renderer: null,
      mesh: null,
      geometry: null,
      material: null,
      animationId: null,
      clock: null,
    }
  },
  mounted() {
    this.checkViewport()
    window.addEventListener('resize', this.checkViewport)

    // Initialize Three.js (desktop only for performance)
    if (!this.prefersReducedMotion()) {
      this.$nextTick(() => {
        this.initThree()
      })
    }
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.checkViewport)
    // Clean up Three.js resources
    this.disposeThree()
  },
  methods: {
    // === Viewport Method ===
    checkViewport() {
      this.isMobileView = window.innerWidth <= 768
    },

    // === Three.js Methods ===
    prefersReducedMotion() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    },

    initThree() {
      const container = this.$refs.threeContainer
      if (!container) return

      // Clock for animation timing
      this.three.clock = new THREE.Clock()

      // Scene
      this.three.scene = new THREE.Scene()

      // Camera
      const aspect = container.clientWidth / container.clientHeight
      this.three.camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000)
      this.three.camera.position.z = 30
      this.three.camera.position.y = -5

      // Renderer
      this.three.renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
      this.three.renderer.setSize(container.clientWidth, container.clientHeight)
      this.three.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      container.appendChild(this.three.renderer.domElement)

      // Create Wave Mesh
      this.createWaveMesh()

      // Add Lights
      this.addLights()

      // Event Listeners
      window.addEventListener('resize', this.onWindowResize)
      window.addEventListener('mousemove', this.onMouseMove)

      // Start Animation Loop
      this.animate()
    },

    createWaveMesh() {
      // Create plane geometry with segments for wave effect
      const segments = this.isMobileView ? 50 : 100
      this.three.geometry = new THREE.PlaneGeometry(80, 80, segments, segments)

      // Store original positions for wave animation
      this.three.geometry.userData.originalPositions =
        this.three.geometry.attributes.position.array.slice()

      // Shader material for gradient color animation
      this.three.material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColorPhase: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uOrangeColor: { value: new THREE.Color(0xff6e31) },
          uBlueColor: { value: new THREE.Color(0x3b82f6) },
        },
        vertexShader: `
          uniform float uTime;
          uniform vec2 uMouse;

          varying vec2 vUv;
          varying float vElevation;

          void main() {
            vUv = uv;

            vec3 pos = position;

            // Wave animation
            float wave1 = sin(pos.x * 0.1 + uTime * 0.5) * 2.0;
            float wave2 = sin(pos.y * 0.1 + uTime * 0.3) * 2.0;
            float wave3 = sin((pos.x + pos.y) * 0.05 + uTime * 0.4) * 1.5;

            // Mouse influence
            float distToMouse = length(pos.xy - uMouse * 30.0);
            float mouseInfluence = smoothstep(20.0, 0.0, distToMouse) * 3.0;

            pos.z = wave1 + wave2 + wave3 + mouseInfluence;
            vElevation = pos.z;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uColorPhase;
          uniform vec3 uOrangeColor;
          uniform vec3 uBlueColor;

          varying vec2 vUv;
          varying float vElevation;

          void main() {
            // Gradient based on color phase and elevation
            float mixFactor = (sin(uColorPhase) + 1.0) * 0.5;
            mixFactor = mixFactor * 0.7 + vUv.x * 0.3;

            vec3 color = mix(uOrangeColor, uBlueColor, mixFactor);

            // Add elevation-based brightness
            float brightness = 0.6 + vElevation * 0.05;
            color *= brightness;

            // Fade edges
            float edgeFade = smoothstep(0.0, 0.2, vUv.x) *
                            smoothstep(1.0, 0.8, vUv.x) *
                            smoothstep(0.0, 0.2, vUv.y) *
                            smoothstep(1.0, 0.8, vUv.y);

            gl_FragColor = vec4(color, 0.6 * edgeFade);
          }
        `,
        transparent: true,
        side: THREE.DoubleSide,
        wireframe: true,
      })

      this.three.mesh = new THREE.Mesh(this.three.geometry, this.three.material)
      this.three.mesh.rotation.x = -Math.PI * 0.4
      this.three.mesh.position.y = 5
      this.three.scene.add(this.three.mesh)
    },

    addLights() {
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      this.three.scene.add(ambientLight)

      const pointLight = new THREE.PointLight(0xff6e31, 1, 100)
      pointLight.position.set(10, 10, 20)
      this.three.scene.add(pointLight)
    },

    animate() {
      this.three.animationId = requestAnimationFrame(this.animate)

      const elapsedTime = this.three.clock.getElapsedTime()

      // Smooth mouse movement
      this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05
      this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05

      // Update uniforms
      if (this.three.material && this.three.material.uniforms) {
        this.three.material.uniforms.uTime.value = elapsedTime
        this.three.material.uniforms.uColorPhase.value = elapsedTime * 0.3
        this.three.material.uniforms.uMouse.value.set(this.mouse.x, this.mouse.y)
      }

      // Subtle mesh rotation based on mouse
      if (this.three.mesh) {
        this.three.mesh.rotation.z = this.mouse.x * 0.1
      }

      this.three.renderer.render(this.three.scene, this.three.camera)
    },

    onMouseMove(event) {
      // Normalize mouse position to -1 to 1
      this.targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1
      this.targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1
    },

    onWindowResize() {
      const container = this.$refs.threeContainer
      if (!container || !this.three.camera || !this.three.renderer) return

      const width = container.clientWidth
      const height = container.clientHeight

      this.three.camera.aspect = width / height
      this.three.camera.updateProjectionMatrix()
      this.three.renderer.setSize(width, height)
    },

    disposeThree() {
      // Cancel animation frame
      if (this.three.animationId) {
        cancelAnimationFrame(this.three.animationId)
        this.three.animationId = null
      }

      // Remove event listeners
      window.removeEventListener('resize', this.onWindowResize)
      window.removeEventListener('mousemove', this.onMouseMove)

      // Dispose geometry
      if (this.three.geometry) {
        this.three.geometry.dispose()
        this.three.geometry = null
      }

      // Dispose material
      if (this.three.material) {
        this.three.material.dispose()
        this.three.material = null
      }

      // Dispose mesh
      if (this.three.mesh) {
        this.three.scene.remove(this.three.mesh)
        this.three.mesh = null
      }

      // Dispose renderer
      if (this.three.renderer) {
        this.three.renderer.dispose()
        this.three.renderer.forceContextLoss()
        const container = this.$refs.threeContainer
        if (container && this.three.renderer.domElement) {
          container.removeChild(this.three.renderer.domElement)
        }
        this.three.renderer = null
      }

      // Clear scene
      if (this.three.scene) {
        this.three.scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose()
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach((mat) => mat.dispose())
            } else {
              object.material.dispose()
            }
          }
        })
        this.three.scene = null
      }

      // Clear references
      this.three.camera = null
      this.three.clock = null

      console.log('Three.js resources cleaned up')
    },
  },
}
</script>

<style>
/* ===========================
   HOME VIEW STYLES
   =========================== */
.portfolio-container {
  min-height: 100vh;
  position: relative;
}

.portfolio-container section {
  scroll-margin-top: 80px;
  padding: var(--spacing-3xl) 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

/* ===========================
   THREE.JS CONTAINER
   =========================== */
.three-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.three-container canvas {
  display: block;
}

/* ===========================
   HERO SECTION
   =========================== */
.hero-section {
  background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-slate) 100%);
  color: var(--color-white);
  height: 100vh;
  display: flex;
  align-items: center;
  padding: 80px 0 0 0;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 110, 49, 0.05) 100%);
  pointer-events: none;
}

.hero-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  padding: var(--spacing-lg) var(--spacing-md);
}

/* Large Headline Styles */
.hero-headline {
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: var(--spacing-lg);
  letter-spacing: -0.03em;
}

.headline-main {
  display: block;
  color: var(--color-white);
  text-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
  margin-bottom: 0.1em;
}

.headline-accent {
  display: block;
  background: linear-gradient(135deg, var(--color-accent) 0%, #3b82f6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
}

.hero-title {
  font-size: clamp(1.75rem, 4.5vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: var(--spacing-sm);
  letter-spacing: -1px;
}

.hero-title .highlight {
  color: var(--color-accent);
  position: relative;
}

.hero-subtitle {
  font-size: clamp(0.95rem, 1.8vw, 1.125rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: var(--spacing-lg);
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.hero-cta {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--spacing-lg);
}

.btn-primary-custom {
  background: var(--color-accent);
  color: var(--color-white);
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 110, 49, 0.3);
}

.btn-primary-custom:hover {
  background: var(--color-accent-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 110, 49, 0.4);
}

.btn-primary-custom .arrow {
  transition: transform 0.3s ease;
}

.btn-primary-custom:hover .arrow {
  transform: translateX(4px);
}

.btn-secondary-custom {
  background: transparent;
  color: var(--color-white);
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.btn-secondary-custom:hover {
  border-color: var(--color-white);
  background: rgba(255, 255, 255, 0.1);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(10px);
  }
}

/* ===========================
   RESPONSIVE DESIGN
   =========================== */
@media (max-width: 768px) {
  .portfolio-container section {
    padding: var(--spacing-2xl) 0;
  }

  .hero-section {
    height: 100vh;
    padding: 70px 0 0 0;
  }

  .hero-content {
    padding: var(--spacing-md);
  }

  .hero-headline {
    font-size: clamp(2rem, 10vw, 3.5rem);
    margin-bottom: var(--spacing-md);
    line-height: 1.15;
  }

  .hero-title {
    margin-bottom: var(--spacing-xs);
    font-size: 1.5rem;
  }

  .hero-subtitle {
    margin-bottom: var(--spacing-md);
    font-size: 1rem;
  }

  .hero-cta {
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-md);
  }

  .btn-primary-custom,
  .btn-secondary-custom {
    text-align: center;
    justify-content: center;
    padding: 0.75rem 1.5rem;
    font-size: 0.95rem;
  }

  .skills-grid,
  .tech-grid,
  .testimonials-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  /* Simplify Three.js on mobile */
  .three-container {
    opacity: 0.5;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 var(--spacing-sm);
  }

  .hero-section {
    height: 100vh;
    padding: 60px 0 0 0;
  }

  .hero-content {
    padding: var(--spacing-sm);
  }

  .hero-headline {
    font-size: clamp(1.75rem, 9vw, 2.5rem);
    line-height: 1.2;
  }

  .hero-title {
    font-size: 1.25rem;
    margin-bottom: var(--spacing-xs);
  }

  .hero-subtitle {
    font-size: 1rem;
    margin-bottom: var(--spacing-sm);
  }

  .hero-cta {
    margin-bottom: var(--spacing-sm);
  }
  .testimonial-card {
    padding: var(--spacing-md);
  }
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .three-container {
    display: none;
  }
}
</style>
