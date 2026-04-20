import axios from 'axios'

const http = axios.create({
  baseURL: 'http://localhost:18080/api',
  timeout: 10000,
})

http.interceptors.response.use(
  (res) => {
    if (res.data.code !== 200) {
      return Promise.reject(new Error(res.data.message || '请求失败'))
    }
    return res.data
  },
  (error) => {
    alert(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default http
