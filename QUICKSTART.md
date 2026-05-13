# Quick Start Guide - Sri Laxmi Durga Kiranam And General Store

## ⚡ Quick Setup (5 minutes)

### Step 1: Open Terminal/PowerShell
Press `Ctrl + Shift + P` in VS Code → Type "Terminal" → Select "Open in Terminal"

### Step 2: Install Dependencies
```bash
npm install
```
Wait for all packages to install (this may take 2-3 minutes)

### Step 3: Start the Application
```bash
npm run dev
```
Your browser will automatically open with the application.

---

## 🎯 First Time Usage

### Navigate the App:
1. **Cover Page** (First Screen)
   - Shows shop name: "Sri Laxmi Durga Kiranam And General Store"
   - Shows contact: 9440669391
   - Click "Enter Shop Dashboard" button

2. **Dashboard**
   - See total products and profit statistics
   - Choose an action:
     - ➕ Add Product
     - 📋 View All Products

3. **Add Product**
   - Fill in product details
   - Upload an image (optional)
   - See profit calculated automatically
   - Click "Add Product"

4. **Product List**
   - See all added products
   - Search by product name
   - Sort by: A-Z, Z-A, Highest/Lowest Profit
   - Edit or Delete any product

---

## 📝 Example: Adding Your First Product

1. Click "Enter Shop Dashboard"
2. Click "Add Product"
3. Fill the form:
   - **Product Name**: Rice
   - **Cost Price**: ₹50
   - **Selling Price**: ₹60
   - **Collection Cost Price**: ₹58
   - **Collection Type**: Packet
   - **Image**: Click to upload a rice image (optional)
4. Watch the profit calculate automatically:
   - **Profit**: ₹10
   - **Profit %**: 20%
5. Click "Add Product" button
6. You'll see a green success message
7. Product appears in Product List

---

## 🎨 Features You Can Try

### Search Products
- Go to Product List
- Type product name in search box
- Results update instantly

### Sort Products
- Go to Product List
- Select from Sort dropdown:
  - **A to Z**: Alphabetical
  - **Z to A**: Reverse alphabetical
  - **Highest Profit**: Most profitable first
  - **Lowest Profit**: Least profitable first

### Edit Product
- Click "✏️ Edit" on any product card
- Change any details
- Click "Update Product"

### Delete Product
- Click "🗑️ Delete" on any product card
- Confirm deletion in popup
- Product is removed

---

## 💾 Your Data

✅ **All data is saved automatically to your browser**
- Data persists after page refresh
- Data persists after closing the browser
- Data is stored locally on your device
- Only cleared if you clear browser cache

---

## 🔧 Troubleshooting

### Issue: Dependencies won't install
```bash
npm cache clean --force
npm install
```

### Issue: Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Issue: Data disappeared
- Check if you cleared browser cache
- Try opening in Incognito/Private mode
- LocalStorage data is stored per domain

### Issue: Image upload not working
- Check file size (keep under 5MB)
- Try a different image format (JPG, PNG)
- Allow camera permissions for mobile

---

## 📱 Using on Mobile

1. Find your PC's IP address:
   - Windows: Open PowerShell, type `ipconfig`, look for "IPv4 Address"
   - Example: 192.168.x.x

2. On your phone, open browser
3. Go to: `http://192.168.x.x:5173`
4. The app opens in mobile view
5. You can take photos directly from camera

---

## 📊 Dashboard Statistics

- **Total Products**: Count of all products added
- **Total Profit**: Sum of all individual product profits
- **Quick Stats**: Shows both values in one card

---

## 🎓 Pro Tips

1. **Profit Calculation**: 
   - Green = Good (profit)
   - Red = Careful (loss)

2. **Bulk View**: 
   - Use Product List view to see all products at once
   - Sort by Highest Profit to see best sellers

3. **Mobile Camera**:
   - On mobile, click image upload to use camera directly
   - Much faster than uploading from gallery

4. **Decimal Prices**:
   - You can use prices like 49.50 or 99.99
   - Perfect for accurate profit calculations

---

## ❓ FAQ

**Q: Where is my data stored?**
A: In your browser's LocalStorage (local to your device)

**Q: Can I use this on multiple devices?**
A: Data is per device. For cloud sync, you'd need a backend server.

**Q: Will data be deleted if I close the browser?**
A: No, it persists. Only cleared if cache is cleared.

**Q: Can I backup my data?**
A: Open browser DevTools → Application → LocalStorage → Export as JSON

**Q: What's the maximum number of products?**
A: Theoretically unlimited, but performance degrades above 10,000 items.

---

## 🚀 Next Steps

After learning the basics:

1. Add all your current products
2. Set up prices for each
3. Track profit trends
4. Use sorting to find best/worst products
5. Make pricing decisions based on profit data

---

## 📞 Support

If something isn't working:
1. Check the console (F12 → Console tab)
2. Try refreshing the page (F5)
3. Clear cache and reload
4. Try a different browser

---

**Enjoy managing your store! 🎉**
