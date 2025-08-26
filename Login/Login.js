import React from 'react'
import './Login.css';
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate();
  const handleHome=()=>{
    navigate("/home")
  }
  const handleSignup=()=>{
    navigate("/signup")
  }
  return (
    <>
    <div className='p1'>
      {/* <center> */}
      

       <h1 style={{position:"relative",marginLeft:"730PX"}}>WALLET-FRIENDLY FEAST</h1>
        <div className='div1'>
        <center>

        <h1>LOGIN PAGE</h1>
        <form>
            <label>Username : </label>
            <input type="text"></input><br></br><br></br>
            <label>Password :   </label>
            <input type="password"></input><br></br><br></br>
            
          </form>
        <button onClick={handleHome} className='login'>Login</button><br></br><br></br>
        <button  onClick={handleSignup} className='login'>Forget Password</button>
        </center>
        </div>
        {/* <center>
        <h1>LOGIN PAGE</h1>
        <form>
            <label>Username : </label>
            <input type="text"></input><br></br><br></br>
            <label>Password :   </label>
            <input type="password"></input><br></br><br></br>
            
          </form>
        <button style={{color:"green"}} onClick={handleHome}>Login</button><br></br><br></br>
        <button style={{color:"green"}} onClick={handleSignup}>Forget Password</button>
        </center> */}
    </div>
    </>
  )
}

export default Login