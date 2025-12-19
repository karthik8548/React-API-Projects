import React, { useState } from 'react'
import './Movie.css'
import axios from 'axios'

const Movie = () => {
  let [movie, setmovie] = useState("")
  let [result, setresult] = useState(null)

  let handleMovie = (event) => {
    setmovie(event.target.value)
  }

  const fectData = async () => {
    try {
      let response = await axios.get(`http://www.omdbapi.com/?t=${movie}&apikey=6ca87207`)
      setresult(response.data)
    } catch (error) {
      console.log('error fetching data', error);
    }
  }

  const handleClick = () => {
    fectData()
  }
  return (
    <>
      <div className="movie-container">
        <h1>Find Movies Here 👇</h1>
        <div className="movie-searchBar">
          <input type="text" placeholder='enter movie name' value={movie} onChange={handleMovie} />
          <button onClick={handleClick}>Search</button>
        </div>

        {/* //! FETCHING MOVIE DETAILS */}
        {result && result.Response !== "false" && (
          <div className="movie-result">
            <h2>{result.Title}</h2>
            <img src={result.Poster} alt='Poster' />
            <p><b>Genre:</b> {result.Genre}</p>
            <p><b>Actors:</b> {result.Actors}</p>
            <p><b>IMDB Rating:</b> {result.imdbRating}</p>
            <p>{result.Plot}</p>
          </div>
        )}

        {/* //! IF MOVIE NOT FOUND */}
        {result && result.Response === "false" && (
          <h1 style={{ color: "red" }}>MOVIE NOT FOUND</h1>
        )}
      </div>
    </>
  )
}

export default Movie