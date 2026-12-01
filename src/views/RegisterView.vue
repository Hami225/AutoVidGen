<script setup lang="ts">
import AuthFormCompose from '@/components/AuthFormCompose.vue'
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useUserStore } from '@/stores/user.ts'
import { useRouter } from 'vue-router'

// 用户store
const userStore = useUserStore()
// 路由操作对象
const router = useRouter()
// 表单对象
const formRef = ref<FormInstance>()

/**
 * 表单数据
 */
const formData = reactive({
  username: '',
  account: '',
  password: '',
  password2: '',
})

/**
 * 表单验证规则
 */
const rules = reactive<FormRules<typeof formData>>({
  username: [
    {
      required: true,
      message: '必须输入用户名',
      trigger: 'blur',
    },
  ],
  account: [
    {
      required: true,
      message: '必须输入账号',
      trigger: 'blur',
    },
    {
      pattern: /(^1[3-9]\d{9}$)|(^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$)/,
      message: '请输入正确的邮箱或手机号',
      trigger: ['blur', 'change'],
    },
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'blur',
    },
  ],
  password2: [
    {
      required: true,
      message: '请输入确认密码',
      trigger: 'blur',
    },
    {
      validator: (_rule: unknown, value: string, callback: (error?: string | Error) => void) => {
        if (value !== formData.password) {
          return callback(new Error('两次密码输入不一致'))
        }
        callback()
      },
      trigger: 'blur',
    },
  ],
})

/**
 * 提交表单
 */
const submit = async () => {
  // 校验表单
  await formRef.value?.validate()
  // 注册
  await userStore.register(formData)
  // 跳转登录页
  await router.push({ name: 'login' })
}

/**
 * 跳转登录页
 */
const toLogin = () => {
  router.push({ name: 'login' })
}
</script>

<template>
  <auth-form-compose title="用户注册">
    <template #form>
      <!-- 表单 -->
      <el-form class="form" :model="formData" ref="formRef" :rules="rules">
        <el-form-item prop="username">
          <el-input v-model="formData.username" placeholder="用户名" />
        </el-form-item>
        <el-form-item prop="account">
          <el-input v-model="formData.account" placeholder="邮箱/手机号" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formData.password" type="password" show-password placeholder="密码" />
        </el-form-item>
        <el-form-item prop="password2">
          <el-input
            v-model="formData.password2"
            type="password"
            show-password
            placeholder="确认密码"
          />
        </el-form-item>
      </el-form>

      <!-- 注册按钮 -->
      <button class="submit-btn" @click="submit">注册</button>
    </template>

    <!-- 跳转注册 -->
    <template #bottom>
      <div @click="toLogin">已有账号？<span>立即登录</span></div>
    </template>
  </auth-form-compose>
</template>

<style scoped lang="scss">
.form {
  width: 90%;
  margin-left: 5%;

  .el-form-item {
    margin-bottom: 15px;
  }

  .el-input {
    height: 42px;

    :deep(.el-input__wrapper) {
      border-radius: 7px;
    }
  }
}

.submit-btn {
  width: 90%;
  margin-left: 5%;
  height: 40px;
  border: none;
  border-radius: 7px;
  outline: none;
  margin-top: 10px;
  font-size: 16px;
  color: white;
  background: #06448d;
}
</style>
