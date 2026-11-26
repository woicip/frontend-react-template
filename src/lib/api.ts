import { env } from '@/config/env';
import { LOGIN_ROUTE } from '@/constants/route';
import axios, { AxiosError } from 'axios';

export const api = axios.create({
  baseURL: env.API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(env.TOKEN_NAME);
  config.headers["Authorization"] = `Bearer ${token}`;
  return config
})

api.interceptors.response.use((response) => response, (error: AxiosError) => {
  if (error.message.includes("401")) {
    localStorage.removeItem(env.TOKEN_NAME);
    window.location.href = LOGIN_ROUTE;
  }

  return Promise.reject(error);
})
