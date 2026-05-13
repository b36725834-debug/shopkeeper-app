import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const AddProduct = ({ onNavigate }) => {
  const { addProduct } = useProducts();
  const [formData, setFormData] = useState({
    productName: '',
    costPrice: '',
    sellingPrice: '',
    collectionCostPrice: '',
    collectionType: 'Packet',
    productImage: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const collectionTypes = [
    'Ladi',
    'Box',
    'Carton',
    'Packet',
    'Piece',
    'Dozen',
    'Other',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          productImage: reader.result,
        }));
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.productName.trim()) {
      newErrors.productName = 'Product name is required';
    }

    if (!formData.costPrice || parseFloat(formData.costPrice) < 0) {
      newErrors.costPrice = 'Cost price must be a positive number';
    }

    if (!formData.sellingPrice || parseFloat(formData.sellingPrice) < 0) {
      newErrors.sellingPrice = 'Selling price must be a positive number';
    }

    if (!formData.collectionCostPrice || parseFloat(formData.collectionCostPrice) < 0) {
      newErrors.collectionCostPrice = 'Collection cost price must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (validateForm()) {
      const newProduct = {
        productName: formData.productName.trim(),
        costPrice: parseFloat(formData.costPrice),
        sellingPrice: parseFloat(formData.sellingPrice),
        collectionCostPrice: parseFloat(formData.collectionCostPrice),
        collectionType: formData.collectionType,
        productImage: formData.productImage,
      };

      addProduct(newProduct);
      setSuccessMessage('✓ Product added successfully!');

      // Reset form
      setFormData({
        productName: '',
        costPrice: '',
        sellingPrice: '',
        collectionCostPrice: '',
        collectionType: 'Packet',
        productImage: null,
      });
      setImagePreview(null);

      // Redirect to product list after 1.5 seconds
      setTimeout(() => {
        onNavigate('list');
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-2xl hover:scale-125 transition"
          >
            ←
          </button>
          <h1 className="text-3xl font-bold">Add Product</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-100 border-2 border-green-500 text-green-800 px-4 py-3 rounded-lg mb-6 font-semibold">
            {successMessage}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Name */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Product Name *
              </label>
              <input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
                placeholder="Enter product name"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.productName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.productName && (
                <p className="text-red-600 text-sm mt-1">{errors.productName}</p>
              )}
            </div>

            {/* Prices Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Cost Price */}
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Cost Price (₹) *
                </label>
                <input
                  type="number"
                  name="costPrice"
                  value={formData.costPrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.costPrice ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.costPrice && (
                  <p className="text-red-600 text-sm mt-1">{errors.costPrice}</p>
                )}
              </div>

              {/* Selling Price */}
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  name="sellingPrice"
                  value={formData.sellingPrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.sellingPrice ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.sellingPrice && (
                  <p className="text-red-600 text-sm mt-1">{errors.sellingPrice}</p>
                )}
              </div>

              {/* Collection Cost Price */}
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Collection Cost Price (₹) *
                </label>
                <input
                  type="number"
                  name="collectionCostPrice"
                  value={formData.collectionCostPrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.collectionCostPrice ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.collectionCostPrice && (
                  <p className="text-red-600 text-sm mt-1">{errors.collectionCostPrice}</p>
                )}
              </div>
            </div>

            {/* Collection Type */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Collection Cost Price Type *
              </label>
              <select
                name="collectionType"
                value={formData.collectionType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {collectionTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Product Image
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="imageInput"
                />
                <label htmlFor="imageInput" className="cursor-pointer">
                  {imagePreview ? (
                    <div className="space-y-3">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-gray-600">
                        Click to change image
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-2xl">📷</p>
                      <p className="text-gray-700 font-semibold">
                        Click to upload image
                      </p>
                      <p className="text-gray-500 text-sm">
                        or take a photo with camera
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Auto Calculations Display */}
            {formData.costPrice && formData.sellingPrice && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 space-y-2">
                <p className="font-bold text-gray-800">Profit Calculation:</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Profit Amount</p>
                    <p className={`text-2xl font-bold ${
                      parseFloat(formData.sellingPrice) - parseFloat(formData.costPrice) >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      ₹{(parseFloat(formData.sellingPrice) - parseFloat(formData.costPrice)).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Profit %</p>
                    <p className={`text-2xl font-bold ${
                      ((parseFloat(formData.sellingPrice) - parseFloat(formData.costPrice)) / parseFloat(formData.costPrice)) * 100 >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      {(((parseFloat(formData.sellingPrice) - parseFloat(formData.costPrice)) / parseFloat(formData.costPrice)) * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 active:scale-95"
              >
                ✓ Add Product
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition transform hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
