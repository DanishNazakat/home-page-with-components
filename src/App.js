// import logo from './logo.svg';
import React from 'react';
import './App.css';
import Navbar from './components/navbar';
import HeroSection from './components/HeroSection';
function App() {
  return (
    <div>
      <Navbar />
      <div className='main'>
      <HeroSection />

      <h1>Hello world</h1>
      </div>
    </div>
  );
}

export default App;
