import React from 'react';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Product Catalog</h1>
        <p>Find the best products for your needs</p>
      </header>
      
      <main className="main-content">
        <section className="sidebar">
          <FilterBar />
        </section>
        
        <section className="content">
          <ProductList />
        </section>
      </main>
    </div>
  );
}

export default App;
