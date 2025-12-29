import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ServicesView from '../views/ServicesView.vue'
import FeaturedProjectsView from '../views/FeaturedProjectsView.vue'
import AboutView from '../views/AboutView.vue'
import TestimonialView from '../views/TestimonialView.vue'
import CtaView from '../views/CtaView.vue'
import ContactView from '../views/ContactView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/services',
      name: 'services',
      component: ServicesView,
    },
    {
      path: '/featured-projects',
      name: 'featured-projects',
      component: FeaturedProjectsView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/testimonial',
      name: 'testimonial',
      component: TestimonialView,
    },
    {
      path: '/cta',
      name: 'cta',
      component: CtaView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
  ],
})

export default router
