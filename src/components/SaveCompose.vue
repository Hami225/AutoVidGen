<script setup lang="ts">
import { applyPlugin } from 'jspdf-autotable'
import { jsPDF } from 'jspdf'
import '@/utils/SourceHanSansCN-Bold-bold'
import '@/utils/SourceHanSansCN-Normal-normal'

applyPlugin(jsPDF)

const props = defineProps<{
  content: string
}>()

function parseMarkdownTable(markdownTable: string) {
  const lines = markdownTable
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')

  // 查找分隔线行
  let separatorIndex = -1
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('|')) {
      const cells = lines[i]
        .split('|')
        .map((cell) => cell.trim())
        .filter((cell) => cell !== '')

      if (cells.every((cell) => /^-+$/.test(cell))) {
        separatorIndex = i
        break
      }
    }
  }

  if (separatorIndex === -1 || separatorIndex === 0) {
    throw new Error('无效的Markdown表格格式')
  }

  // 解析表头
  const headers = lines[separatorIndex - 1]
    .split('|')
    .map((cell) => cell.trim())
    .filter((cell) => cell !== '')

  // 解析数据行
  const data = lines.slice(separatorIndex + 1).map((row) =>
    row
      .split('|')
      .map((cell) => cell.trim())
      .filter((cell) => cell !== ''),
  )

  return { headers, data }
}

async function markdownTableToPDF() {
  try {
    const { headers, data } = parseMarkdownTable(props.content)
    console.log(headers, data)
    const doc = new jsPDF()

    doc.setFont('SourceHanSansCN-Normal')

    // 获取页面宽度（默认 A4 纸宽度为 210mm）
    const pageWidth = doc.internal.pageSize.getWidth()

    // 计算表格总宽度（需根据列宽累加或设置为固定值）
    const tableWidth = 160 // 示例：假设表格总宽度为 180mm

    // 计算水平居中起始位置
    const startX = (pageWidth - tableWidth) / 2

    doc.autoTable({
      startX: startX,
      head: [headers],
      body: data,
      theme: 'grid', // 带边框的样式
      styles: {
        font: 'SourceHanSansCN-Normal',
        fontStyle: 'normal',
        fontSize: 8,
        halign: 'center', // 全局水平居中
        valign: 'middle', // 全局垂直居中
      },
      headStyles: {
        fillColor: [22, 160, 133],
        halign: 'center', // 表头水平居中
        valign: 'middle', // 表头垂直居中
      }, // 表头颜色
      columnStyles: {
        // 按列索引设置宽度（示例：7列）
        0: { cellWidth: 13 }, // 镜号
        1: { cellWidth: 13 }, // 景别
        2: { cellWidth: 18 }, // 镜头角度
        3: { cellWidth: 13 }, // 时长
        4: { cellWidth: 60 }, // 画面描述
        5: { cellWidth: 40 }, // 字幕
        6: { cellWidth: 30 }, // 备注
      },
      margin: { top: 20 },
    })

    doc.save('generate.pdf')
    return true
  } catch (error) {
    console.error('转换失败:', (error as Error).message)
    return false
  }
}
</script>

<template>
  <div @click="markdownTableToPDF">
    <img src="../assets/images/saveWord.png" alt="" />
  </div>
</template>

<style scoped lang="scss"></style>
