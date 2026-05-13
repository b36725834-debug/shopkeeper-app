// Sample Products - Reference Data for Testing
// Copy this data to LocalStorage to test the application

const sampleProducts = [
  {
    id: 1,
    productName: "Basmati Rice",
    costPrice: 45.00,
    sellingPrice: 55.00,
    collectionCostPrice: 50.00,
    collectionType: "Packet",
    productImage: null
  },
  {
    id: 2,
    productName: "Toor Dal",
    costPrice: 65.00,
    sellingPrice: 80.00,
    collectionCostPrice: 75.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 3,
    productName: "Sunflower Oil",
    costPrice: 120.00,
    sellingPrice: 150.00,
    collectionCostPrice: 140.00,
    collectionType: "Liter",
    productImage: null
  },
  {
    id: 4,
    productName: "Whole Wheat Flour",
    costPrice: 30.00,
    sellingPrice: 40.00,
    collectionCostPrice: 35.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 5,
    productName: "Sugar",
    costPrice: 40.00,
    sellingPrice: 48.00,
    collectionCostPrice: 45.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 6,
    productName: "Salt",
    costPrice: 15.00,
    sellingPrice: 20.00,
    collectionCostPrice: 18.00,
    collectionType: "Packet",
    productImage: null
  },
  {
    id: 7,
    productName: "Green Chili",
    costPrice: 80.00,
    sellingPrice: 100.00,
    collectionCostPrice: 90.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 8,
    productName: "Onion",
    costPrice: 25.00,
    sellingPrice: 35.00,
    collectionCostPrice: 30.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 9,
    productName: "Garlic",
    costPrice: 60.00,
    sellingPrice: 80.00,
    collectionCostPrice: 70.00,
    collectionType: "Kg",
    productImage: null
  },
  {
    id: 10,
    productName: "Turmeric Powder",
    costPrice: 250.00,
    sellingPrice: 300.00,
    collectionCostPrice: 280.00,
    collectionType: "Kg",
    productImage: null
  }
];

/**
 * HOW TO USE THIS SAMPLE DATA:
 * 
 * 1. Open your browser's Developer Tools (F12)
 * 2. Go to the Console tab
 * 3. Copy and paste this code:
 * 
 *    localStorage.setItem('kiranamProducts', JSON.stringify(sampleProducts));
 *    location.reload();
 * 
 * 4. The app will reload with sample products
 * 5. You can edit, delete, or add more products
 * 
 * PROFIT CALCULATIONS (Examples):
 * - Basmati Rice: Profit = 55 - 45 = ₹10, Profit% = (10/45) × 100 = 22.22%
 * - Toor Dal: Profit = 80 - 65 = ₹15, Profit% = (15/65) × 100 = 23.08%
 * - Sunflower Oil: Profit = 150 - 120 = ₹30, Profit% = (30/120) × 100 = 25%
 */

export default sampleProducts;
