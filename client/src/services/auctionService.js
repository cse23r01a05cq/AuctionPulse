import api from './api';

export const auctionService = {
  getAuctions: async (params = {}) => {
    const response = await api.get('/auctions', { params });
    return response.data;
  },

  getAuctionById: async (id) => {
    const response = await api.get(`/auctions/${id}`);
    return response.data;
  },

  createAuction: async (auctionData) => {
    const response = await api.post('/auctions', auctionData);
    return response.data;
  },

  updateAuction: async (id, auctionData) => {
    const response = await api.put(`/auctions/${id}`, auctionData);
    return response.data;
  },

  deleteAuction: async (id) => {
    const response = await api.delete(`/auctions/${id}`);
    return response.data;
  },

  getMyAuctions: async () => {
    const response = await api.get('/auctions/my-auctions');
    return response.data;
  },
};
