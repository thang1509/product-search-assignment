import { useState, useEffect, useRef } from 'react';
import { Autocomplete } from './components/Autocomplete';
import { ProductCard } from './components/ProductCard';
import { fetchProducts } from './services/api';
import type { Product } from './types';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadProducts();
    }
  }, []);
  
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  // Filter products theo search query
  const filteredProducts = products.filter(product => {
    if (!searchQuery) return true;
    return product.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Loading state
  if (loading) {
    return (
      <div className="app">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Đang tải sản phẩm...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="app">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h2>Có lỗi xảy ra</h2>
          <p>{error}</p>
          <button onClick={loadProducts} className="retry-button">
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Tìm kiếm sản phẩm</h1>
          <div className="search-wrapper">
            <Autocomplete
              value={searchQuery}
              onChange={setSearchQuery}
              onSelect={setSearchQuery}
              placeholder="Tìm kiếm sản phẩm..."
            />
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h2>Không tìm thấy sản phẩm</h2>
              <p>
                {searchQuery
                  ? `Không có sản phẩm nào phù hợp với "${searchQuery}"`
                  : 'Không có sản phẩm nào'}
              </p>
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="clear-search-button">
                  Xóa tìm kiếm
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="results-info">
                <p>
                  {searchQuery ? (
                    <>Tìm thấy <strong>{filteredProducts.length}</strong> sản phẩm</>
                  ) : (
                    <>Hiển thị <strong>{filteredProducts.length}</strong> sản phẩm</>
                  )}
                </p>
              </div>
              
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Built with React + TypeScript | Data from{' '}
            <a href="https://fakestoreapi.com" target="_blank" rel="noopener noreferrer">
              FakeStore API
            </a>
            {' & '}
            <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer">
              DummyJSON
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
