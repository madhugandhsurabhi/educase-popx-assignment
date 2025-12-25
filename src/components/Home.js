import React from 'react'
import Button from './Button'
import Button1 from './Button1'
import "./Home.css"


const Home = () => {
  return (
    <div>
      <h1>Welcome to PopX</h1>
      <p id='para'>Lorem ipsum, dolor sit amet,</p>
      <p id='para1'>consectetur adipisicing elit.</p>
       <Button />
       <Button1 />
    </div>
  )
}

export default Home
