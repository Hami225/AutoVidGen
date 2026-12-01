import { http } from './index'
import type { UploadFile } from 'element-plus/es/components/upload/src/upload'

/**
 *  上传文件
 * @param file 文件
 */
export const uploadFileApi = (file: UploadFile) => {
  // 创建表单
  const formData = new FormData()
  // 添加文件
  formData.append('file', file.raw!)
  // 发送请求
  return http.post<null, string>('/model/upload_file', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}
