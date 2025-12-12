import React from 'react'

function Button({children}) {
  return (
    <button className='w-64 text-xl text-white font-medium bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-lg px-2 py-2.5'>{children}</button>
  )
}

export default Button
