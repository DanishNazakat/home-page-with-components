import React from "react";
import "./style.css"
import Button from "../button";
export default function HeroSection () {
    return(
       <div  className="HeroSection">
         <div className="HeroSectionText">
            <h2>React JS </h2>
            <p>React is a free and open-source JavaScript library for building user interfaces (UIs), maintained by Meta (formerly Facebook) and a large community of individual developers and companies. It is primarily used to build single-page applications (SPAs) where data changes frequently over time</p>
            <Button  name="learn With Us"/>
        </div>
        <div className="HeroSectionImage">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzNd0m991ZXRKHwXR0_o9dgieNqM7rXy5Ubg&s"     alt="" />
        </div>
       </div>
    )
}