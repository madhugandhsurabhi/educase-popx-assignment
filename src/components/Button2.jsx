import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Button2.css'


const Button2 = () => {
    const navigate = useNavigate()

     const handleClick = () =>{
        navigate('/settings')
    }
  return (
    <div>
     <button className='btn2' onClick={handleClick}>Login</button> 
    </div>
  )
}

export default Button2
