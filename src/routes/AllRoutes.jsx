import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MovieList, MovieDetail, Search, PageNotFound } from './../pages'

function AllRoutes() {
  return (
    <Routes>
        <Route path="" element={<MovieList apiPath="movie/now_playing" title="Home" />} />
        <Route path="movie/popular" element={<MovieList apiPath="movie/popular" title="Popular / Cinemate" />} />
        <Route path="movie/top" element={<MovieList apiPath="movie/top_rated" title="Top Rated / Cinemate" />} />
        <Route path="movie/upcoming" element={<MovieList apiPath="movie/upcoming" title="Upcoming / Cinemate" />} />
        <Route path="movie/:id" element={<MovieDetail />} />
        <Route path="search" element={<Search apiPath="search/movie" />} />
        <Route path="*" element={<PageNotFound title="Page Not Found / Cinemate" />} />
    </Routes>
  )
}

export default AllRoutes
