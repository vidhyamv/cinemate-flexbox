import { useParams, useSearchParams } from "react-router-dom";
import { Banner, Card } from "../components"
import useFetch from '../hooks/useFetch';
import useTitle from '../hooks/useTitle';

function Search({apiPath}) {

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  // console.log(query);
  const { data:movies } = useFetch(apiPath, query);

  const title = `Search result for ${query} / Cinemate`;
  useTitle(title);

  return (
    <main className='min-h-90vh max-w-7xl mx-auto p-3 pt-24'>
      <section className="py-7">
        <p className="text-3xl text-gray-700 dark:text-white">{movies.length !== 0 ? "Results for" : "No result found"} {query}</p>
      </section>
      <section className=''>
        <div className='grid grid-cols-1 justify-center justify-items-center gap-6 lg:grid-cols-3 other:grid-cols-2'>
        { movies.map((movie) =>
          <Card key={movie.id} movie={movie} />
        )}
        </div>
      </section> 
    </main>
  )
}

export default Search
