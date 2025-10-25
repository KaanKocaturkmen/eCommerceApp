import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { generateNumber } from '../../utils/numUtils'
const BASE_URL = "https://fakestoreapi.com";

const initialState = {
  products: [],
  selectedProduct: [],
  total: 0,
  drawerOpen: false,
  loading: false,
};

export const getAllProducts = createAsyncThunk("getAllProducts", async () => {
  const res = await axios.get(`${BASE_URL}/products`);
  return res.data;
});

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    //Product Basket Functions
    toggleDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
    //  Product Remove Product Functions

    addProductToBasket: (state, action) => {
      const { id, title, price, image, rate, defaultPrice } = action.payload;
      const existingProduct = state.selectedProduct.find(
        (product) => product.id === id
      );
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.selectedProduct.push({
          id,
          title,
          defaultPrice,
          price,
          image,
          rate,
          quantity: 1,
        });
      }
      state.total += Number(price);
    },
    removeProductFromBasket: (state, action) => {
      state.selectedProduct = state.selectedProduct.filter((product) => {
        if (product.id !== action.payload.id) {
          return true;
        } else {
          state.total -= product.price;
          return false;
        }
      });
    },
    increaseQuantity: (state, action) => {
      const product = state.selectedProduct.find((p) => p.id === action.payload.id);
      const { price } = product;
      const intPrice = Number(price);
      const rawPrice = intPrice / product.quantity;
      if (product) {
        product.price = generateNumber(intPrice + rawPrice);
        product.quantity += 1;
        state.total += Number(rawPrice);
      }
    },
    decreaseQuantity: (state, action) => {
      const product = state.selectedProduct.find((p) => p.id === action.payload.id);
      const { price } = product;
      const intPrice = Number(price);
      const rawPrice = intPrice / product.quantity;
      if (product && product.quantity > 1) {
        product.price = generateNumber(intPrice - rawPrice)
        product.quantity -= 1;
        state.total -= Number(rawPrice);
      }
    },
    clearBasket: (state) => {
      state.selectedProduct = [];
    },
  },

  extraReducers: (builder) => {
    builder.addCase(getAllProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllProducts.fulfilled, (state, action) => {
      state.products = action.payload;
      state.loading = false;
    });
  },
});

export const {
  addProductToBasket,
  removeProductFromBasket,
  increaseQuantity,
  decreaseQuantity,
  clearBasket,
  toggleDrawer,
} = productSlice.actions;

export default productSlice.reducer;