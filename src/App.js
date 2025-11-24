// import logo from './logo.svg';
import React from 'react';
import './App.css';
import Navbar from './components/navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/HeroSection/footer';
function App() {
  return (
    <div>
      <Navbar />
      <div className='main'>
      <HeroSection />
      <Footer />
      </div>
    </div>
  );
}

export default App;
