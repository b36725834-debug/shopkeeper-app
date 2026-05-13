// Utility functions for image handling and validation

export const imageUtils = {
  /**
   * Validate image file
   * @param {File} file - Image file to validate
   * @param {number} maxSizeMB - Maximum file size in MB (default: 5MB)
   * @returns {Object} - { isValid: boolean, error: string }
   */
  validateImage: (file, maxSizeMB = 5) => {
    if (!file) {
      return { isValid: false, error: 'No file selected' };
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Invalid file type. Please upload JPG, PNG, GIF, or WebP',
      };
    }

    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      return {
        isValid: false,
        error: `File size exceeds ${maxSizeMB}MB limit. Current size: ${fileSizeMB.toFixed(2)}MB`,
      };
    }

    return { isValid: true, error: null };
  },

  /**
   * Convert file to Base64 string
   * @param {File} file - Image file
   * @returns {Promise<string>} - Base64 encoded image
   */
  fileToBase64: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  /**
   * Compress image (for better performance)
   * @param {string} base64Image - Base64 encoded image
   * @param {number} quality - Compression quality (0-1)
   * @returns {Promise<string>} - Compressed Base64 image
   */
  compressImage: (base64Image, quality = 0.8) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = base64Image;
    });
  },

  /**
   * Get image dimensions
   * @param {string} base64Image - Base64 encoded image
   * @returns {Promise<{width: number, height: number}>} - Image dimensions
   */
  getImageDimensions: (base64Image) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.src = base64Image;
    });
  },

  /**
   * Resize image to specific dimensions
   * @param {string} base64Image - Base64 encoded image
   * @param {number} width - Target width
   * @param {number} height - Target height
   * @returns {Promise<string>} - Resized Base64 image
   */
  resizeImage: (base64Image, width, height) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = base64Image;
    });
  },
};

// Validation utilities
export const validationUtils = {
  /**
   * Validate product name
   * @param {string} name - Product name
   * @returns {Object} - { isValid: boolean, error: string }
   */
  validateProductName: (name) => {
    if (!name || name.trim().length === 0) {
      return { isValid: false, error: 'Product name is required' };
    }
    if (name.length > 100) {
      return { isValid: false, error: 'Product name should not exceed 100 characters' };
    }
    return { isValid: true, error: null };
  },

  /**
   * Validate price
   * @param {number} price - Price value
   * @param {string} fieldName - Field name for error message
   * @returns {Object} - { isValid: boolean, error: string }
   */
  validatePrice: (price, fieldName = 'Price') => {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) {
      return { isValid: false, error: `${fieldName} must be a number` };
    }
    if (numPrice < 0) {
      return { isValid: false, error: `${fieldName} cannot be negative` };
    }
    return { isValid: true, error: null };
  },

  /**
   * Validate collection type
   * @param {string} type - Collection type
   * @returns {Object} - { isValid: boolean, error: string }
   */
  validateCollectionType: (type) => {
    const validTypes = ['Ladi', 'Box', 'Carton', 'Packet', 'Piece', 'Dozen', 'Other'];
    if (!validTypes.includes(type)) {
      return {
        isValid: false,
        error: `Invalid collection type. Must be one of: ${validTypes.join(', ')}`,
      };
    }
    return { isValid: true, error: null };
  },

  /**
   * Validate entire product object
   * @param {Object} product - Product object
   * @returns {Object} - { isValid: boolean, errors: {} }
   */
  validateProduct: (product) => {
    const errors = {};

    // Validate name
    const nameValidation = validationUtils.validateProductName(product.productName);
    if (!nameValidation.isValid) {
      errors.productName = nameValidation.error;
    }

    // Validate prices
    const costValidation = validationUtils.validatePrice(product.costPrice, 'Cost Price');
    if (!costValidation.isValid) {
      errors.costPrice = costValidation.error;
    }

    const sellingValidation = validationUtils.validatePrice(product.sellingPrice, 'Selling Price');
    if (!sellingValidation.isValid) {
      errors.sellingPrice = sellingValidation.error;
    }

    const collectionValidation = validationUtils.validatePrice(
      product.collectionCostPrice,
      'Collection Cost Price'
    );
    if (!collectionValidation.isValid) {
      errors.collectionCostPrice = collectionValidation.error;
    }

    // Validate collection type
    const typeValidation = validationUtils.validateCollectionType(product.collectionType);
    if (!typeValidation.isValid) {
      errors.collectionType = typeValidation.error;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

// Calculation utilities
export const calculationUtils = {
  /**
   * Calculate profit
   * @param {number} costPrice - Cost price
   * @param {number} sellingPrice - Selling price
   * @returns {number} - Profit amount
   */
  calculateProfit: (costPrice, sellingPrice) => {
    return sellingPrice - costPrice;
  },

  /**
   * Calculate profit percentage
   * @param {number} costPrice - Cost price
   * @param {number} sellingPrice - Selling price
   * @returns {number} - Profit percentage
   */
  calculateProfitPercentage: (costPrice, sellingPrice) => {
    if (costPrice === 0) return 0;
    return ((sellingPrice - costPrice) / costPrice) * 100;
  },

  /**
   * Get profit status (profit, loss, breakeven)
   * @param {number} profit - Profit amount
   * @returns {string} - 'profit', 'loss', or 'breakeven'
   */
  getProfitStatus: (profit) => {
    if (profit > 0) return 'profit';
    if (profit < 0) return 'loss';
    return 'breakeven';
  },

  /**
   * Calculate total profit for multiple products
   * @param {Array} products - Array of products
   * @returns {number} - Total profit
   */
  calculateTotalProfit: (products) => {
    return products.reduce((sum, product) => {
      return sum + (product.sellingPrice - product.costPrice);
    }, 0);
  },

  /**
   * Calculate average profit percentage
   * @param {Array} products - Array of products
   * @returns {number} - Average profit percentage
   */
  calculateAverageProfitPercentage: (products) => {
    if (products.length === 0) return 0;
    const totalPercentage = products.reduce((sum, product) => {
      return sum + calculationUtils.calculateProfitPercentage(
        product.costPrice,
        product.sellingPrice
      );
    }, 0);
    return totalPercentage / products.length;
  },
};

// Formatting utilities
export const formattingUtils = {
  /**
   * Format price with Indian rupee symbol
   * @param {number} price - Price value
   * @returns {string} - Formatted price like "₹99.99"
   */
  formatPrice: (price) => {
    return `₹${parseFloat(price).toFixed(2)}`;
  },

  /**
   * Format percentage
   * @param {number} percentage - Percentage value
   * @returns {string} - Formatted percentage like "25.50%"
   */
  formatPercentage: (percentage) => {
    return `${parseFloat(percentage).toFixed(2)}%`;
  },

  /**
   * Format date
   * @param {Date} date - Date object
   * @returns {string} - Formatted date
   */
  formatDate: (date) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-IN', options);
  },

  /**
   * Format time
   * @param {Date} date - Date object
   * @returns {string} - Formatted time
   */
  formatTime: (date) => {
    const options = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    return new Date(date).toLocaleTimeString('en-IN', options);
  },
};

export default {
  imageUtils,
  validationUtils,
  calculationUtils,
  formattingUtils,
};
