import React, { useEffect } from 'react'

function useTitle(title) {

  useEffect(() => {
    document.title = title;
  });

  return 
}

export default useTitle
