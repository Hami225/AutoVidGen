import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user.ts'
import { useRouter } from 'vue-router'

// 创建 axios 实例
export const http = axios.create({
  baseURL: '/api',
})

// 添加请求拦截器
http.interceptors.request.use((config) => {
  // 获取用户store
  const store = useUserStore()

  // 判断是否有token，有则添加到请求头
  if (store.jwtToken) {
    config.headers.Authorization = `Bearer ${store.jwtToken}`
  }

  return config
})

// 添加响应拦截器
http.interceptors.response.use(
  async (response) => {
    const { code, msg, data } = response.data
    if (code !== 0) {
      ElMessage.error(msg)
      return Promise.reject(new Error(msg))
    }
    return data
  },
  async (error) => {
    // 获取用户store
    const store = useUserStore()
    // 获取路由操作对象
    const router = useRouter()
    // 如果是401，说明token过期
    if (error.status === 401) {
      // 清除token
      store.clearToken()
      // 跳转到登录页
      await router.push({ name: 'Login' })
      ElMessage.error('登录已过期，请重新登录')
      return Promise.reject(new Error('登录已过期，请重新登录'))
    }
    ElMessage.error(error.message || '请求失败')
    return Promise.reject(error)
  },
)

export default http
