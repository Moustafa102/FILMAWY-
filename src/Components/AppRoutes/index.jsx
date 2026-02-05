import { BrowserRouter, Route, Routes } from 'react-router'
import Header from '../Header'
import Footer from '../Footer'
import Movies from '../../Pages/Movies'
import Login from '../../Pages/Login'
import Register from '../../Pages/Register'
import Favorit from '../../Pages/Favorits'
import NotFound from '../../Pages/NotFound'
import MovieDetails from '../../Pages/Movies/details'
export default function AppRoutes() {
    return (


        <BrowserRouter>
            <Header />

            <Routes>

                <Route path='/' element={<Movies />} ></Route>
                <Route path='/movies' element={<Movies />} ></Route>
                <Route path='/movies-details/:id' element={<MovieDetails/>} ></Route>
                <Route path='/login' element={<Login />} ></Route>
                <Route path='/register' element={<Register />} ></Route>
                <Route path='/favorite' element={<Favorit />} ></Route>
                <Route path='/*' element={<NotFound />} ></Route>


            </Routes>
            <Footer />

        </BrowserRouter>


    )
}
