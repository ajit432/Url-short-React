import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api/v1';

export const shortenUrl = (originalUrl) => {
  return axios.post(`${API_BASE}/url/shorten`, { originalUrl });
};

export const listUrls = () => {
  return axios.get(`${API_BASE}/url/list`);
};
