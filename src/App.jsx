import React, { useState } from 'react';
import { ProductProvider } from './context/ProductContext';
import CoverPage from './pages/CoverPage';
import Dashboard from './pages/Dashboard';
import AddProduct from './pages/AddProduct';
import ProductList from './pages/ProductList';
import EditProduct from './pages/EditProduct';

function App() {
  const [currentPage, setCurrentPage] = useState('cover');
  const [editingProductId, setEditingProductId] = useState(null);

  const handleNavigation = (page, productId = null) => {
    setCurrentPage(page);
    if (productId) {
      setEditingProductId(productId);
    }
  };

  return (
    <ProductProvider>
      <div className="min-h-screen bg-gray-50">
        {currentPage === 'cover' && (
          <CoverPage onEnter={() => handleNavigation('dashboard')} />
        )}
        {currentPage === 'dashboard' && (
          <Dashboard 
            onNavigate={handleNavigation}
          />
        )}
        {currentPage === 'add' && (
          <AddProduct onNavigate={handleNavigation} />
        )}
        {currentPage === 'list' && (
          <ProductList onNavigate={handleNavigation} />
        )}
        {currentPage === 'edit' && (
          <EditProduct 
            productId={editingProductId}
            onNavigate={handleNavigation}
          />
        )}
      </div>
    </ProductProvider>
  );
}

export default App;
