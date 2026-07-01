import axios from 'axios';

const API_BASE = 'https://ai-startup-validator-8wcy.onrender.com/api/v1';

export const validateIdea = async (idea, sector) => {
  const { data } = await axios.post(`${API_BASE}/validate`, { idea, sector });
  return data;
};

export const getHistory = async () => {
  const { data } = await axios.get(`${API_BASE}/history`);
  return data;
};
