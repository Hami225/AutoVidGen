<script setup lang="ts">
// 父组件参数
const props = defineProps<{
  title: string
}>()
</script>

<template>
  <div class="container flex-row flex-end-center">
    <div class="container-inner">
      <!-- 头部 -->
      <div class="header flex-column flex-center">
        <h1 class="title">{{ props.title }}</h1>
      </div>

      <!-- 表单 -->
      <slot name="form"></slot>

      <!-- 跳转 -->
      <div class="link">
        <slot name="bottom"></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  background: url('@/assets/images/background.jpg') no-repeat center center;
  background-size: cover;
}

.container-inner {
  width: 350px;
  background: #ffffff;
  display: flex;
  border: 1px solid #ccc;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 6px;
  margin-right: 200px;
}

.header {
  top: 50px;
  width: 100%;
  height: 58px;

  .title {
    margin-top: 10px;
    font-size: 20px;
    font-weight: 600; /* 设置为较粗的字体 */
    color: #06448d;
  }

  .sub-title {
    margin-top: 5px;
    font-size: 14px;
  }
}

:deep(.el-divider__text) {
  font-size: 12px;
  color: #666666;
}

:deep(.link) {
  width: 100%;
  text-align: center;
  font-size: 14px;
  color: #666666;
  margin: 20px 0;

  span {

    cursor: pointer;
  }
}
</style>
