import React, { useEffect, useState } from 'react'

function useFetch(apiPath, query) {

  const apiKey = import.meta.env.VITE_API_KEY;
  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${apiKey}&query=${query}`;
//   if(para) {
//     url = `https://api.themoviedb.org/3/${apiPath}?api_key=${apiKey}`;
//   }
  const [data , setData] = useState([]);
//   console.log(query);

  useEffect(() => {
    async function fetchMovie() {
        try {
            const response = await fetch(url)
            if (!response.ok) {
                throw new Error("API response not ok: " + response.status);
            } 
            const json = await response.json();
            setData(json.results);
            console.log(json.results);
        }catch (error) {
            console.error("Fetch error:", error);
        }
    }
    fetchMovie();
  }, [url]);

  return { data }
}

export default useFetch
