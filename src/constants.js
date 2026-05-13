// Application Constants and Configuration

export const APP_CONFIG = {
  // Application Info
  APP_NAME: 'Sri Laxmi Durga Kiranam And General Store',
  APP_SHORT_NAME: 'Kiranam Store',
  APP_VERSION: '1.0.0',
  CONTACT_NUMBER: '9440669391',
  
  // Storage Keys
  STORAGE_KEY: 'kiranamProducts',
  
  // Validation Rules
  VALIDATION: {
    MAX_PRODUCT_NAME_LENGTH: 100,
    MIN_PRICE: 0,
    MAX_PRICE: 999999,
    MAX_IMAGE_SIZE_MB: 5,
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  },

  // Collection Types
  COLLECTION_TYPES: ['Ladi', 'Box', 'Carton', 'Packet', 'Piece', 'Dozen', 'Other'],

  // UI Constants
  ANIMATION_DURATION: 1500, // milliseconds
  DEBOUNCE_DELAY: 300, // milliseconds
};

// Sort Options
export const SORT_OPTIONS = [
  {
    value: 'name-asc',
    label: 'A to Z',
    description: 'Alphabetical ascending'
  },
  {
    value: 'name-desc',
    label: 'Z to A',
    description: 'Alphabetical descending'
  },
  {
    value: 'profit-high',
    label: 'Highest Profit',
    description: 'Most profitable products first'
  },
  {
    value: 'profit-low',
    label: 'Lowest Profit',
    description: 'Least profitable products first'
  },
];

// Status Messages
export const MESSAGES = {
  SUCCESS: {
    PRODUCT_ADDED: '✓ Product added successfully!',
    PRODUCT_UPDATED: '✓ Product updated successfully!',
    PRODUCT_DELETED: '✓ Product deleted successfully!',
  },
  ERROR: {
    INVALID_NAME: 'Product name is required',
    INVALID_PRICE: 'Please enter valid price',
    INVALID_IMAGE: 'Invalid image file',
    IMAGE_TOO_LARGE: 'Image size exceeds 5MB',
  },
  CONFIRMATION: {
    DELETE_PRODUCT: 'Are you sure you want to delete this product? This action cannot be undone.',
  },
  INFO: {
    NO_PRODUCTS: 'No products found. Start by adding your first product!',
    NO_SEARCH_RESULTS: 'No products match your search criteria.',
  },
};

// Color Themes
export const COLORS = {
  PRIMARY: {
    ORANGE: '#ff6b35',
    RED: '#d62828',
  },
  SECONDARY: {
    BLUE: '#0066cc',
    GREEN: '#22c55e',
  },
  STATUS: {
    PROFIT: '#22c55e', // Green
    LOSS: '#ef4444',   // Red
    NEUTRAL: '#6b7280', // Gray
  },
};

// Page Routes
export const ROUTES = {
  COVER: 'cover',
  DASHBOARD: 'dashboard',
  ADD_PRODUCT: 'add',
  PRODUCT_LIST: 'list',
  EDIT_PRODUCT: 'edit',
};

// Product Structure (Reference)
export const PRODUCT_TEMPLATE = {
  id: null, // Generated as Date.now()
  productName: '',
  costPrice: 0,
  sellingPrice: 0,
  collectionCostPrice: 0,
  collectionType: 'Packet',
  productImage: null, // Base64 encoded image string
};

// Navigation Menu Items
export const MENU_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: '📊',
    route: 'dashboard',
  },
  {
    id: 'add-product',
    label: 'Add Product',
    icon: '➕',
    route: 'add',
  },
  {
    id: 'view-products',
    label: 'All Products',
    icon: '📋',
    route: 'list',
  },
];

// Dashboard Stats
export const DASHBOARD_STATS = [
  {
    id: 'total-products',
    label: 'Total Products',
    icon: '📦',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'total-profit',
    label: 'Total Profit',
    icon: '💰',
    color: 'from-green-500 to-green-600',
  },
];

// Feature Flags (for future enhancements)
export const FEATURES = {
  ENABLE_CATEGORIES: false,
  ENABLE_INVENTORY_TRACKING: false,
  ENABLE_SALES_HISTORY: false,
  ENABLE_EXPORT_CSV: false,
  ENABLE_BACKUP_RESTORE: false,
  ENABLE_MULTI_SHOP: false,
};

// API Endpoints (if backend is added in future)
export const API = {
  BASE_URL: process.env.VITE_API_URL || 'http://localhost:3000',
  ENDPOINTS: {
    PRODUCTS: '/api/products',
    PRODUCT_BY_ID: '/api/products/:id',
    CREATE_PRODUCT: '/api/products',
    UPDATE_PRODUCT: '/api/products/:id',
    DELETE_PRODUCT: '/api/products/:id',
  },
};

// Toast Notifications Duration
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
};

// Breakpoints for Responsive Design
export const BREAKPOINTS = {
  MOBILE: 640,      // sm
  TABLET: 768,      // md
  DESKTOP: 1024,    // lg
  WIDE: 1280,       // xl
};

// Default Values
export const DEFAULTS = {
  SORT_BY: 'name-asc',
  COLLECTION_TYPE: 'Packet',
  IMAGE_COMPRESSION_QUALITY: 0.8,
  DEBOUNCE_DELAY: 300,
};

// Regex Patterns
export const PATTERNS = {
  PHONE_NUMBER: /^[0-9]{10}$/,
  PRICE: /^\d+(\.\d{1,2})?$/,
  PRODUCT_NAME: /^[a-zA-Z0-9\s\-]+$/,
};

// LocalStorage Limits
export const STORAGE_LIMITS = {
  MAX_PRODUCTS: 1000, // Recommended maximum
  WARNING_THRESHOLD: 800,
};

// Export all as default
export default {
  APP_CONFIG,
  SORT_OPTIONS,
  MESSAGES,
  COLORS,
  ROUTES,
  PRODUCT_TEMPLATE,
  MENU_ITEMS,
  DASHBOARD_STATS,
  FEATURES,
  API,
  TOAST_DURATION,
  BREAKPOINTS,
  DEFAULTS,
  PATTERNS,
  STORAGE_LIMITS,
};
