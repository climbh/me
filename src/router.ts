import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import WorksPage from './pages/WorksPage.vue'
import WorkDetailPage from './pages/WorkDetailPage.vue'
import NotesPage from './pages/NotesPage.vue'
import NoteDetailPage from './pages/NoteDetailPage.vue'
import PhotosPage from './pages/PhotosPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { art: 'random' } },
    { path: '/works', name: 'works', component: WorksPage, meta: { art: 'random' } },
    { path: '/works/:slug', name: 'work-detail', component: WorkDetailPage, meta: { art: 'none' } },
    { path: '/notes', name: 'notes', component: NotesPage, meta: { art: 'plum' } },
    { path: '/notes/:slug', name: 'note-detail', component: NoteDetailPage, meta: { art: 'none' } },
    { path: '/photos', name: 'photos', component: PhotosPage, meta: { art: 'none' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage, meta: { art: 'none' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const routeTitles: Record<string, string> = {
    home: '林默 · 作品与笔记',
    works: '作品 · 林默',
    notes: '笔记 · 林默',
    photos: '照片 · 林默',
    'not-found': '页面未找到 · 林默',
  }
  const name = typeof to.name === 'string' ? to.name : ''
  if (routeTitles[name]) document.title = routeTitles[name]
})

export default router
