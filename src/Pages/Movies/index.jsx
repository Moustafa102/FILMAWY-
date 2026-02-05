import React, { useEffect, useState } from 'react'
import FilmCard from '../../Components/FilmCard'
import { Col, Container, Row } from 'react-bootstrap'
import PaginationMovies from './pagination'
import { useDispatch, useSelector } from 'react-redux'
import Spinner from '../../Components/Spinner'
import { moviesAction } from '../../Store/Slices/movies'




export default function Movies() {


    // const [movies, setMovies] = useState([])

    const [page, setPage] = useState(1);

    const loader = useSelector((state) => state.loader.loader);

    const movies = useSelector((state) => state.movies.movies);

    const totalPages = useSelector((state) => state.movies.totalPages);


    const dispatch = useDispatch();

    const changePage =(num)=>{
        setPage(num);
    }


    useEffect(() => {

        // axios
        // getAllMovies(page)
        //     .then(res => {
        //         setMovies(res.data.results);
        //         setTotalPages(res.data.total_pages);

        //     }).catch(err => {
        //         console.log(err)
        //     });

        dispatch(moviesAction(page))
    }, [page, dispatch]);


    return (

        <>

            {(loader) ? <Spinner /> : <Container fluid style={{ backgroundColor: '#121212', minHeight: '100vh', paddingBottom: '3rem' }}>
                <Row className="justify-content-center row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-4 m-5">
                    {/*(moviesState.loading == false && moviesState.error == []) &&*/}
                    {movies.map((movie) => (
                        <Col key={movie.id} className="d-flex justify-content-center">
                            <FilmCard movie={movie} />
                        </Col>
                    ))}
                </Row>
                <PaginationMovies currentPage={page} totalPages={totalPages} onPageChange={changePage} />

            </Container>
            }

        </>
    )
}
