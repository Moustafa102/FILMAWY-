import axios from 'axios'
import React from 'react'
import store from '../Store'
import { changeLoader } from '../Store/Slices/loader'

export const axiosInstance = axios.create({
    baseURL: 'https://api.themoviedb.org/3/',
    params: {
        api_key: '3b1c64edce94bda60d3fdfdb2d53a328',
    },
})



axiosInstance.interceptors.request.use((req)=> {

    if (req.url !== 'login' && req.url !== 'register') {
        req.headers.Authorization = '65698562665'


        store.dispatch(changeLoader(true))

    return req
    } (error) => {
        return Promise.reject(error)
    }
})

axiosInstance.interceptors.response.use((res) => {

    store.dispatch(changeLoader(false))
    return res
}, (error) => {
    return Promise.reject(error)
})
