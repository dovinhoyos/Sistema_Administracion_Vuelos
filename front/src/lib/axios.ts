import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3333/dorado',
  withCredentials: true, // 👈 asegura que cookies viajen
})

export default api
