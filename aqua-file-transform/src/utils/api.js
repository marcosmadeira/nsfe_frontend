import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const compareSPEDFiles = async (formData) => {
  return await api.post('/compare-sped/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const fixSPEDFile = async (formData) => {
  return await api.post('/fix-sped/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};