<script setup lang="ts">
// 剪切板
import useClipboard from 'vue-clipboard3'
import { ElMessage } from 'element-plus'

const { toClipboard } = useClipboard()

const props = defineProps<{
  content: string
}>()
/**
 * 复制
 */
const handleCopy = async () => {
  try {
    await toClipboard(props.content)
    ElMessage.success('复制成功')
  } catch (e: unknown) {
    ElMessage.success('复制失败，请手动复制')
    console.log(e)
  }
}
</script>

<template>
  <div @click="handleCopy">
    <img src="../assets/images/copy.svg" alt="" />
  </div>
</template>

<style scoped lang="scss"></style>
