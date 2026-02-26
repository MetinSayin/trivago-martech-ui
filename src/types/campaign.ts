export interface Campaign {
  id: number;
  name: string;
  platform: string;
  budget: number;
  clicks: number;
  status: 'ACTIVE' | 'PAUSED'; // Sadece bu iki değer gelebilir
}