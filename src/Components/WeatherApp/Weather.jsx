import axios from "axios"
import './Weather.css'
import { useState } from "react"
const Weather = ()=>{
    let a = 'Weather App'
    const[city,setCity]=useState();
    const[weather,setWeather]=useState();

   

    const fetchWeather =async ()=>{
          try {
            const response =await axios.get(`https://v1.nocodeapi.com/karthik8548/ow/ykqxiiqbPGHGDwvJ/byCityName?q=${city}`)
            setWeather(response.data);
            
        } catch (error) {
            console.log('error fetching weather data',error);
        }
    }

    const handleClick = ()=>{
        fetchWeather();
    }

    return(
        <>
        <div className="container85">
            <h1>{a}</h1>
            <input 
            type="text" 
            placeholder='Enter City' 
            value={city}
            onChange={(e)=>{setCity(e.target.value)}}
            />

            <button onClick={handleClick}>Check Weather</button>
            {weather && <>
                <div className="weather-info">
                    <div>City Name   :{weather.name} </div>
                    <div>City Temp   :{(weather.main.temp - 273.15).toFixed(0)}°C</div>
                    <div>City Weather:{weather.weather[0].main}</div>
                    <div>Wind Speed  :{weather.wind.speed}</div>
                    <div>Wind deg    :{weather.wind.deg}</div>
                </div>
            </>}
        </div> 
        </>
        
        
    )
}
export default Weather