import React from 'react'
import './Login.scss'
import plantImage from '../../../../assets/plant.png'

const Login = ({ close, openRegister }) => {
  return (
    <div className='login-main'>
      <div className="login-drawer">
        <div className="topline">
          <button onClick={close} className='closebtn'>+</button>
          <span>Login</span>
        </div>

        <img src={plantImage} alt="plant" /> 
       
        <div className='inputs'>
          <span className='welcome'>Welcome back</span>
          <input type="text" placeholder='Email'/>
          <input type="password" placeholder='Password'/>

          {/* Switch to Forgot Password in Register drawer */}
          <p 
            onClick={() => openRegister("forgot")} 
            style={{ cursor: "pointer", color: "blue" }}
          >
            Forgot password?
          </p>

          <button>Login</button>
        </div>

        <span className='register'>
          First time here?{" "}
          <span 
            onClick={() => openRegister("register")} 
            style={{ cursor: "pointer", color: "blue" }}
          >
            Create an account
          </span>
        </span>
      </div>
    </div>
  )
}

export default Login
