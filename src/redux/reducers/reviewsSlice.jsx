import { createSlice } from "@reduxjs/toolkit";

const initialReviews = [
	{
		id: 1,
		productId: 1,
		rating: 4,
		comment: "منتج رائع! أنصح به بشدة.",
		userName: "mahmoud"
	},
	{
		id: 2,
		productId: 1,
		rating: 5,
		comment: "منتج ممتاز! سعره منافس.",
		userName: "mahmoud"
	},
	{
		id: 3,
		productId: 1,
		rating: 4,
		comment: "منتج رائع! أنصح به بشدة.",
		userName: "mahmoud"
	},
];


const reviewsSlice = createSlice(
	{
		name: 'reviews',
		initialState: {
			reviews: initialReviews
		},
		reducers: {
			addReview: (state, action) => {
				state.reviews.push(action.payload);
			},
			deleteReview: (state, action) => {
				state.reviews = state.reviews.filter(r => r.id !== action.payload);
			},
			deleteReviewsByProductId: (state, action) => {
				state.reviews = state.reviews.filter(r => r.productId !== action.payload);
			}
		}
	});

export const { addReview, deleteReview, deleteReviewsByProductId } = reviewsSlice.actions;
export default reviewsSlice.reducer;