import { Button, Card, Badge, Stack } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { Heart, HeartFill } from 'react-bootstrap-icons';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMovie, removeMovie } from '../../Store/Slices/fav';
import Details from '../../Pages/Movies/details';
// import { useDispatch, useSelector } from 'react-redux';
// import { useEffect } from 'react';

const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
// const favList = useSelector((state) => state.favList.favList);
// const dispatch = useDispatch();

function FilmCard({ movie }) {
    const favList = useSelector((state) => state.favList.favList);
    const [isFav, setIsFav] = useState(favList.includes(movie.id))
    const dispatch = useDispatch();
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

    const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : '';

    const navigate = useNavigate();
    const NavigateToDetails = (id) => {
        navigate(`/movies-details/${id}`);
    }

    function changeFav() {
        if (isFav) {
            dispatch(removeMovie(movie.id))
        }
        else{
            dispatch(addMovie(movie.id))
        }
        setIsFav(!isFav)
    }

    return (
        <Card className="h-100 border-0 shadow-sm bg-dark text-white overflow-hidden" style={{ borderRadius: '15px' }} >
            <div style={{ position: 'relative' }}>
                <Card.Img
                    variant="top"
                    src={`${imageBaseUrl}${movie.poster_path}`}
                    alt={movie.title}
                    style={{ objectFit: 'cover', height: '400px' }}
                />
                <Badge
                    bg="warning"
                    text="dark"
                    className="position-absolute top-0 end-0 m-3"
                    style={{ fontSize: '0.9rem' }}
                >
                    ★ {rating}
                </Badge>
            </div>

            <Card.Body className="d-flex flex-column">
                <Stack direction="horizontal" gap={2} className="mb-2">
                    <small className="text-secondary">{releaseYear}</small>

                    <div className="ms-auto" style={{ cursor: 'pointer' }} onClick={changeFav}>
                        {isFav ? (
                            <>
                                <HeartFill size={20} color="#e50914" />
                            </>
                        ) : (
                            <Heart size={20} color="#6c757d" />
                        )}
                    </div>




                    {movie.adult && (
                        <Badge bg="danger" size="sm" style={{ fontSize: '0.6rem' }}>18+</Badge>
                    )}
                </Stack>

                <Card.Title className="text-truncate" title={movie.title}>
                    {movie.title}
                </Card.Title>

                <Card.Text
                    className="text-secondary small mb-4"
                    style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {movie.overview}
                </Card.Text>

                <div className="mt-auto">
                    <Button
                        variant="primary"
                        className="w-100 fw-bold rounded-pill"
                        style={{ backgroundColor: '#e50914', border: 'none' }}
                        onClick={() => NavigateToDetails(movie.id)}
                    >
                        Show Details
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default FilmCard;