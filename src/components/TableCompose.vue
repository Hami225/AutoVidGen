<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  content: string
}>()

const headerWidthMap = new Map([
  ['镜号', '60px'],
  ['景别', '60px'],
  ['镜头角度', '80px'],
  ['时长', '60px'],
  ['画面描述', '160px'],
  ['字幕', '160px'],
  ['备注', '120px'],
])

const headers = ref<string[]>([])
const tableData = ref<{ [key: string]: string }[]>([])

/**
 * 将markdown表格转换为对象
 * @param content markdown表格内容
 */
const markdownToTable = (content: string) => {
  const rows = content.split('\n')
  const header = rows[0]
    .split('|')
    .map((item) => item.trim())
    .filter((item) => item)
  const data = rows.slice(2).map((row) => {
    return row
      .split('|')
      .map((item) => item.trim())
      .filter((item) => item)
  })
  return {
    header,
    data,
  }
}

watch(
  () => props.content,
  () => {
    const { header, data } = markdownToTable(props.content)
    const result = data.map((item) => {
      return header.reduce(
        (prev, curr, index) => {
          prev[curr] = item[index]
          return prev
        },
        {} as Record<string, string>,
      )
    })
    headers.value = header
    tableData.value = result
    console.log(header, tableData)
  },
)
</script>

<template>
  <el-table v-show="content" :data="tableData" style="min-width: 90%">
    <el-table-column
      v-for="(item, index) in headers"
      :key="index"
      :prop="item"
      :label="item"
      :width="headerWidthMap.get(item)"
      align="center"
    />
  </el-table>
</template>

<style scoped lang="scss">
.el-table {
  font-size: 13px;
  border-radius: 20px;
  overflow: hidden;
}
</style>
