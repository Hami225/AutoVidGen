<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import UnfoldIcon from '@/components/icons/UnfoldIcon.vue'
import PackUpIcon from '@/components/icons/PackUpIcon.vue'
import {
  ElButton,
  type FormInstance,
  type FormRules,
  genFileId,
  type UploadProps,
  type UploadRawFile,
} from 'element-plus'
import type { UploadFile, UploadInstance } from 'element-plus/es/components/upload/src/upload'
import ResetPasswordCompose from '@/components/ResetPasswordCompose.vue'

/**
 * 表单数据
 * @property {string} subject - 视频标题（必填）
 * @property {number} time - 视频时长（必填）
 * @property {string} use - 视频用途（必填）
 * @property {string} keywords - 视频关键词（必填）
 * @property {string} creativity - 视频创意描述（必填）
 * @property {string} supplement - 视频补充说明（必填）
 * @property {string} style - 视频风格（必填）
 * @property {string} lens - 镜头数量（必填）
 * @property {UploadRawFile[]} documents - 视频相关文件（必填）
 *
 */
interface FormData {
  subject: string
  time: string
  use: string
  keywords: string
  creativity: string
  supplement: string
  style: string
  lens: string
  files: UploadFile[]
}

const props = defineProps<{
  loading: boolean
}>()

// 定义事件
const emit = defineEmits<{
  'update:data': [data: FormData]
}>()

// 侧边栏是否展开
const isUnfold = ref(true)

// 上传按钮实例
const upload = ref<UploadInstance>()

// 重置密码弹窗组件实例
const resetPasswordCompose = ref<typeof ResetPasswordCompose>()

// 表单数据
const formData = reactive<FormData>({
  subject: '展示镇江',
  time: '4',
  use: '社会宣传',
  keywords: '展示镇江',
  creativity: '展示镇江',
  supplement: '展示锅盖面美食',
  style: '宣传片',
  lens: '4',
  files: [],
})

// 表单实例
const formInstance = ref<FormInstance>()
// 校验规则
const rules = reactive<FormRules<FormData>>({
  subject: [{ required: true, message: '必须输入视频标题', trigger: 'blur' }],
  time: [{ required: true, message: '必须输入视频时常', trigger: 'blur' }],
  use: [{ required: true, message: '必须选择视频用途', trigger: 'blur' }],
  keywords: [{ required: true, message: '必须填写视频关键词', trigger: 'blur' }],
  creativity: [{ required: true, message: '必须填写视频创意', trigger: 'blur' }],
  supplement: [{ required: true, message: '必须填写视频补充说明', trigger: 'blur' }],
  lens: [{ required: true, message: '必须填写镜头数量', trigger: 'blur' }],
  style: [{ required: true, message: '必须选择视频类型', trigger: 'blur' }],
  files: [
    {required: true,
      validator: (rule, value, callback) => {
        if (value?.length > 0) {
          callback()
        } else {
          callback(new Error('必须上传文件'))
        }
      },
      trigger: 'change', // 建议改为 change 事件更合理
    },
  ],
})

// 视频用途选项
const videoPurposeOptions = [
  { label: '商务', value: '商务' },
  { label: '文娱', value: '文娱' },
  { label: '社会宣传', value: '社会宣传' },
  { label: '参评参赛', value: '参评参赛' },
  { label: '自有用途', value: '自有用途' },
]

// 视频风格选项
const videoStyleOptions = [
  { label: '宣传片', value: '宣传片' },
  { label: '纪录片', value: '纪录片' },
  { label: '微电影', value: '微电影' },
  { label: '动画', value: '动画' },
  { label: 'TVC广告', value: 'TVC广告' },
  { label: '产品寄拍', value: '产品寄拍' },
  { label: '婚纱跟拍', value: '婚纱跟拍' },
  { label: '短视频', value: '短视频' },
  { label: '活动跟拍', value: '活动跟拍' },
  { label: 'MV', value: 'MV' },
]

/**
 * 切换侧边栏展开状态
 */
const toggleSidebar = () => {
  isUnfold.value = !isUnfold.value
}

/**
 * 替换上传文件
 */
const uploadHandleExceed: UploadProps['onExceed'] = (files) => {
  upload.value?.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  upload.value!.handleStart(file)
}

/**
 * 检查表单
 */
const checkForm = async () => {
  await formInstance.value?.validate()
}

/**
 * 打开重置密码弹窗
 */
const openResetPasswordCompose = () => {
  resetPasswordCompose.value?.openDialog()
}

watch(
  () => formData,
  () => {
    // 触发生成事件
    emit('update:data', { ...formData })
  },
  { deep: true },
)

defineExpose({ checkForm, formData })
</script>

