<script setup lang="ts">
import { ref } from 'vue'
import { type FormData } from '@/components/GenerateFormCompose.vue'
import UpIcon from '@/components/icons/UpIcon.vue'
import { uploadFileApi } from '@/apis/model.ts'
import type { UploadFile } from 'element-plus/es/components/upload/src/upload'
import { ElMessage } from 'element-plus'

/**
 * 生成参数
 * @property {string} conversation_id - 会话id
 * @property {string} query - 生成的查询
 * @property {string} query - 用户的输入（选填）
 */
export interface GenerateParams extends Omit<FormData, 'files'> {
  documents?: {
    transfer_method: string
    upload_file_id: string
    type: string
  }[]
  conversation_id?: string
  query?: string
}

const props = defineProps<{
  loading: boolean
  checkForm: () => Promise<void>
  formData: FormData
}>()

const emit = defineEmits<{
  'update:loading': [loading: boolean]
  submit: [data: GenerateParams]
}>()

const input = ref<string>('')

/**
 * 提交表单
 */
const submit = async () => {
  // 开始加载
  emit('update:loading', true)
  try {
    // 检查表单格式
    await props.checkForm()
    // 检查输入
    if (!input.value) {
      ElMessage.error('请输入用户的输入')
      return
    }
    // 获取表单数据
    const { formData } = props
    // 文件id列表
    const fileIdsPromise = formData.files.map(async (file: UploadFile) => {
      // 上传文件
      const fileId = await uploadFileApi(file)
      return {
        type: 'document',
        transfer_method: 'local_file',
        upload_file_id: fileId,
      }
    })
    const fileIds = await Promise.all(fileIdsPromise)
    // 要发送的数据
    const data: GenerateParams = {
      subject: props.formData.subject,
      time: formData.time,
      use: formData.use,
      keywords: formData.keywords,
      creativity: formData.creativity,
      supplement: formData.supplement,
      style: formData.style,
      lens: formData.lens,
      documents: fileIds,
      query: input.value,
    }
    emit('submit', data)
    // 清空输入
    input.value = ''
  } finally {
    // 结束加载
    emit('update:loading', false)
  }
}
</script>

<template>
  <div class="inp-container flex-column flex-start" v-loading="loading">
    <el-input
      v-model="input"
      :autosize="{ minRows: 1, maxRows: 20 }"
      type="textarea"
      placeholder="输入【生成初稿】，我将立刻开始为您服务！"
    />
    <div class="button flex-row flex-center" @click="submit">
      <up-icon />
    </div>
  </div>
</template>

<style scoped lang="scss">
.inp-container {
  padding: 15px;
  width: 650px;
  min-height: 100px;
  max-height: 800px;
  background: rgb(255, 255, 255);
  border-radius: 24px;
  position: relative;

  :deep(.el-textarea) {
    width: 100%;

    .el-textarea__inner {
      font-size: 16px;
      background: transparent;
      border: none;
      outline: none;
      resize: none;
      box-shadow: none;
    }
  }

  .button {
    position: absolute;
    right: 7px;
    bottom: 7px;
    width: 32px;
    height: 32px;
    background: rgb(214 222 232);
    border-radius: 50%;

    svg {
      width: 16px;
      height: 16px;
      color: #fafafa;
    }
  }
}
</style>
