// Accepted coin denominations in USD
export const COINS = [0.25, 0.5, 1.0, 2.0];

// Mock API - simulates fetching initial products
export const mockAPI = {
  getProducts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            name: "Coke",
            price: 1.5,
            quantity: 10,
            image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200&h=200&fit=crop"
          },
          {
            id: 2,
            name: "Pepsi",
            price: 1.5,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=200&h=200&fit=crop"
          },
          {
            id: 3,
            name: "Water",
            price: 1.0,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=200&fit=crop"
          },
          {
            id: 4,
            name: "Chips",
            price: 2.0,
            quantity: 12,
            image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&h=200&fit=crop"
          },
          {
            id: 5,
            name: "Candy Bar",
            price: 1.75,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=200&h=200&fit=crop"
          },
          {
            id: 6,
            name: "Cookies",
            price: 2.25,
            quantity: 7,
            image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop"
          },
        ]);
      }, 500);
    });
  },
};
