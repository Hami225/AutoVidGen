import { http } from './index'

/**
 * 用户信息
 * @param {number} id 用户id
 * @param {string} account 账号
 * @param {string} username 用户名
 */
export interface UserInfo {
  id: number
  account: string
  username: string
}

/**
 * 登录参数
 * @param {string} account 账号
 * @param {string} password 密码
 */
export interface LoginParams {
  account: string
  password: string
}

/**
 * 登录结果
 * @param {string} token token
 * @param {string} username 用户名
 */
export interface LoginResult {
  token: string
  username: string
}

/**
 * 注册参数
 * @param {string} account 账号
 * @param {string} password 密码
 * @param {string} username 用户名
 */
export interface RegisterParams {
  account: string
  password: string
  username: string
}

/**
 * 注册结果
 * @param {number} id 用户id
 * @param {string} account 账号
 * @param {string} username 用户名
 */
export interface RegisterResult {
  id: number
  account: string
  username: string
}

/**
 * 修改密码参数
 */
export type UpdatePasswordParams = string

/**
 * 修改密码结果
 */
export type UpdatePasswordResult = null

/**
 * 注册
 * @param data 注册参数
 */
export const registerApi = async (data: RegisterParams) => {
  return http.post<null, RegisterResult>('/user/register', data)
}

/**
 * 登录
 * @param data 登录参数
 */
export const loginApi = async (data: LoginParams) => {
  return http.post<null, LoginResult>('/user/login', data)
}

/**
 * 获取用户信息
 */
export const getUserInfoApi = async () => {
  return http.get<null, UserInfo>('/user/info')
}

/**
 * 修改密码
 * @param data 修改密码参数
 */
export const updatePasswordApi = async (data: UpdatePasswordParams) => {
  return http.post<null, UpdatePasswordResult>('/user/reset_password', data)
}
