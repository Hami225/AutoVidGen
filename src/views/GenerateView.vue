<script setup lang="ts">
import GenerateFormCompose, { type FormData } from '@/components/GenerateFormCompose.vue'
import GenerateResultCompose from '@/components/GenerateResultCompose.vue'
import { ref } from 'vue'
import QueryInputConpose, { type GenerateParams } from '@/components/QueryInputConpose.vue'

// 组件引用
const formComposeRef = ref<InstanceType<typeof GenerateFormCompose> | null>(null)
const resultComposeRef = ref<InstanceType<typeof GenerateResultCompose> | null>(null)

// 加载状态
const loading = ref<boolean>(false)

// 表单数据
const formData = ref<FormData>()

/**
 * 检查表单
 */
const checkForm = async () => {
  if (formComposeRef.value) {
    await formComposeRef.value.checkForm()
  }
}

/**
 * 提交
 */
const submit = async (data: GenerateParams) => {
  resultComposeRef.value?.generate(data)
}
</script>

<template>
  <el-container>
    <el-aside>
      <generate-form-compose ref="formComposeRef" v-model:data="formData"  />
    </el-aside>
    <el-container>
      <el-main>
        <div class="main flex-column flex-center">
          <generate-result-compose ref="resultComposeRef" v-model:loading="loading" />
          <query-input-conpose
            v-model:loading="loading"
            :check-form="checkForm"
            :form-data="formData"
            @submit="submit"
          />
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped lang="scss">
.el-container {
  width: 100%;
  height: 100%;
  background: #eaf2ff;

  .el-aside {
    width: auto;
  }

  .el-main {
    padding-left: 0;

    .main {
      width: 100%;
      height: 100%;
      gap: 10px;
    }
  }
}
</style>
