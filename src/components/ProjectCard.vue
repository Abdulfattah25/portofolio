<template>
  <div class="project-card">
    <div class="project-image-wrapper">
      <img :src="thumbnail" :alt="title" class="project-thumbnail" @error="handleImageError" />
      <div class="project-overlay">
        <a :href="link" target="_blank" rel="noopener" class="project-link"> View Project → </a>
      </div>
    </div>

    <div class="project-content">
      <h3 class="project-title">{{ title }}</h3>
      <p class="project-desc">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  thumbnail: { type: String, required: true },
  link: { type: String, required: true },
})

const handleImageError = (e) => {
  e.target.src = 'https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Project+Image'
}
</script>

<style scoped>
.project-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.project-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 62.5%; /* 16:10 aspect ratio */
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.project-thumbnail {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-thumbnail {
  transform: scale(1.05);
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(26, 26, 46, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-link {
  background: #ff6e31;
  color: #ffffff;
  padding: 0.875rem 1.75rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 110, 49, 0.3);
}

.project-link:hover {
  background: #e55a1f;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 110, 49, 0.4);
}

.project-content {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.project-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 0.75rem 0;
  line-height: 1.3;
}

.project-desc {
  color: #718096;
  line-height: 1.6;
  margin: 0;
  font-size: 0.9375rem;
}

@media (max-width: 768px) {
  .project-content {
    padding: 1.25rem;
  }

  .project-title {
    font-size: 1.25rem;
  }

  .project-desc {
    font-size: 0.875rem;
  }
}
</style>
