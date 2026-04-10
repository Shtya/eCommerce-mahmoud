import { createSlice } from "@reduxjs/toolkit";
import productImg from "../../images/product.jpeg";
import productImg2 from "../../images/product2.jpeg";
import productImg3 from "../../images/product3.jpeg";
import categoryImg from "../../images/category.png";

const initialProduct = [
  {
    id: 1,
    name: "ايفون 14 برو",
    category: "إلكترونيات",
    description: "أحدث هاتف من شركة أبل مع كاميرا متطورة",
    images: [productImg, productImg2, productImg3],
    liked: true,
    addedToCart: false,
    addAt: new Date().toISOString(),
    price: 35000,
    brand: "Apple",
    colors: ["black", "gold", "purple"],
    details: "يتميز بشاشة Super Retina XDR ودعم لخاصية Always-On display.",
    countInStock: 10,
    rating: 4.8,
    numReviews: 120
  },
  {
    id: 4,
    name: "ايفون 15 برو",
    category: "إلكترونيات",
    description: "أحدث هاتف من شركة أبل مع كاميرا متطورة",
    images: [productImg, productImg2, productImg3],
    liked: true,
    addedToCart: false,
    addAt: new Date().toISOString(),
    price: 35000,
    brand: "Apple",
    colors: ["black", "gold", "purple"],
    details: "يتميز بشاشة Super Retina XDR ودعم لخاصية Always-On display.",
    countInStock: 10,
    rating: 4.8,
    numReviews: 120
  },
  {
    id: 2,
    name: "هودي قطني",
    category: "ملابس",
    description: "هودي ثقيل ومريح للشتاء",
    images: [productImg, productImg2],
    liked: false,
    addedToCart: false,
    addAt: new Date().toISOString(),
    price: 850,
    brand: "Adidas",
    colors: ["black", "gray", "blue"],
    details: "مصنوع من القطن الطبيعي بنسبة 100%، مناسب للجنسين.",
    countInStock: 50,
    rating: 4.2,
    numReviews: 45
  },
  {
    id: 3,
    name: "نايكي اير ماكس",
    category: "أحذية",
    description: "حذاء رياضي مريح للجري",
    images: [productImg],
    liked: false,
    addedToCart: false,
    addAt: new Date().toISOString(),
    price: 2400,
    brand: "Nike",
    colors: ["white", "red"],
    details: "نعل مطاطي مريح يوفر امتصاصاً فائقاً للصدمات.",
    countInStock: 0,
    rating: 4.5,
    numReviews: 89
  }
 
];

const initialCategories = [
  { id: 1, type: "إلكترونيات", pic: categoryImg },
  { id: 2, type: "ملابس", pic: categoryImg },
  { id: 3, type: "أحذية", pic: categoryImg },
  { id: 4, type: "كتب", pic: categoryImg },
  { id: 5, type: "ألعاب", pic: categoryImg }
];

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: initialProduct,
    categories: initialCategories,
    selectedCategory: 'الكل',
    searchTerm: '',
    filteredProducts: initialProduct,
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload ?? '';
      const term = state.searchTerm.trim().toLowerCase();
      
      state.filteredProducts = state.products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      );
    },
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      if (action.payload === 'الكل') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(p => p.category === action.payload);
      }
    },
    toggleLike: (state, action) => {
      const product = state.products.find(p => p.id === action.payload);
      if (product) {
        product.liked = !product.liked;
        const filteredIdx = state.filteredProducts.findIndex(p => p.id === action.payload);
        if (filteredIdx !== -1) state.filteredProducts[filteredIdx].liked = product.liked;
      }
    }
  }
});

export const { setSearchTerm, filterByCategory, toggleLike } = productSlice.actions;
export default productSlice.reducer;