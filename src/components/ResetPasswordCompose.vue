<script setup lang="ts">
import { ref } from 'vue'
import { updatePasswordApi } from '@/apis/user.ts'
import { ElMessage } from 'element-plus'

const centerDialogVisible = ref(false)

const input = ref('')

const openDialog = () => {
  centerDialogVisible.value = true
}

const closeDialog = () => {
  centerDialogVisible.value = false
}

const submit = async () => {
  await updatePasswordApi(input.value)
  input.value = ''
  ElMessage.success("密码修改成功")
  closeDialog()
}

defineExpose({
  openDialog,
  closeDialog,
})
</script>

<template>
  <el-dialog v-model="centerDialogVisible" title="重置密码" width="400" align-center>
    <el-input v-model="input" type="password" placeholder="请输入新密码" show-password clearable />

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="centerDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss"></style>
