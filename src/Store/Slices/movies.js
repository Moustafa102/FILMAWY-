import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { getAllMovies } from "../../Services/movies.api";

export const moviesAction = createAsyncThunk('movies/getAllMovies', async (page) => {

    const res = await getAllMovies(page)
    console.log(res);

    if (res.status !== 200) {
        throw new Error('Failed to fetch movies');
    }

    return res.data.results;
});

const movieSlice = createSlice({

    name: "movies",
    initialState: {
        movies: [],
        Loading: false,
        error: null
    },
    reducers: {
        updateMovies: (state, action) => {
            state.movies = action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(moviesAction.pending, (state) => {
            state.Loading = true;
        })

        builder.addCase(moviesAction.fulfilled, (state, action) => {
            state.Loading = false;
            state.movies = action.payload;
        })

        builder.addCase(moviesAction.rejected, (state, action) => {
            state.Loading = false;
            state.error = action.error.message;
        })

    }

})

export const { updateMovies } = movieSlice.actions
export default movieSlice.reducer;