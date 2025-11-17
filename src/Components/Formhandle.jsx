import React from "react";
import { useState } from "react";

const Formhandle = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    console.log("form submitted");

    setname("");
    setemail("");
    setpassword("");
  };


  return (
    <div className="form-wrapper">
      <div className="form-box">
        <h2>Create Account</h2>

        <form onSubmit={handlesubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setname(e.target.value)}
          />
          <h4>{name}</h4>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />
          <h4>{email}</h4>

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />
          <h4>{password}</h4>

          <button type="submit" onSubmit={handlesubmit}>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Formhandle;
