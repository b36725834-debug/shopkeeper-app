import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';

const ProductList = ({ onNavigate }) => {
  const { products, calculateProfit, calculateProfitPercentage, deleteProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];

    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.productName.localeCompare(b.productName));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.productName.localeCompare(a.productName));
        break;
      case 'profit-high':
        sorted.sort((a, b) => {
          const profitA = calculateProfit(a.costPrice, a.sellingPrice);
          const profitB = calculateProfit(b.costPrice, b.sellingPrice);
          return profitB - profitA;
        });
        break;
      case 'profit-low':
        sorted.sort((a, b) => {
          const profitA = calculateProfit(a.costPrice, a.sellingPrice);
          const profitB = calculateProfit(b.costPrice, b.sellingPrice);
          return profitA - profitB;
        });
        break;
      default:
        break;
    }

    return sorted;
  }, [filteredProducts, sortBy, calculateProfit]);

  const handleDelete = (id) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-2xl hover:scale-125 transition"
          >
            ←
          </button>
          <h1 className="text-3xl font-bold">All Products</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Search */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                🔍 Search by Product Name
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Enter product name..."
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                📊 Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="name-asc">A to Z</option>
                <option value="name-desc">Z to A</option>
                <option value="profit-high">Highest Profit</option>
                <option value="profit-low">Lowest Profit</option>
              </select>
            </div>
          </div>

          {/* Add Product Button */}
          <button
            onClick={() => onNavigate('add')}
            className="mt-6 w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow transition transform hover:scale-105 active:scale-95"
          >
            + Add New Product
          </button>
        </div>

        {/* Results Count */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-700 font-semibold">
            📦 {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Products Grid/List */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map(product => {
              const profit = calculateProfit(product.costPrice, product.sellingPrice);
              const profitPercentage = calculateProfitPercentage(
                product.costPrice,
                product.sellingPrice
              );

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105"
                >
                  {/* Product Image */}
                  {product.productImage ? (
                    <img
                      src={product.productImage}
                      alt={product.productName}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <span className="text-4xl">📦</span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Product Name */}
                    <h3 className="text-lg font-bold text-gray-800 truncate">
                      {product.productName}
                    </h3>

                    {/* Prices */}
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="bg-blue-50 p-2 rounded">
                        <p className="text-gray-600 text-xs">Cost</p>
                        <p className="font-bold text-blue-600">₹{product.costPrice.toFixed(2)}</p>
                      </div>
                      <div className="bg-green-50 p-2 rounded">
                        <p className="text-gray-600 text-xs">Sell</p>
                        <p className="font-bold text-green-600">₹{product.sellingPrice.toFixed(2)}</p>
                      </div>
                      <div className="bg-orange-50 p-2 rounded">
                        <p className="text-gray-600 text-xs">Coll.</p>
                        <p className="font-bold text-orange-600">₹{product.collectionCostPrice.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Collection Type */}
                    <div className="text-sm">
                      <p className="text-gray-600">Collection Type:</p>
                      <p className="font-semibold text-gray-800 bg-gray-100 px-2 py-1 rounded inline-block">
                        {product.collectionType}
                      </p>
                    </div>

                    {/* Profit */}
                    <div className={`p-3 rounded-lg text-center ${
                      profit >= 0
                        ? 'bg-green-50 border-2 border-green-200'
                        : 'bg-red-50 border-2 border-red-200'
                    }`}>
                      <p className="text-gray-600 text-xs font-semibold">Profit</p>
                      <p className={`text-lg font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ₹{Math.abs(profit).toFixed(2)}
                      </p>
                      <p className={`text-xs font-semibold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {profitPercentage.toFixed(2)}%
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => onNavigate('edit', product.id)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-3 rounded-lg transition transform hover:scale-105 active:scale-95 text-sm"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(product.id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-3 rounded-lg transition transform hover:scale-105 active:scale-95 text-sm"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-6xl mb-4">📭</p>
            <p className="text-xl font-bold text-gray-800 mb-2">
              {searchTerm ? 'No products found' : 'No products yet'}
            </p>
            <p className="text-gray-600 mb-6">
              {searchTerm
                ? 'Try adjusting your search criteria'
                : 'Add your first product to get started'}
            </p>
            <button
              onClick={() => onNavigate('add')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              + Add Product
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
            <p className="text-2xl mb-4">⚠️</p>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
