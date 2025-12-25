import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Button1.css"

const Button1 = () => {
    const navigate = useNavigate()

     const handleClick = () =>{
        navigate('/login')
    }
  return (
    <div>
     <button className='btn1' onClick={handleClick} >Already Registered? Login</button> 
    </div>
  )
}

export default Button1
