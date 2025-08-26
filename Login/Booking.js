import React from 'react'
import './Booking.css';
import { useNavigate } from 'react-router-dom'

const Booking = () => {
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
       <center>
        <h1>LOGIN PAGE</h1>
        
            <label>Username : </label>
            <input type="text"></input><br></br>
            <label>Password :   </label>
            <input type="password"></input><br></br><br></br>
            
          
        
        <button style={{color:"green"}} onClick={handleHome}>Login</button>
        <button style={{color:"green"}} onClick={handleSignup}>Forget Password</button>
        
        </center>
    </div>
    </>
  )
}

export default Booking
