import React from 'react'
import { Link } from 'react-router-dom';
import Backup from './../assets/backup-image.jpg'

function Card({ movie }) {

  const { id, poster_path, title, release_date } = movie;

  return (
    <>
      <div className="bg-neutral-primary-soft block max-w-sm border border-gray-200 dark:border-gray-700 rounded-lg shadow-xs">
        <Link to={`/movie/${id}`}>
          <img className="rounded-t-lg w-full h-auto" src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : Backup} alt="" />
        </Link>
        <div className="p-4 text-center dark:text-white">
          <Link to={`/movie/${movie.id}`}>
            <h5 className="mb-2 text-2xl font-semibold tracking-tight text-heading">{title}</h5>
          </Link>
          <p className="text-base mt-auto">{release_date}</p>
        </div>
      </div>
    </>
  )
}

export default Card
