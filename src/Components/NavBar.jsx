import React from 'react'
import { NavLink } from 'react-router-dom'
import '../assets/Styles/Navbar.css'

const NavBar = () => {
  return (
    <>
    <div className="nav-bar">
        <ul>
               <li><NavLink to='/'>Home</NavLink></li> 
                <li><NavLink to='/weather'>Weather</NavLink></li>
                <li><NavLink to='/movie'>Movie</NavLink></li>
                <li><NavLink to='/music'>Music</NavLink></li>
                <li><NavLink to='/qrcode'>QrCode</NavLink></li>
                <li><NavLink to='/ai'>ChatAi</NavLink></li>

        </ul>
    </div>
    </>
  )
}

export default NavBar