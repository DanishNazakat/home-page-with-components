import React  from "react";
import "./style.css"
// import button from "../../button";
import Button from "../../button";

export default function Footer(){
    return(
       <footer className="footer">
        <div className="footer-left">
          DanishNazakat
        </div>

        <div className="footer-right">
        </div>
          © 2025 All Rights Reserved
          <div className="footerBTN">
            <Button name='login' />
            <Button name='signup' />


          </div>
      </footer>

    )
}