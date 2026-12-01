import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: { name: 'generate' },
    },
    {
      path: '/generate',
      name: 'generate',
      component: () => import('@/views/GenerateView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
    },
  ],
})

/**
 * 路由守卫
 */
router.beforeEach(async (to, _from, next) => {
  // 获取用户store
  const store = useUserStore()

  // 获取用户的登陆状态
  const isAuthenticated = await store.isAuthenticated()

  // 如果是去登录页面 或 注册页面
  if (to.name === 'login' || to.name === 'register') {
    // 如果用户已登录，则重定向到首页
    if (isAuthenticated) {
      next({ name: 'home' })
    } else {
      // 否则，允许导航
      next()
    }
    return
  }

  // 如果用户尝试访问需要登录的页面且未登录，则重定向到登录页面
  if (to.name !== 'login' && !isAuthenticated) {
    next({ name: 'login' })
  } else {
    // 否则，允许导航
    next()
  }
})

export default router
