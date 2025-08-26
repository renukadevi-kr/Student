import React from 'react'
import './Home.css'
import { useNavigate } from 'react-router-dom'
const Home = () => {
  const navi = useNavigate();
  const handlechange = () =>{
    navi("/about");
  }
  const handlechange1 = () =>{
    navi("/contact");
  }
  const handlechange2 = () =>{
    navi("/Feature");
  }
  return (
   
    <>
    <div className='bgd'>
      {/* <img className="l1" src='https://static.vecteezy.com/system/resources/thumbnails/027/450/233/small_2x/classroom-interior-with-school-desks-chairs-and-green-board-empty-school-classroom-photo.jpg' alt=""/> */}
      <br></br>
      {/* <img  id="rr"src="https://img.freepik.com/premium-vector/businessmen-holding-coins-putting-them-piggy-bank-strategy-saving-money-investing-future-save-money-concept-trend-modern-vector-flat-illustration_923732-1461.jpg" alt="aaa"></img> */}
      <div id="gg">
        <a><h2 id="i1">Home</h2></a>
        <a><h2 id="i2" onClick={handlechange}>About us</h2></a>
        <a><h2 id="i2" onClick={handlechange1}>Contact</h2></a>
        <a><h2 id="i2" onClick={handlechange2}>Features</h2></a>
      </div>
      <h1 id="ni">SMART BUDGETS ,SMART BITES</h1>
    </div>
    </>
  )
}

export default Home