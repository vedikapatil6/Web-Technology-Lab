import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter, resetFilters } from '../store/productSlice';

const FilterBar = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.products.filters);

  const handleCategoryChange = (e) => {
    dispatch(setFilter({ filterType: 'category', value: e.target.value }));
  };

  const handlePriceChange = (e) => {
    dispatch(setFilter({ filterType: 'priceRange', value: e.target.value }));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="category">Category:</label>
        <select id="category" value={filters.category} onChange={handleCategoryChange}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Footwear">Footwear</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priceRange">Price Range:</label>
        <select id="priceRange" value={filters.priceRange} onChange={handlePriceChange}>
          <option value="All">All Prices</option>
          <option value="Under $50">Under $50</option>
          <option value="$50 - $100">$50 - $100</option>
          <option value="Over $100">Over $100</option>
        </select>
      </div>

      <button className="reset-btn" onClick={handleReset}>
        Reset Filters
      </button>
    </div>
  );
};

export default FilterBar;
