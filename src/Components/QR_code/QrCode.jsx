
import React, { useState } from 'react'
import './QR_code.css'

const QrCode = () => {
    let[val,setVal]=useState([])
    let[image,setImage]=useState(null)

    let generateqr =async()=>{
      let urls = await `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${val}`
      setImage(urls)
      console.log(urls);
    }

    

  return (
    <div className="cont">
      <h1>Qr-code Generate for text</h1>
    <input type="text" placeholder='enter text ' value={val} onChange={(e)=>{setVal(e.target.value)}} />
    <button onClick={generateqr}>generate</button>
    <div className="container">
      <img src={image} alt="" />
    </div>
    </div>
  )
}

export default QrCode