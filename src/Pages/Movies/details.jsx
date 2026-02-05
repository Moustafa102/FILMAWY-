import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { getMovieById } from "../../Services/movies.api";
import { Badge, Col, Container, Row, Button } from "react-bootstrap";
import { FaStar, FaCalendarAlt, FaLanguage, FaArrowLeft, FaDownload, FaPlay } from "react-icons/fa";

export default function Details() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        getMovieById(id)
            .then(res => setMovie(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!movie) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    const backdropStyle = {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        color: 'white',
        paddingTop: '50px',
        paddingBottom: '50px'
    };

    return (
        <div style={backdropStyle}>
            <Container>
                <Button
                    variant="outline-light"
                    className="mb-4 d-flex align-items-center gap-2 border-0"
                    onClick={() => navigate(-1)}
                >
                    <FaArrowLeft /> Back to Movies
                </Button>

                <Row className="align-items-center">
                    <Col md={4} className="mb-4 mb-md-0">
                        <div className="position-relative shadow-lg rounded overflow-hidden transition-hover">
                            <img
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                alt={movie.title}
                                className="img-fluid"
                                style={{ transform: 'scale(1.02)' }}
                            />
                        </div>
                    </Col>

                    <Col md={8} className="ps-lg-5">
                        <h1 className="display-3 fw-bold mb-1">{movie.title}</h1>
                        <p className="fst-italic text-info mb-4" style={{ fontSize: '1.2rem', opacity: 0.9 }}>
                            {movie.tagline}
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-4">
                            <div className="d-flex align-items-center gap-2">
                                <FaStar className="text-warning" />
                                <span className="fw-bold">{movie.vote_average?.toFixed(1)}</span>
                                <small className="text-light">({movie.vote_count})</small>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <FaCalendarAlt className="text-info" />
                                <span>{new Date(movie.release_date).getFullYear()}</span>
                            </div>
                            <div className="d-flex align-items-center gap-2 text-uppercase">
                                <FaLanguage className="text-info" />
                                <span>{movie.original_language}</span>
                            </div>
                        </div>

                        <div className="mb-4">
                            <h4 className="fw-bold border-bottom border-info d-inline-block pb-1">Overview</h4>
                            <p className="lead mt-2" style={{ lineHeight: '1.8', fontWeight: '500' }}>
                                {movie.overview}
                            </p>
                        </div>

                        <div className="mt-4 d-flex gap-2 flex-wrap">
                            {movie.genres?.map(genre => (
                                <Badge
                                    key={genre.id}
                                    pill
                                    bg="warning"
                                    text="dark"
                                    className="px-3 py-2 fw-bold"
                                >
                                    {genre.name}
                                </Badge>
                            ))}
                        </div>

                        <div className="mt-5 d-flex gap-3 flex-wrap">
                            <Button
                                variant="danger"
                                size="lg"
                                className="px-4 py-2 d-flex align-items-center gap-2 fw-bold shadow-sm"
                                onClick={() => console.log("Watch Now clicked")}
                            >
                                <FaPlay /> Watch Now
                            </Button>

                            <Button
                                variant="outline-light"
                                size="lg"
                                className="px-4 py-2 d-flex align-items-center gap-2 fw-bold"
                                onClick={() => console.log("Download clicked")}
                            >
                                <FaDownload /> Download
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}