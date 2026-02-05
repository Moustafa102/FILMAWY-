import { configureStore } from "@reduxjs/toolkit";
import loaderReducer from "./Slices/loader";
import moviesReducer from "./Slices/movies";
import favoriteReducer from "./Slices/fav";

const store = configureStore({
    reducer: {
        loader: loaderReducer,
        movies: moviesReducer,
        favList: favoriteReducer,
    },
})
export default store;