import React, { useState } from 'react'
import './Music.css'

const Music = () => {
    let [tracks, setTracks] = useState([])
    let [songs, setsongs] = useState('')

    let gettracks = async () => {
        let data = await fetch(`https://v1.nocodeapi.com/karthik8548/spotify/OeJuTnGtTYnLlQbg/search?q=${songs}&type=track`)
        let convertedData = await data.json()
        console.log(convertedData);
        console.log(convertedData.tracks.items);
        setTracks(convertedData.tracks.items)
    }
    return (
        <>
            <div className="container">
                <h1>ChalaBeGaana Music App 🎧</h1>
                <input type="text" placeholder='Search Here' value={songs} onChange={(e) => { setsongs(e.target.value) }} />
                <button onClick={gettracks}>Search</button>

                <div className="container2">
                    {tracks.map((elem) => {
                        return (
                            <div className="card" key={elem.id}>
                                <img src={elem.album.images[0].url} alt='' />
                                <h2>{elem.name}</h2>
                                <p>Artist:{elem.artists[0].name}</p>
                                <p>Release date: {elem.album.release_date}</p>
                                <audio src={elem.preview_url} controls></audio>
                                <a href={elem.external_urls.spotify} target='blank'>Get Full Song</a>
                            </div>
                        )
                    })}
                </div>
            </div>

        </>
    )
}

export default Music