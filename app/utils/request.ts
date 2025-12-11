import { useFetch } from '#app'
// 接口请求地址
const baseURL = 'http://localhost:3000/'
// 服务端请求
export async function useApiFetch(url: string, opts: any) {
  // 请求配置
  const defaultOptions: any = {
    baseURL: baseURL,
    headers: {
      "Content-Type": "application/json",
      "token": ''
    } as any,
  }
  // 传参判断 get请求传参放到params里，post请求传参放到data里
  if (opts.method == 'get') {
    defaultOptions.params = Object.assign({ ...opts.data })
  } else {
    defaultOptions.data = opts.data
  }
  console.log("请求参数", defaultOptions, opts)
  // 发送请求
  const res: any = await useFetch(url, { ...defaultOptions, ...opts } as any)
  console.log('res', res)
  return res.data
}