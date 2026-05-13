import React from 'react';
import { useProducts } from '../context/ProductContext';

const Dashboard = ({ onNavigate }) => {
  const { products } = useProducts();

  const totalProfit = products.reduce((sum, p) => {
    return sum + (p.sellingPrice - p.costPrice);
  }, 0);

  const totalProducts = products.length;

  const stats = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: '📦',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Total Profit',
      value: `₹${totalProfit.toFixed(2)}`,
      icon: '💰',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            📊 Dashboard
          </h1>
          <p className="text-orange-100">Welcome to Sri Laxmi Durga Kiranam</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${stat.color} rounded-lg shadow-lg p-6 text-white transform transition hover:scale-105`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 mb-1">{stat.label}</p>
                  <p className="text-4xl font-bold">{stat.value}</p>
                </div>
                <div className="text-6xl opacity-30">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Add Product Card */}
          <button
            onClick={() => onNavigate('add')}
            className="bg-white rounded-lg shadow-md hover:shadow-lg p-6 text-center transform transition hover:scale-105 active:scale-95"
          >
            <div className="text-5xl mb-4">➕</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Add Product</h3>
            <p className="text-gray-600 text-sm">Create a new product entry</p>
          </button>

          {/* View Products Card */}
          <button
            onClick={() => onNavigate('list')}
            className="bg-white rounded-lg shadow-md hover:shadow-lg p-6 text-center transform transition hover:scale-105 active:scale-95"
          >
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">All Products</h3>
            <p className="text-gray-600 text-sm">View and manage all products</p>
          </button>

          {/* Statistics Card */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Statistics</h3>
            <p className="text-gray-600 text-sm">Track your business metrics</p>
          </div>

          {/* Quick Stats Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-3 font-medium">Quick Stats</p>
              <div className="space-y-2">
                <p className="text-lg">
                  <span className="font-bold text-blue-600">{totalProducts}</span>
                  <span className="text-gray-600"> Products</span>
                </p>
                <p className="text-lg">
                  <span className="font-bold text-green-600">
                    ₹{totalProfit.toFixed(2)}
                  </span>
                  <span className="text-gray-600"> Profit</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('add')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow transition transform hover:scale-105 active:scale-95"
            >
              + Add New Product
            </button>
            <button
              onClick={() => onNavigate('list')}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-lg shadow transition transform hover:scale-105 active:scale-95"
            >
              View All Products
            </button>
          </div>
        </div>

        {/* Info Section */}
        {totalProducts === 0 && (
          <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
            <p className="text-blue-800 text-lg font-semibold mb-3">
              👋 Welcome! You haven't added any products yet.
            </p>
            <p className="text-blue-700 mb-4">
              Start by clicking "Add Product" to add your first item to the store.
            </p>
            <button
              onClick={() => onNavigate('add')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              Add Your First Product
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
