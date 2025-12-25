import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Button.css"

const Button = () => {
    const navigate = useNavigate()

    const routeChange = () =>{
        navigate('/signup')
    }

   


  return (
    <div>
      <button className='btn' onClick={routeChange} >Create Account</button>
      
    </div>
  )
}

export default Button
