import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-white rounded-lg p-4 md:flex md:items-center md:justify-between md:p-6 dark:bg-gray-800">
      <span className="text-sm text-gray-500 dark:text-gray-400 text-body sm:text-center dark:text-gray-400">© 2023 <Link to="/" className="hover:underline">Cinemate</Link>. All Rights Reserved.</span>
      <ul className="flex flex-wrap items-center mt-3 text-sm text-gray-500 dark:text-gray-400 text-body sm:mt-0">
        <li>
          <a href="" target='_blank' className="hover:underline me-4 md:me-6" rel="noreferrer">Instagram</a>
        </li>
        <li>
          <a href="#" target='_blank' className="hover:underline me-4 md:me-6" rel="noreferrer">LinkedIn</a>
        </li>
        <li>
          <a href="#" target='_blank' className="hover:underline me-4 md:me-6" rel="noreferrer">Twitter</a>
        </li>
        <li>
          <a href="#" target='_blank' className="hover:underline" rel="noreferrer">YouTube</a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer
