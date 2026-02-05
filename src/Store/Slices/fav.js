import { createSlice } from "@reduxjs/toolkit";



const favoriteSlice = createSlice({
    name: 'favorite',
    initialState: {
        favList: [],
    },
    reducers: {
        addMovie: (state, action) => {
            state.favList.push(action.payload)
        },

        removeMovie: (state, action) => {
            state.favList = state.favList.filter(movId => movId !== action.payload)
        }
    }
})
export const { addMovie, removeMovie } = favoriteSlice.actions;
export default favoriteSlice.reducer;




