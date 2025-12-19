

import { useState } from 'react'
import './App.css'
import Ai from './Components/ChatbotApp/Ai'
import Login from './Components/LoginPage/Login'
import Music from './Components/MusicApp/Music'
import Movie from './Components/MoviesApp/Movie'
import Weather from './Components/WeatherApp/Weather'
import QrCode from './Components/QR_code/QrCode'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import NavBar from './Components/NavBar'
import Home from './Components/Home'

function App() {

  return (
    <>
      <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/weather' element={<Weather/>}/>
        <Route path='/movie' element={<Movie/>}/>
        <Route path='/ai' element={<Ai/>}/>
        <Route path='/music' element={<Music/>}/>
        <Route path='/qrcode' element={<QrCode/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
