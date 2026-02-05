import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { getMovieById } from '../../Services/movies.api'
import FilmCard from '../../Components/FilmCard'

export default function Favorit() {
    const favList = useSelector((state) => state.favList.favList)
    const [favMovies, setFavMovies] = useState([])
    
    useEffect(() => {
        async function fetchFavMovies() {
            const movies = await Promise.all(
                favList.map((id) => getMovieById(id))
            )
            setFavMovies(movies)
            // console.log(movies);

        }

        fetchFavMovies();

        // if (favList.length > 0) {
        //     fetchFavMovies()
        // }
    }, [favList])

    return (
        <>
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '20px', 
                justifyContent: 'center', 
                padding: '20px', 
                color: 'white'           
            }}>
                {favMovies.map((movie) => (
                    <div key={movie.data.id} style={{ width: '290px' }}>
                        <FilmCard movie={movie.data} />
                    </div>
                ))}
            </div>
        </>
    )
}
