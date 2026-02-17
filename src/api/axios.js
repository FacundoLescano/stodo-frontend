import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.stodo.site',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
