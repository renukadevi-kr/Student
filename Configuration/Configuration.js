import React from 'react'
 import Home from '../Home/Home'
 import { BrowserRouter , Routes , Route} from 'react-router-dom'
 import Signup from '../Signup/Signup'
 import Login from '../Login/Login'
import Input from '../Home/Input'
import Contact from '../Home/Contact'
import Feature from '../Home/Feature'
 const Configuration = () => {
   return (
     <div>
         <BrowserRouter>
         <Routes>
            <Route path="/" element={<Login/>}></Route>
             <Route path="/Signup" element={<Signup/>}></Route>
             <Route path="/Home" element={<Home/>}></Route>
             <Route path="/about" element={<Input/>}></Route>
             <Route path="/contact" element={<Contact/>}></Route>
             <Route path="/Feature" element={<Feature/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
   )
 }

 export default Configuration



 
