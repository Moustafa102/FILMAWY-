import { axiosInstance } from "./axiosInstance";

export function getAllMovies(page) {


    return axiosInstance.get("discover/movie",{
        params: {
            page,
        }
    });

}

export function getMovieById(id) {
    return axiosInstance.get(`movie/${id}`, {
    });
}