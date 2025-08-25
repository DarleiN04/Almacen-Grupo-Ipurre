import axios from 'axios';
export const API_BASE = 'http://localhost:4000/api';
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});
