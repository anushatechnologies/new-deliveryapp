import { apiClient } from './apiClient';

export const payoutService = {
  // ─── Weekly Generation ─────────────────────────────────────────────────────
  generateWeekly: async () => {
    const res = await apiClient.post('/api/payouts/generate-weekly');
    return res.data;
  },

  // ─── List-based Queries ────────────────────────────────────────────────────
  getPayoutsByDeliveryPerson: async (deliveryPersonId: number) => {
    const res = await apiClient.get(`/api/payouts/delivery-person/${deliveryPersonId}`);
    return res.data;
  },
  getRecentPayouts: async (deliveryPersonId: number, limit: number = 5) => {
    const res = await apiClient.get(`/api/payouts/delivery-person/${deliveryPersonId}/recent?limit=${limit}`);
    return res.data;
  },
  getPendingPayouts: async () => {
    const res = await apiClient.get('/api/payouts/pending');
    return res.data;
  },
  getAllPayouts: async () => {
    const res = await apiClient.get('/api/payouts');
    return res.data;
  },

  // ─── Single Payout lookup & actions ────────────────────────────────────────
  getPayoutById: async (id: number) => {
    const res = await apiClient.get(`/api/payouts/${id}`);
    return res.data;
  },
  processPayout: async (id: number, data: { transactionId: string, paymentMethod: string, adminId: number }) => {
    const res = await apiClient.post(`/api/payouts/${id}/process`, data);
    return res.data;
  },
  failPayout: async (id: number, data: { remarks: string, adminId: number }) => {
    const res = await apiClient.post(`/api/payouts/${id}/fail`, data);
    return res.data;
  },
  cancelPayout: async (id: number, data: { remarks: string, adminId: number }) => {
    const res = await apiClient.post(`/api/payouts/${id}/cancel`, data);
    return res.data;
  },
  retryPayout: async (id: number) => {
    const res = await apiClient.post(`/api/payouts/${id}/retry`);
    return res.data;
  },

  // ─── Statistics ────────────────────────────────────────────────────────────
  getStatistics: async () => {
    const res = await apiClient.get('/api/payouts/statistics');
    return res.data;
  },
  getTotalPaid: async (deliveryPersonId: number) => {
    const res = await apiClient.get(`/api/payouts/delivery-person/${deliveryPersonId}/total-paid`);
    return res.data;
  }
};
