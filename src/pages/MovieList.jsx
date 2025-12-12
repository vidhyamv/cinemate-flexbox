import { useEffect } from "react";
import { Banner, Card } from "../components"
import useFetch from '../hooks/useFetch';
import useTitle from '../hooks/useTitle';

function MovieList({apiPath, title}) {

  const { data:movies } = useFetch(apiPath);

  useTitle(title);

  return (
    <>
      <main className='min-h-90vh max-w-7xl mx-auto p-6 pt-24'>
        {/* <Banner /> */}
        <section className='max-w-7xl mx-auto py-7'>
          <div className='grid grid-cols-1 justify-center justify-items-center gap-6 lg:grid-cols-3 other:grid-cols-2'>
          { movies.map((movie) =>
            <Card key={movie.id} movie={movie} />
          )}
          </div>
        </section>
      </main>
    </>
  )
}

export default MovieList
