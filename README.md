# Sri Laxmi Durga Kiranam And General Store

A modern, mobile-friendly web application for shop management built with React and Tailwind CSS.

## 📱 Features

### 1. **Modern UI/UX**
- Clean and intuitive interface
- Beautiful gradient backgrounds with Indian-themed colors
- Mobile-responsive design optimized for all devices
- Smooth animations and transitions

### 2. **Product Management**
- Add new products with detailed information
- Edit existing products
- Delete products with confirmation
- Store product images using camera or gallery upload

### 3. **Product Information**
Each product includes:
- Product Name
- Cost Price (₹)
- Selling Price (₹)
- Collection Cost Price (₹)
- Collection Type (Ladi, Box, Carton, Packet, Piece, Dozen, Other)
- Product Image

### 4. **Auto Calculations**
- Automatic profit calculation: `Selling Price - Cost Price`
- Automatic profit percentage calculation: `(Profit / Cost Price) × 100`
- Color-coded profit display:
  - **Green** for positive profit
  - **Red** for loss (negative profit)

### 5. **Product List View**
- Display all products in a beautiful card layout
- Shows product image, name, prices, profit, and profit percentage
- Edit and Delete buttons for each product

### 6. **Search and Sort**
- **Search**: Find products by name
- **Sort Options**:
  - A to Z (Alphabetical ascending)
  - Z to A (Alphabetical descending)
  - Highest Profit
  - Lowest Profit

### 7. **Data Persistence**
- All product data is automatically saved to browser's LocalStorage
- Data persists after page refresh
- No data loss on browser restart

### 8. **Form Validation**
- Empty product name validation
- Negative price prevention
- Success messages after operations
- Confirmation dialogs before deletion

### 9. **Pages**
1. **Cover Page**: Welcome screen with shop name and contact
2. **Dashboard**: Overview with statistics and quick actions
3. **Add Product**: Form to create new products
4. **Product List**: View and manage all products
5. **Edit Product**: Modify existing product details

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory**
```bash
cd "path/to/New folder"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```

## 📂 Project Structure

```
├── index.html                 # HTML entry point
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Main application component
│   ├── context/
│   │   └── ProductContext.jsx # State management with React Context
│   └── pages/
│       ├── CoverPage.jsx     # Welcome/landing page
│       ├── Dashboard.jsx     # Main dashboard
│       ├── AddProduct.jsx    # Add product form
│       ├── ProductList.jsx   # Products display and management
│       └── EditProduct.jsx   # Edit product form
├── package.json              # Project dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## 🛠️ Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript (ES6+)**: Programming language
- **LocalStorage API**: Client-side data persistence

## 📋 Usage Guide

### Adding a Product
1. Click "Add Product" from the dashboard or quick actions
2. Fill in all product details (fields marked with * are required)
3. Upload an image (optional)
4. Review the auto-calculated profit
5. Click "Add Product" to save

### Viewing Products
1. Click "All Products" or "View All Products"
2. Use the search box to find products by name
3. Use the sort dropdown to organize products
4. Each product card shows all key information

### Editing a Product
1. Click the "Edit" button on any product card
2. Modify the details as needed
3. Change the product image if needed
4. Click "Update Product" to save changes

### Deleting a Product
1. Click the "Delete" button on any product card
2. Confirm the deletion in the popup dialog
3. Product will be removed from the list

### Understanding Profit Display
- **Green Badge**: Profit is positive (profit > 0)
- **Red Badge**: Loss is incurred (selling price < cost price)
- **Percentage**: Shows profit margin as a percentage of cost price

## 🎨 Color Scheme

The application uses an Indian-themed color palette:
- **Primary Colors**: Orange and Red (national colors)
- **Accent Colors**: Blue, Green for actions and status
- **Background**: Soft orange and red gradients
- **Text**: Dark gray for readability

## 💾 Data Storage

All product data is stored in the browser's **LocalStorage**:
- Data key: `kiranamProducts`
- Format: JSON array
- Persistence: Until browser cache is cleared

## 📱 Mobile Responsive

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px (single column layouts)
- **Tablet**: 768px - 1024px (2 column layouts)
- **Desktop**: > 1024px (3+ column layouts)

## 🎯 Form Validation Rules

- **Product Name**: Cannot be empty
- **Cost Price**: Must be ≥ 0
- **Selling Price**: Must be ≥ 0
- **Collection Cost Price**: Must be ≥ 0
- **All prices**: Accept decimal values

## 🔔 Messages and Notifications

- **Success Message**: Displayed after adding or editing a product
- **Confirmation Dialog**: Required before deleting a product
- **Error Messages**: Shown for validation failures
- **Empty State**: Helpful message when no products exist

## 📞 Contact Information

- **Shop Name**: Sri Laxmi Durga Kiranam And General Store
- **Contact Number**: 9440669391

## 🤝 Browser Compatibility

Works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- Image uploads are stored as Base64 data URLs (included in product data)
- Maximum recommended image size: 5MB for optimal performance
- For production use, consider using a backend database instead of LocalStorage
- Clearing browser cache will delete all stored data

## 🎓 Learning from This Project

This project demonstrates:
- React hooks (useState, useEffect, useContext)
- Component composition and reusability
- Form handling and validation
- LocalStorage API usage
- Tailwind CSS for responsive design
- Context API for state management
- Image upload and preview functionality

## 📄 License

This project is created for Sri Laxmi Durga Kiranam And General Store.

---

**Happy Selling! 🛍️**
