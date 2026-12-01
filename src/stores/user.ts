import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  getUserInfoApi,
  loginApi,
  type LoginParams,
  registerApi,
  type RegisterParams,
} from '@/apis/user.ts'
import { ElMessage } from 'element-plus'

/**
 * 用户 store
 */
export const useUserStore = defineStore(
  'user',
  () => {
    // 用户凭证
    const jwtToken = ref<string | null>(null)
    // 用户名
    const username = ref<string | null>(null)
    // 账号
    const account = ref<string | null>(null)

    /**
     * 检查用户是否已登录
     */
    const isAuthenticated = async () => {
      // 如果没有用户凭证，则未登录
      if (!jwtToken.value) {
        return false
      }
      // 获取用户信息
      const result = await getUserInfoApi()
      // 保存用户名
      username.value = result.username
      // 保存账号
      account.value = result.account

      return true
    }

    /**
     * 清除用户凭证
     */
    const clearToken = () => {
      jwtToken.value = null
      username.value = null
      account.value = null
    }

    /**
     * 登录
     * @param data 登录参数
     */
    const login = async (data: LoginParams) => {
      // 调用登录接口
      const result = await loginApi(data)
      // 设置用户凭证
      jwtToken.value = result.token
      // 设置用户名
      username.value = result.username
      // 设置账号
      account.value = data.account
      // 提示成功
      ElMessage.success('登录成功')
      // 返回登录结果
      return result
    }

    /**
     * 注册
     * @param data 注册参数
     */
    const register = async (data: RegisterParams) => {
      // 调用注册接口
      const result = await registerApi(data)
      // 提示成功
      ElMessage.success('注册成功')
      return result
    }

    return { jwtToken, username, isAuthenticated, clearToken, login, register }
  },
  {
    persist: true,
  },
)
