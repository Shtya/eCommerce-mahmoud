import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./reducers/cartSlice";
import productReducer from "./reducers/ProductSlice";
import reviewsReducer from "./reducers/reviewsSlice";
import userReducer from "./reducers/userSlice";

export const store = configureStore({
	reducer: {
		cart: cartReducer,
		product: productReducer,
		reviews: reviewsReducer,
		user: userReducer
	},
});
