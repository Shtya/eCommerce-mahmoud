import { createSlice } from "@reduxjs/toolkit";

const initialInfo = [
	{
		id: 1,
		userName: "mahmoud",
		password: "mahmoud",
		name: "mahmoud ahmed mahmoud",
		email: "mahmoud@gmail.com",
		rank: "superAdmin",
		image: "https://avatars.githubusercontent.com/u/122380441?v=4",
		phoneNumber: "01000000000",
		address: "القاهرة، مصر",
		status: "active",
		gender: "male"
	},
	{
		id: 2,
		userName: "ahmed",
		password: "ahmed",
		name: "ahmed mahmoud mahmoud",
		email: "ahmed@gmail.com",
		rank: "admin",
		image: "https://avatars.githubusercontent.com/u/122380441?v=4",
		phoneNumber: "01000000000",
		address: "القاهرة، مصر",
		status: "active",
		gender: "male"
	},
	{
		id: 3,
		userName: "yaser",
		password: "yaser",
		name: "yaser ahmed atef",
		email: "yaser@gmail.com",
		rank: "user",
		image: "https://avatars.githubusercontent.com/u/122380441?v=4",
		phoneNumber: "01000000000",
		address: "القاهرة، مصر",
		status: "active",
		gender: "male"
	},
];

const userSlice = createSlice(
	{
		name: 'user',
		initialState: {
			users: initialInfo
		},
		reducers: {
			addUser: (state, action) => {
				state.users.push(action.payload);
			},
			deleteAccount: (state, action) => {
				state.users = state.users.filter(u => u.id !== action.payload);
			},
			updateAccount: (state, action) => {
				const index = state.users.findIndex(u => u.id === action.payload.id);
				if (index !== -1) {
					state.users[index] = { ...state.users[index], ...action.payload };
				}
				if (state.currentUser?.id === action.payload.id) {
					state.currentUser = { ...state.currentUser, ...action.payload };
				}
			},
			setCurrentUser: (state, action) => {
				state.currentUser = action.payload;
			},
			logout: (state) => {
				state.currentUser = null;
			}
		}
	});

export const { addUser, deleteAccount, updateAccount, setCurrentUser, logout } = userSlice.actions;
export default userSlice.reducer;