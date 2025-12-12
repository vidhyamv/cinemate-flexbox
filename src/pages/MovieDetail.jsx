import React from 'react'
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Backup from './../assets/backup-image.jpg'
import useTitle from '../hooks/useTitle';

function MovieDetail() {

  const para = useParams();
  const apiKey = import.meta.env.VITE_API_KEY;
  const url = `https://api.themoviedb.org/3/movie/${para.id}?api_key=${apiKey}`;
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchMovie() {
      try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("API response not ok: " + response.status);
        } 
        const json = await response.json();
        setData(json);
        console.log(json);
      }catch (error) {
        console.error("Fetch error:", error);
      }
    }
    fetchMovie();
  }, []);

  const title = `${data.title} / Cinemate`;
  useTitle(title);

  return (
    <main className='min-h-90vh max-w-7xl mx-auto p-3 pt-24'>
      <section>
        <div className='flex justify-around flex-wrap py-5'>
          <div className='max-w-sm h-full'>
            <img className='rounded w-full h-auto' src={data.poster_path ? `https://image.tmdb.org/t/p/w500/${data.poster_path}` : Backup} alt="" />
          </div>
          <div className="max-w-2xl text-gray-700 text-lg	 dark:text-white">
            <h1 className='text-4xl font-bold my-3 text-center lg:text-left'>{data.title}</h1>
            <p className='my-4'>{data.overview}</p>
            <p className='my-7 flex flex-wrap gap-2'>
              {data.genres && data.genres.map((genre) => (
                <span className='mr-2 border border-gray-200 rounded dark:border-gray-600 p-2' key={genre.id}>{genre.name}</span>
              ))}
            </p>
            <div className='flex items-center'>
              <svg class="w-5 h-5 text-yellow-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/>
              </svg>
              <span className='ml-2 text-gray-900 dark:text-white'>{data.vote_average}</span>
              <span className='w-1 h-1 mx-1.5 bg-gray-500 rounded-full dark:bg-gray-400'></span>
              <span className='text-gray-900 dark:text-white'>{data.popularity} reviews</span>
            </div>
            <p className='my-4'><span className='mr-2 font-bold'>Runtime: </span>{data.runtime} min.</p>
            <p className='my-4'><span className='mr-2 font-bold'>Budget: </span>{data.budget}</p>
            <p className='my-4'><span className='mr-2 font-bold'>Revenue: </span>{data.revenue}</p>
            <p className='my-4'><span className='mr-2 font-bold'>Release Date: </span>{data.release_date}</p>
            <p className='my-4'><span className='mr-2 font-bold'>IMDB Code: </span><a href={`https://www.imdb.com/title/${data.imdb_id}`} target='_blank' rel="noreferrer">{data.imdb_id}</a></p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default MovieDetail
