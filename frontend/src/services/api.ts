import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const roomApi = {
  getAll: () => api.get('/rooms').then(res => res.data),
  create: (room: any) => api.post('/rooms', room).then(res => res.data),
  delete: (id: string) => api.delete(`/rooms/${id}`).then(res => res.data),
};

export const deviceApi = {
  getAll: () => api.get('/devices').then(res => res.data),
  getByRoom: (roomId: string) => api.get(`/devices/room/${roomId}`).then(res => res.data),
  create: (device: any) => api.post('/devices', device).then(res => res.data),
  updateState: (id: string, status: string) => api.put(`/devices/${id}/state?status=${status}`).then(res => res.data),
  delete: (id: string) => api.delete(`/devices/${id}`).then(res => res.data),
};

export const automationApi = {
  getAll: () => api.get('/automations').then(res => res.data),
};

export const logApi = {
  getAll: () => api.get('/logs').then(res => res.data),
};

export default api;
