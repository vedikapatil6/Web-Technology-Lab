import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
    { id: 2, name: 'Cotton T-Shirt', category: 'Clothing', price: 20, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
    { id: 3, name: 'Smart Watch', category: 'Electronics', price: 199, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
    { id: 4, name: 'Running Shoes', category: 'Footwear', price: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' },
    { id: 5, name: 'Denim Jeans', category: 'Clothing', price: 60, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80' },
    { id: 6, name: 'Bluetooth Speaker', category: 'Electronics', price: 45, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80' },
    { id: 7, name: 'Leather Boots', category: 'Footwear', price: 150, image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80' },
    { id: 8, name: 'Winter Jacket', category: 'Clothing', price: 85, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80' },
  ],
  filteredProducts: [],
  filters: {
    category: 'All',
    priceRange: 'All',
  },
};

// Initialize filteredProducts with all products
initialState.filteredProducts = initialState.products;

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      const { filterType, value } = action.payload;
      state.filters[filterType] = value;
      
      // Apply filters
      let tempProducts = state.products;

      // Filter by category
      if (state.filters.category !== 'All') {
        tempProducts = tempProducts.filter(product => product.category === state.filters.category);
      }

      // Filter by price range
      if (state.filters.priceRange !== 'All') {
        switch (state.filters.priceRange) {
          case 'Under $50':
            tempProducts = tempProducts.filter(product => product.price < 50);
            break;
          case '$50 - $100':
            tempProducts = tempProducts.filter(product => product.price >= 50 && product.price <= 100);
            break;
          case 'Over $100':
            tempProducts = tempProducts.filter(product => product.price > 100);
            break;
          default:
            break;
        }
      }

      state.filteredProducts = tempProducts;
    },
    resetFilters: (state) => {
      state.filters = {
        category: 'All',
        priceRange: 'All',
      };
      state.filteredProducts = state.products;
    }
  },
});

export const { setFilter, resetFilters } = productSlice.actions;
export default productSlice.reducer;
