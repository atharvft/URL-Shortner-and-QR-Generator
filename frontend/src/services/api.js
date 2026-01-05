import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const shortenUrl = async (originalUrl) => {
    const response = await axios.post(`${API_BASE_URL}/shorten`, { originalUrl });
    return response.data;
};

export const getAnalytics = async (shortCode) => {
    const response = await axios.get(`${API_BASE_URL}/analytics/${shortCode}`);
    return response.data;
};
