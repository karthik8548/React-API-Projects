import React, { useState } from 'react'
import './Ai.css'
import axios from 'axios'

const Ai = () => {
    let [question,setquestion]=useState("")
    let [answer,setanswer]=useState("")

    let generateAnswer = async () => {
        setanswer('loading...');
       const response = await axios({
            url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDBkraRduLb4uY2yJXt3TBLz0XRkzjdPSk",
            method: "post",
            data: {
                "contents": [{
                    "parts": [{
                        "text": question
                    }]
                }]
            }
        })
        setanswer(response['data']['candidates'][0]['content']['parts'][0]['text']);
        console.log(response.data);
    }


    return (
        <>
        <div className="cntainer">
            <h1>Chat AI</h1>
            <input 
            type="text" 
            placeholder='Ask Anything' 
            value={question} 
            onChange={(e)=>setquestion(e.target.value)} />
            <button onClick={generateAnswer}>Generate Answer</button>
            <pre>{answer}</pre>
        </div>
        </>
        
    )
}

export default Ai