<template>
  <!-- 侧边栏容器 -->
  <div
    class="container flex-column flex-start-center"
    :style="{ width: isUnfold ? '280px' : '55px' }"
    v-loading="props.loading"
  >
    <!-- 侧边栏头部 -->
    <div
      class="header flex-row"
      :class="{
        'flex-between': isUnfold,
        'flex-center': !isUnfold,
      }"
      :style="{ padding: isUnfold ? '20px 20px' : '20px 10px' }"
      @click="toggleSidebar"
    >
      <!-- 标题 -->
      <img v-if="isUnfold" src="@/assets/images/logo.png" alt="" />
      <h1 v-if="isUnfold">视频脚本生成</h1>
      <!-- 侧边栏折叠按钮 -->
      <component :is="isUnfold ? UnfoldIcon : PackUpIcon" class="toggle-icon" />
    </div>

    <!-- 表单 -->
    <el-form
      v-show="isUnfold"
      :model="formData"
      class="form-container"
      :rules="rules"
      ref="formInstance"
    >
      <!-- 视频标题 -->
      <el-form-item label="标题" prop="subject">
        <el-input v-model="formData.subject" placeholder="视频标题" clearable size="default" />
      </el-form-item>
      <!-- 视频时长 -->
      <el-form-item label="时长" prop="time">
        <el-input
          v-model="formData.time"
          placeholder="视频时长(秒)"
          clearable
          size="default"
          :formatter="(value: string) => value.replace(/[^0-9]/g, '')"
        />
      </el-form-item>
      <!-- 视频用途 -->
      <el-form-item  label="用途" prop="use">
        <el-select v-model="formData.use" placeholder="视频用途" size="default">
          <el-option
            v-for="item in videoPurposeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <!-- 视频关键词 -->
      <el-form-item label="关键词" prop="keywords">
        <el-input
          v-model="formData.keywords"
          placeholder="视频关键词"
          clearable
          size="default"
          :maxlength="48"
        />
      </el-form-item>
      <!-- 创意描述 -->
      <el-form-item label="创意" prop="creativity">
        <el-input
          v-model="formData.creativity"
          placeholder="创意描述"
          clearable
          autosize
          type="textarea"
          show-word-limit
          :maxlength="200"
        />
      </el-form-item>
      <!-- 补充 -->
      <el-form-item label="补充" prop="supplement">
        <el-input
          v-model="formData.supplement"
          placeholder="补充"
          clearable
          autosize
          type="textarea"
          show-word-limit
          :maxlength="300"
        />
      </el-form-item>
      <!-- 视频风格 -->
      <el-form-item  label="风格" prop="style">
        <el-select v-model="formData.style" placeholder="视频类型" size="default">
          <el-option
            v-for="item in videoStyleOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <!-- 镜头数量 -->
      <el-form-item label="镜头数" prop="lens">
        <el-input
          v-model="formData.lens"
          placeholder="镜头数量"
          clearable
          size="default"
          :formatter="(value: string) => value.replace(/[^0-9]/g, '')"
        />
      </el-form-item>
      <!-- 上传的文件 -->
      <el-form-item label="文件" prop="files">
        <el-upload
          ref="upload"
          class="select-file"
          v-model:file-list="formData.files"
          action=""
          multiple
          :auto-upload="false"
          :limit="3"
          :on-exceed="uploadHandleExceed"
        >
          <el-button plain>上传文件</el-button>
          <template #tip></template>
        </el-upload>
      </el-form-item>
    </el-form>
    <!-- 占位 -->
    <div style="flex: 1"></div>
    <!-- 个人中心 -->
    <el-popover placement="right" :width="200" trigger="click">
      <template #reference>
        <div
          class="personal-center flex-row"
          :class="{
            'flex-start-center': isUnfold,
            'flex-center': !isUnfold,
          }"
          :style="{
            padding: isUnfold ? '18px' : '18px 0',
          }"
        >
          <img src="@/assets/images/avatar.png" alt="" />
          <span v-show="isUnfold">个人信息</span>
        </div>
      </template>
      <el-button style="width: 100%" @click="openResetPasswordCompose">重置密码</el-button>
    </el-popover>
    <reset-password-compose ref="resetPasswordCompose" />
  </div>
</template>

<style scoped lang="scss">
.container {
  --transition-time: 0.3s;
  transition: width var(--transition-time) ease;
  background: #f9fbff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  height: 100%;
  overflow: hidden;

  .header {
    width: 100%;
    cursor: pointer;
    transition: padding var(--transition-time) ease;

    h1 {
      font-size: 20px;
      font-weight: bold;
    }
    img {
      width: 40px;
      height: 40px;
    }
    .toggle-icon {
      width: 35px;
      height: 35px;
      transition: transform var(--transition-time) ease;

      &:hover {
        transform: scale(1.1);
      }
    }
  }

  .form-container {
    width: 100%;
    padding: 0 20px;
    opacity: 1;
    transition: opacity var(--transition-time) ease;
    overflow: hidden;

    .select-file {
      width: 100%;

      :deep(.el-upload),
      button {
        width: 100%;
      }
    }
  }

  .user-input {
    width: calc(100% - 40px);
  }

  .submit {
    width: 100%;
    padding: 0 20px;
    margin-top: 10px;

    button {
      width: 100%;
    }
  }

  .personal-center {
    width: 100%;
    gap: 8px;

    img {
      width: 30px;
      height: 30px;
    }

    span {
      font-size: 14px;
      color: rgb(82 82 82);
    }
  }
}
</style>
