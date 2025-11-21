
import React from 'react'
import "./style.css"
import logo from './images/logo.svg';


export default function Navbar() {
  return (
    <div className='navbar'>
        <img src={logo} alt="" />
        <ul>
            <li>home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Services</li>
        </ul>
        <button>Login</button>
    </div>

  )
}
