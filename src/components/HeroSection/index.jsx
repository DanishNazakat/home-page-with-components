import React from "react";
import "./style.css"
export default function HeroSection () {
    return(
       <div  className="HeroSection">
         <div>
            <h2>Practice Class </h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt nostrum in earum, consectetur, dolorem reiciendis voluptatum odio porro repellat labore doloremque, velit soluta quod dolores rem quas facilis optio nemo?</p>
            <button>Learn with Us</button>
        </div>
        <div className="HeroSectionImage">
            <img src="https://www.google.com/imgres?q=react&imgurl=https%3A%2F%2Fopensource.fb.com%2Fimg%2Fprojects%2Freact.jpg&imgrefurl=https%3A%2F%2Fopensource.fb.com%2Fprojects%2Freact%2F&docid=cjCUSXzUmrgBFM&tbnid=vGussRp5WS5SjM&vet=12ahUKEwjE_7mm4IKRAxVZTkEAHa-NA6EQM3oECB0QAA..i&w=760&h=480&hcb=2&ved=2ahUKEwjE_7mm4IKRAxVZTkEAHa-    " alt="" />
        </div>
       </div>
    )
}