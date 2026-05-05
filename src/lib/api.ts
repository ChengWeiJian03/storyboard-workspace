import { ofetch } from 'ofetch';
import axios from 'axios';

export const api = ofetch.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  retry: 1,
});

export const uploadClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});
