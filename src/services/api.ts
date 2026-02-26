import axios from 'axios';

// Backend (Spring Boot) adresimiz
const API_URL = 'http://localhost:8080/api/campaigns';

export const fetchCampaigns = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Veri çekilirken hata oluştu:", error);
    throw error;
  }
};