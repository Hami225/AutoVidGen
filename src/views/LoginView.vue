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
  account: '',
  password: '',
})

/**
 * 表单验证规则
 */
const rules = reactive<FormRules<typeof formData>>({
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
})

/**
 * 提交表单
 */
const submit = async () => {
  // 校验表单
  await formRef.value?.validate()
  // 登录
  await userStore.login(formData)
  // 跳转首页
  await router.push({ name: 'home' })
}

/**
 * 跳转注册页
 */
const toRegister = () => {
  router.push({ name: 'register' })
}
</script>

<template>
  <auth-form-compose title="用户登录">
    <template #form>
      <!-- 表单 -->
      <el-form class="form" :model="formData" ref="formRef" :rules="rules">
        <el-form-item prop="account">
          <el-input v-model="formData.account" placeholder="输入邮箱/手机号" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formData.password"
            type="password"
            show-password
            placeholder="输入密码"
          />
        </el-form-item>
      </el-form>

      <!-- 忘记密码 -->
      <div class="forget-password">忘记密码？</div>

      <!-- 登录按钮 -->
      <button class="submit-btn" @click="submit">登录</button>
    </template>

    <!-- 跳转注册 -->
    <template #bottom>
      <div @click="toRegister">没有账号？<span>立即注册</span></div>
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

.forget-password {
  width: 90%;
  margin-left: 5%;
  text-align: right;
  font-size: 12px;
  color: #666666;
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
