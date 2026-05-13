# Technical Architecture Documentation

## 📐 Application Architecture

### Overview
The application follows a **component-based architecture** with **centralized state management** using React Context API.

```
┌─────────────────────────────────────────────┐
│         Application (App.jsx)               │
│  - Route Management                         │
│  - Page Navigation                          │
└────────────┬────────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
┌─────────────┐  ┌──────────────────┐
│ ProductCtx  │  │   Page Router    │
│ (State)     │  │ - Cover          │
│ - Products  │  │ - Dashboard      │
│ - Add       │  │ - Add Product    │
│ - Update    │  │ - Product List   │
│ - Delete    │  │ - Edit Product   │
└─────────────┘  └──────────────────┘
```

---

## 🗂️ Project Structure

```
src/
├── main.jsx                    # React entry point
├── App.jsx                     # Main app component & routing
├── index.css                   # Global styles
├── constants.js                # App configuration & constants
├── context/
│   └── ProductContext.jsx      # State management (Context API)
├── utils/
│   └── helpers.js              # Utility functions
└── pages/
    ├── CoverPage.jsx          # Landing page
    ├── Dashboard.jsx          # Dashboard with statistics
    ├── AddProduct.jsx         # Add product form
    ├── ProductList.jsx        # Product list view with search/sort
    └── EditProduct.jsx        # Edit product form
```

---

## 🔄 State Management

### ProductContext (src/context/ProductContext.jsx)

**Manages:**
- List of all products
- Product CRUD operations
- Profit calculations

**Methods:**
```javascript
- addProduct(product)           // Add new product
- updateProduct(id, updated)    // Update existing product
- deleteProduct(id)             // Delete product
- calculateProfit(cost, sell)   // Calculate profit
- calculateProfitPercentage()   // Calculate profit %
```

**Data Flow:**
```
User Action → Component → Context Method → State Update → Re-render
```

---

## 💾 Data Persistence

### LocalStorage Integration

**Key:** `kiranamProducts`

**Structure:**
```javascript
[
  {
    id: 1234567890,
    productName: "Rice",
    costPrice: 50,
    sellingPrice: 60,
    collectionCostPrice: 58,
    collectionType: "Packet",
    productImage: "data:image/jpeg;base64,..." // Base64 encoded
  },
  // ... more products
]
```

**Auto-save:** Triggered whenever products array changes

**Data Limit:** Browser typically allows 5-10MB per domain

---

## 📱 Component Hierarchy

```
App (Router Container)
├── CoverPage
│   └── Contact Display
│   └── Enter Button
│
├── Dashboard
│   ├── Statistics Cards
│   └── Navigation Cards
│
├── AddProduct
│   ├── Form Container
│   ├── Image Upload
│   └── Profit Calculator
│
├── ProductList
│   ├── Search Bar
│   ├── Sort Dropdown
│   ├── Product Cards
│   │   ├── Product Image
│   │   ├── Product Details
│   │   ├── Profit Display
│   │   └── Action Buttons
│   └── Delete Confirmation Modal
│
└── EditProduct
    ├── Form Container (Similar to AddProduct)
    ├── Image Upload
    └── Profit Calculator
```

---

## 🎨 Styling Architecture

### Tailwind CSS

**Configuration:** `tailwind.config.js`

**Approach:** Utility-first CSS

