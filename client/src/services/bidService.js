import api from './api';

export const bidService = {
  placeBid: async (auctionId, amount) => {
    const response = await api.post('/bids', { auctionId, amount });
    return response.data;
  },

  getAuctionBids: async (auctionId) => {
    const response = await api.get(`/bids/${auctionId}`);
    return response.data;
  },

  getMyBids: async () => {
    const response = await api.get('/bids/my-bids');
    return response.data;
  },

  cancelBid: async (id) => {
    const response = await api.delete(`/bids/${id}`);
    return response.data;
  },
};
