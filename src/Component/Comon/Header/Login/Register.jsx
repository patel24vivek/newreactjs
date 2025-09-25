import React, { useState, useEffect } from "react";
import tableImage from '../../../../assets/table.png';
import brokenpotImage from '../../../../assets/brokenpot.png';
import './register.scss'

const Register = ({ close, initialView = "register", openLogin }) => {
  const [view, setView] = useState(initialView);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  let content;
  if (view === "register") {
    content = (
      <>
        <div className="vv"><img src={tableImage} alt="" /></div>
        <div className="inputs">
          <span className="text">Let's get your account set upsp</span>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Register</button>

          
          <p
            onClick={() => {
              close();        
              openLogin();    
            }}
            style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
          >
            Go to Login
          </p>
        </div>
      </>
    );
  } else {
    content = (
      <>
        <img src={brokenpotImage} alt="" />
        <div className="inputs">
          <span className="welcome">
            Enter your email and we'll send a link to reset your password
          </span>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Reset Password</button>

          
          <p
            onClick={() => {
              close();        
              openLogin();   
            }}
            style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
          >
            Back to Login
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="login-main">
      <div className="login-drawer">
        <div className="topline">
          <button onClick={close} className="closebtn">+</button>
          <span>{view === "register" ? "Create an account" : "Forgot Password"}</span>
        </div>
        {content}
      </div>
    </div>
  );
};

export default Register;
  