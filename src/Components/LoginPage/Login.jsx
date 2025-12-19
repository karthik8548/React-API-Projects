import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  let [login, setLogin] = useState(true)

  let[formdata,setFormdata]=useState({
    username:'',
    email:'',
    pass:''
  })

  let handleChange=(e)=>{
      setFormdata({...formdata,[e.target.name]:e.target.value})
  }

  const navigate = useNavigate()
  let[user,setUser]=useState('')
  let handleSubmit=(e)=>{
      e.preventDefault()
      setUser(formdata)
      if(user.username=='karthik' && user.pass=='qwerty'){
        navigate('/')
      } else{
        alert('Login Failed. Please try again')
      }

  }

  return (
    <>
      <div className="container48">
        <div className="container1">
          <button className={login ? 'active' : ''} onClick={() => { setLogin(true) }}>LOGIN</button>
          <button className={!login ? 'active' : ''} onClick={() => { setLogin(false) }}>SIGN UP</button>
        </div>
        <div className="forms">
          {login ?
            <>
              <div className="cont1">
                <form action="" onSubmit={handleSubmit}>
                  <input type="text" placeholder='Enter Username' name='username' onChange={handleChange} required/>
                  <input type="email" placeholder='Enter email' name='email' onChange={handleChange}/>
                  <input type="password" placeholder='Enter password' name='pass'onChange={handleChange} />
                  <button>LOGIN</button>
                  <p>Not have an Acoount? <a href="#" onClick={() => setLogin(false)}>Sign Up</a></p>
                </form>

              </div>
            </>
            :
            <>
              <div className="cont1">
                <input type="text" placeholder='Enter Username' />
                <input type="email" placeholder='Enter email' />
                <input type="password" placeholder='Enter password' />
                <input type="password" placeholder='Confirm password' />
                <button>SIGN UP</button>
                <p>Already have an Acoount? <a href="#" onClick={() => setLogin(true)}>Login</a></p>
              </div>
            </>
          }
        </div>
      </div>
    </>
  )
}

export default Login