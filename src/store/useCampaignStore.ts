import { create } from 'zustand';
import axios from 'axios';
// 'type' anahtar kelimesini ekleyerek hatayı çözüyoruz
import type { Campaign } from '../types/campaign'; 

interface CampaignStore {
  campaigns: Campaign[];
  loading: boolean;
  fetchCampaigns: () => Promise<void>;
}

// <CampaignStore> ekleyerek 'set' parametresinin tipini otomatik tanımlıyoruz
export const useCampaignStore = create<CampaignStore>((set) => ({
  campaigns: [],
  loading: false,
  fetchCampaigns: async () => {
    set({ loading: true });
    try {
      const response = await axios.get('http://localhost:8080/api/campaigns');
      set({ campaigns: response.data, loading: false });
    } catch (error) {
      console.error("Veri çekme hatası:", error);
      set({ loading: false });
    }
  },
}));