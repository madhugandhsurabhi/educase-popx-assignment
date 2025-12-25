import React from 'react'
import './Signup.css'
import Button3 from './Button3'

const Signup = () => {
  return (
    <>
    <div>
    
    <h2 className='heading2'>Create your <br /><span>PopX account</span></h2>
      <form>
        <div >
        
  <label className='signup'>
    Full Name</label><br />
    <input className='signup' type="text" name="name" />
  <br />
  <label className='signup'>
    Phone number</label><br />
    <input className='signup' type="text" number="number" /><br />
  
   <label className='signup'>
    Email address</label><br />
    <input className='signup' type="text" name="email" /><br />
  
   <label className='signup'>
    Password</label><br />
    <input className='signup' type="password" name="password" /><br />
  
   <label className='signup'>
    Company name</label><br />
    <input className='signup' type="text" company-name="company-name" /><br />
   <label className='signup'>Are you an agency?</label><br />
   
 <div className="radio-group">
  <label className="radio-wrapper">
    <input type="radio" name="agency" />
    <span className="custom-radio"></span>
    No
  </label>

  <label className="radio-wrapper">
    <input type="radio" name="agency" />
    <span className="custom-radio"></span>
    Yes
  </label>
</div>
    </div>
   </form>
   <Button3/>
   </div>
   
    </>
   
  )
}

export default Signup
