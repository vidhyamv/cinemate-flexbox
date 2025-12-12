import React, { useEffect } from 'react'
import PageNotFoundImage from './../assets/pagenotfound.webp'
import {Button} from './../components'
import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle';

function PageNotFound({title}) {

  console.log(title)

  useTitle(title);

  return (
    <main className='min-h-90vh max-w-7xl mx-auto p-3 pt-24'>
        <section className='flex justify-items-center flex-col px-2'>
          <div className='flex justify-items-center items-center flex-col my-4'>
            <p className='text-7xl text-gray-700 font-bold my-10 dark:text-white'>404, Oops!</p>
            <div className='max-w-lg'>
              <img className="rounded" src={PageNotFoundImage} alt="404 Page Not Found" />
            </div>
          </div>
          <div className='flex flex-col items-center my-4 justify-center'>
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </section>
    </main>
  )
}

export default PageNotFound
