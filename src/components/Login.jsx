import React from "react";
import Button2 from "./Button2";
import "./Login.css"

const Login = () => {
  return (
    <div>
      <h2 className="heading">Signin to your <br />PopX account</h2>
      <p id="para2" >Lorem ipsum dolor sit amet,</p>
      <p id="para3"> consectetur adipisicing elit.</p>
      <div className="form-group">
        <div className="login"><label className="signin">
          Email Address</label><br />
          <input id="inp1" className="signin" type="text" email="email" placeholder="Enter email address" /><br />
       
        <label className="signin">
          Password </label><br />
          <input id="inp2" className="signin" type="password" password="password" placeholder="Enter password" /><br /></div>
       
      </div>
      <Button2/>
    </div>
  );
};

export default Login;
