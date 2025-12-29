<template>
  <div class="device-container" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
    <!-- Laptop Mockup (Desktop) -->
    <div class="device-wrapper device-laptop">
      <img :src="laptopMockup" :alt="`${alt} - Laptop View`" class="mockup-frame" />
      <div class="screen screen-laptop">
        <img
          :src="poster"
          :alt="alt"
          class="screen-content poster"
          :class="{ hidden: isPlaying && videoDesktop }"
        />
        <video
          v-if="videoDesktop"
          ref="videoLaptop"
          :poster="poster"
          class="screen-content video"
          :class="{ visible: isPlaying }"
          muted
          loop
          playsinline
        >
          <source :src="videoDesktop" type="video/mp4" />
        </video>
      </div>
    </div>

    <!-- Phone Mockup (Mobile) -->
    <div class="device-wrapper device-phone">
      <img :src="phoneMockup" :alt="`${alt} - Mobile View`" class="mockup-frame" />
      <div class="screen screen-phone">
        <img
          :src="poster"
          :alt="alt"
          class="screen-content poster"
          :class="{ hidden: isPlaying && videoMobile }"
        />
        <video
          v-if="videoMobile"
          ref="videoPhone"
          :poster="poster"
          class="screen-content video"
          :class="{ visible: isPlaying }"
          muted
          loop
          playsinline
        >
          <source :src="videoMobile" type="video/mp4" />
        </video>
      </div>
    </div>

    <!-- Play indicator -->
    <div class="play-indicator" :class="{ hidden: isPlaying }">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DeviceMockup',
  props: {
    poster: {
      type: String,
      required: true,
    },
    videoDesktop: {
      type: String,
      default: null,
    },
    videoMobile: {
      type: String,
      default: null,
    },
    alt: {
      type: String,
      default: 'Project preview',
    },
    laptopMockup: {
      type: String,
      default: '/images/mockups/mockup-laptop.png',
    },
    phoneMockup: {
      type: String,
      default: '/images/mockups/mockup-smartphone.png',
    },
  },
  data() {
    return {
      isPlaying: false,
    }
  },
  methods: {
    handleMouseEnter() {
      if (this.videoDesktop || this.videoMobile) {
        this.isPlaying = true
        this.$nextTick(() => {
          if (this.$refs.videoLaptop) {
            this.$refs.videoLaptop.play().catch(() => {})
          }
          if (this.$refs.videoPhone) {
            this.$refs.videoPhone.play().catch(() => {})
          }
        })
      }
    },
    handleMouseLeave() {
      if (this.videoDesktop || this.videoMobile) {
        this.isPlaying = false
        if (this.$refs.videoLaptop) {
          this.$refs.videoLaptop.pause()
          this.$refs.videoLaptop.currentTime = 0
        }
        if (this.$refs.videoPhone) {
          this.$refs.videoPhone.pause()
          this.$refs.videoPhone.currentTime = 0
        }
      }
    },
  },
}
</script>

<style scoped>
.device-container {
  position: relative;
  width: 100%;
  cursor: pointer;
}

.device-wrapper {
  position: relative;
  width: 100%;
}

.mockup-frame {
  width: 100%;
  height: auto;
  display: block;
  position: relative;
  z-index: 2;
  pointer-events: none;
}

/* ===========================
   SCREEN POSITIONING
   =========================== */
.screen {
  position: absolute;
  overflow: hidden;
  z-index: 10;
}

/* Laptop screen positioning - sesuaikan dengan mockup Anda */
.screen-laptop {
  top: 16.5%;
  left: 18%;
  width: 64%;
  height: 57%;
  border-radius: 4px;
}

/* Phone screen positioning - sesuaikan dengan mockup Anda */
.screen-phone {
  top: 11%;
  left: 23.5%;
  width: 53%;
  height: 73%;
  border-radius: 20px;
}

.screen-content {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  transition: opacity 0.3s ease;
}

.screen-content.poster {
  opacity: 1;
}

.screen-content.poster.hidden {
  opacity: 0;
}

.screen-content.video {
  opacity: 0;
}

.screen-content.video.visible {
  opacity: 1;
}

/* ===========================
   PLAY INDICATOR
   =========================== */
.play-indicator {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.device-container:hover .play-indicator {
  opacity: 1;
}

.play-indicator.hidden {
  opacity: 0 !important;
}

.play-indicator svg {
  width: 24px;
  height: 24px;
  color: white;
  margin-left: 4px;
}

/* ===========================
   RESPONSIVE: SHOW/HIDE MOCKUPS
   =========================== */
.device-laptop {
  display: block;
}

.device-phone {
  display: none;
}

@media (max-width: 768px) {
  .device-laptop {
    display: none;
  }

  .device-phone {
    display: block;
    max-width: 280px;
    margin: 0 auto;
  }

  .play-indicator {
    width: 50px;
    height: 50px;
  }

  .play-indicator svg {
    width: 20px;
    height: 20px;
  }
}

/* ===========================
   HOVER EFFECTS
   =========================== */
.device-container {
  transition: transform 0.3s ease;
}

.device-container:hover {
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .device-container:hover {
    transform: none;
  }
}
</style>
