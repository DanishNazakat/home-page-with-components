
import React from 'react'
import "./style.css"
import logo from './images/logo.svg';
import Button from '../button';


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
        <Button name="LogIn" />
    </div>

  )
}
