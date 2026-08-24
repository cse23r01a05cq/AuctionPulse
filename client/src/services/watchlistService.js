import api from './api';

export const watchlistService = {
  getWatchlist: async () => {
    const response = await api.get('/watchlist');
    return response.data;
  },

  addToWatchlist: async (auctionId) => {
    const response = await api.post(`/watchlist/${auctionId}`);
    return response.data;
  },

  removeFromWatchlist: async (auctionId) => {
    const response = await api.delete(`/watchlist/${auctionId}`);
    return response.data;
  },
};