**Color Palette:**
- Primary: Orange (#ff6b35), Red (#d62828)
- Secondary: Blue (#0066cc), Green (#22c55e)
- Status: Green (profit), Red (loss)

**Responsive Breakpoints:**
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3+ columns)

---

## 🔄 Data Flow Examples

### Adding a Product

```
1. User enters product details in AddProduct form
   ↓
2. Form validation (validateForm())
   ↓
3. User clicks "Add Product"
   ↓
4. handleSubmit() calls addProduct(newProduct)
   ↓
5. Context updates products state
   ↓
6. useEffect() saves to localStorage
   ↓
7. Success message shown
   ↓
8. Redirect to ProductList
```

### Searching Products

```
1. User types in search box
   ↓
2. searchTerm state updates
   ↓
3. useMemo() filters products
   ↓
4. Product list re-renders with filtered results
   ↓
5. Display shows matching products only
```

### Calculating Profit

```
1. User enters cost and selling price
   ↓
2. Display component auto-calculates:
   - Profit = sellingPrice - costPrice
   - Percentage = (Profit / costPrice) * 100
   ↓
3. Show in green if profit > 0
   ↓
4. Show in red if profit < 0
```

---

## 🔐 Security Considerations

1. **Data Storage**
   - All data stored locally (no external servers)
   - No sensitive data transmission
   - User controls all data

2. **Input Validation**
   - Product name: Not empty, max 100 chars
   - Prices: Non-negative numbers
   - Image: Type and size validation

3. **XSS Prevention**
   - React auto-escapes values
   - No dangerouslySetInnerHTML used
   - User input properly sanitized

---

## ⚡ Performance Optimizations

1. **React Features**
   - useMemo() for expensive calculations
   - useEffect() for side effects
   - Context API for avoiding prop drilling

2. **Component Optimization**
   - Functional components with hooks
   - Conditional rendering for modals
   - Event delegation where possible

3. **Image Handling**
   - Base64 encoding (simplifies storage)
   - Could add compression in future
   - Image size validation (5MB limit)

4. **LocalStorage**
   - Efficient JSON serialization
   - Only saves when data changes
   - Single read on app load

---

## 🧪 Testing Considerations

### Unit Testing (Future)
```javascript
// Example test structure
describe('ProductContext', () => {
  test('should add product', () => {
    // Test addProduct()
  });
  
  test('should calculate profit correctly', () => {
    // Test profit calculation
  });
});
```

### Integration Testing
- Test form submission flow
- Test navigation between pages
- Test data persistence

### E2E Testing
- Test complete user workflows
- Mobile responsiveness
- Cross-browser compatibility

---

## 🚀 Deployment Architecture

### Production Build
```
npm run build
  ↓
Vite bundles React + Tailwind
  ↓
Output: dist/ folder (200-300KB)
  ↓
Deploy to: Vercel, Netlify, GitHub Pages, etc.
```

### Build Output
```
dist/
├── index.html          # Main HTML file
├── assets/
│   ├── index-xxxxx.js  # Main JavaScript
│   └── style-xxxxx.css # Compiled CSS
└── favicon.ico         # Icon
```

---

## 🔗 API Integration (Future)

If backend is added later:

```javascript
// Example API structure
const API_ENDPOINTS = {
  GET_PRODUCTS: '/api/products',
  CREATE_PRODUCT: '/api/products',
  UPDATE_PRODUCT: '/api/products/:id',
  DELETE_PRODUCT: '/api/products/:id',
  UPLOAD_IMAGE: '/api/upload',
};

// Usage in context
const fetchProducts = async () => {
  const response = await fetch(API_ENDPOINTS.GET_PRODUCTS);
  const data = await response.json();
  setProducts(data);
};
```

---

## 📊 Scaling Considerations

### Current Limitations
- LocalStorage limit: 5-10MB (≈1000-2000 products with images)
- Image size: Stored as Base64 (increases file size by ~33%)
- Performance: Degrades with 10,000+ products

### For Production Scaling
1. **Database Backend**
   - Move data to server (MongoDB, PostgreSQL)
   - Implement proper API endpoints
   - Add authentication/authorization

2. **Image Storage**
   - Use cloud storage (S3, Firebase)
   - Store only image URL, not data
   - Implement lazy loading

3. **Performance**
   - Add pagination for product list
   - Implement caching strategies
   - Add search indexing

---

## 🔄 Version History

**v1.0.0** (Current)
- Complete CRUD operations
- Image upload functionality
- Search and sort features
- Profit calculations
- LocalStorage persistence
- Mobile responsive design

**v1.1.0** (Planned)
- Categories support
- Inventory tracking
- Sales history
- CSV export
- Data backup/restore

**v2.0.0** (Future)
- Backend integration
- Multi-user support
- Cloud sync
- Advanced analytics
- Mobile app version

---

## 🛠️ Development Tools

### Recommended Setup
1. **VS Code Extensions**
   - ES7+ React/Redux snippets
   - Tailwind CSS IntelliSense
   - Prettier formatter

2. **Browser DevTools**
   - React DevTools extension
   - Redux DevTools (if needed)
   - Network/Performance tabs

3. **CLI Tools**
   - Node.js
   - npm
   - Git

---

## 📚 Key Libraries & Versions

```
react: ^18.2.0           # UI library
react-dom: ^18.2.0       # DOM rendering
vite: ^4.3.0             # Build tool
tailwindcss: ^3.3.0      # CSS framework
```

---

## 🔍 Code Quality

### Best Practices Used
- Functional components
- React hooks
- Custom hooks (useProducts)
- Proper error handling
- Validation before operations
- Clear naming conventions
- Comments for complex logic

### Future Improvements
- Add ESLint
- Add Prettier formatting
- Add Pre-commit hooks
- Add Unit tests
- Add E2E tests

---

## 📞 Support & Maintenance

### Troubleshooting
1. Check browser console (F12)
2. Check LocalStorage data
3. Clear cache if styling issues
4. Verify Node.js installation

### Regular Maintenance
- Update dependencies: `npm update`
- Check security: `npm audit`
- Monitor bundle size
- Test on new browsers

---

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useContext)
- Context API for state management
- Form handling and validation
- File upload and Base64 encoding
- Responsive CSS with Tailwind
- Component composition
- Data persistence with LocalStorage

---

**Technical Documentation**
**Version:** 1.0.0
**Last Updated:** May 13, 2026
