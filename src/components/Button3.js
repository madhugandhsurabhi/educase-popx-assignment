import React from 'react'
import "./Button3.css"
import { useNavigate } from 'react-router-dom'


const Button3 = () => {
    const navigate = useNavigate()
    const handleClick = () =>{
        navigate('/settings')

    }
  return (
    <div>
      <button onClick={handleClick} className='btn4'>Create Account</button>
    </div>
  )
}

export default Button3
