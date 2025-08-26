import React from 'react';
import './Signup.css';
const Signup = () => {
 
  return (
    
        <div className="signupform">
          <div className='div5'>
          <center>
          <form>
        <h2>SIGN UP PAGE</h2>

        <div className="form-list">
          <label htmlFor="Firstame"><b>Name      :     </b></label>
          <input type="text" className='h1' /><br></br><br></br>
        </div>

        <div className="form-list">
          <label htmlFor="Lastname"><b>Username:   </b></label>
          <input type="text"  className='h2'/><br></br><br></br>
        </div>

        <div className="form-list">
          <label htmlFor="email"><b>Email id     :     </b></label>
          <input type="text" className='h3' /><br></br><br></br>
        </div>


        <div className="form-list">
          <label htmlFor="password"><b>Password  :    </b></label>
          <input type="password" className='h4' /><br></br><br></br>
          
        </div>
        </form>
        </center>
          </div>
          {/* <center>
          <form>
        <h2>SIGN UP PAGE</h2>

        <div className="form-list">
          <label htmlFor="Firstame"><b>Name      :     </b></label>
          <input type="text" id="FirstName" /><br></br><br></br>
        </div>

        <div className="form-list">
          <label htmlFor="Lastname"><b>Username:   </b></label>
          <input type="text" id="Lastname" /><br></br><br></br>
        </div>

        <div className="form-list">
          <label htmlFor="email"><b>Email id     :     </b></label>
          <input type="text" id="email" /><br></br><br></br>
        </div>


        <div className="form-list">
          <label htmlFor="password"><b>Password  :    </b></label>
          <input type="password" id="password" /><br></br><br></br>
          
        </div>
        </form>
        </center> */}
        
        
      </div>
      );
};

export default Signup;