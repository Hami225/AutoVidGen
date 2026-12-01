<script setup lang="ts">
import type { GenerateParams } from '@/components/GenerateFormCompose.vue'
import { ref } from 'vue'
import TableCompose from '@/components/TableCompose.vue'
import { ElMessage } from 'element-plus'
import CopyCompose from '@/components/CopyCompose.vue'
import SaveCompose from '@/components/SaveCompose.vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

// 定义的事件
const emit = defineEmits<{
  'update:loading': [loading: boolean]
}>()

// websocket实例
const ws = ref<WebSocket>()
// 消息列表
const messages = ref<Message[]>([])

// 最新会话id
const conversationId = ref<string>('')

/**
 * 添加用户消息
 * @param query 用户输入
 */
const appendUserMessage = ({ query }: GenerateParams) => {
  messages.value.push({
    role: 'user',
    content: query,
  })
}

/**
 * 开始生成结果
 * @param data 数据
 */
const generate = async (data: GenerateParams) => {
  // 添加用户消息
  appendUserMessage(data)

  // 创建websocket实例
  ws.value = new WebSocket(`${import.meta.env.VITE_API_BASE_WS_URL}/model/generate`)
  ws.value.onopen = () => {
    // 开启加载
    emit('update:loading', true)
    messages.value.push({
      role: 'assistant',
      content: '',
    })
    ws.value?.send(
      JSON.stringify({
        data,
        conversation_id: conversationId.value,
        query: data.query,
      }),
    )
  }
  ws.value.onmessage = (event) => {
    const { text, msg, conversation_id } = JSON.parse(event.data)
    if (msg) {
      ElMessage.error(msg)
      ws.value?.close()
      ws.value = undefined
    }
    if (text) {
      messages.value[messages.value.length - 1].content += text
    }
    if (conversation_id) {
      conversationId.value = conversation_id
      console.log("conversationId", conversationId.value)
    }
  }
  ws.value.onclose = () => {
    console.log('WebSocket closed')
    ws.value = undefined
    // 关闭加载
    emit('update:loading', false)
    console.log(messages.value[messages.value.length - 1].content)
    return
  }
  ws.value.onerror = (event) => {
    console.error(event)
    ElMessage.error('生成异常')
  }
}

defineExpose({ generate })
</script>

<template>
  <div class="empty-container flex-column flex-center" v-if="messages.length === 0">
    <div class="title flex-row flex-center">
      <img src="@/assets/images/logo.png" alt="" />
      <span>尊敬的总导演您好，我是您的助理丁小星！</span>
    </div>
    <div class="subject-title">
      我可以根据您的视频用途、创意描述等帮您生成各种视频脚本，请把您的任务交给我吧~
    </div>
  </div>
  <div class="container flex-row flex-center" v-else>
    <div class="card">
      <ul class="infinite-list flex-column" style="overflow: auto">
        <el-scrollbar height="600px">
          <li
            v-for="(item, index) in messages"
            :key="index"
            class="infinite-list-item flex-column flex-start"
            :class="{
              'flex-start': item.role === 'assistant',
              'flex-end': item.role === 'user',
            }"
          >
            <div class="content flex-row" v-if="item.role === 'user'">
              <p class="user-item">{{ item.content }}</p>
              <img src="@/assets/images/user_avatar.png" alt="" />
            </div>
            <div class="content flex-row" v-else>
              <img src="@/assets/images/assistant_avatar.png" alt="" />
              <table-compose class="assistant-item" :content="item.content" />
            </div>

            <div class="button flex-row">
              <copy-compose :content="item.content" />
              <save-compose :content="item.content" />
            </div>
          </li>
        </el-scrollbar>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.empty-container {
  width: 100%;
  gap: 10px;


  .title {
    font-size: 28px;
    font-weight: 500;

    img {
      width: 50px;
      height: 50px;
      margin-right: 15px;
    }
  }

  .subject-title {
    font-size: 18px;
    color: #404040;
    margin-bottom: 15px;
  }
}

.container {
  width: 100%;
  height: 100%;

  .card {
    width: 900px;
    height: 700px;
    border-radius: 15px;
    background: transparent;
    position: relative;
  }

  .infinite-list {
    max-height: 700px;
    padding: 20px 30px;
    gap: 50px;

    .el-scrollbar {
      padding-right: 20px;
    }


    .infinite-list-item {
      width: 100%;
      gap: 20px;

      .content {
        gap: 10px;


        img {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center;
        }

        .assistant-item {
          width: 100%;
        }

        .user-item {
          padding: 8px 20px;
          background: rgb(214, 225, 234);
          border-radius: 15px;
        }
      }

      :deep(.button) {
        padding: 0 35px;

        div {
          cursor: pointer;
          width: 25px;
          height: 25px;

          svg {
            width: 20px;
            height: 20px;
          }

          img {
            width: 18px;
            height: auto;
          }
        }
      }
    }
  }
}
</style>
