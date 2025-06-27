import React, { use } from "react";
import { AuthContext } from "../Provider/AuthContext";

const Register = () => {

    const userInfo = use(AuthContext);
    console.log(userInfo)
  const handleRegister = (e) => {

    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newRegister = Object.fromEntries(formData.entries());
    console.log(newRegister);

    //send data to datbase
    fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newRegister),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('after submitr' ,data);
      });
  };
  return (
    <div className="w-5/12 mx-auto">
      <div className="">
        <form onSubmit={handleRegister} className="card-body">
          <label className="label">Name</label>
          <input type="text" className="input" name="name" placeholder="name" />
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            name="email"
            placeholder="Email"
          />
          <label className="label">Photo</label>
          <input
            type="text"
            className="input"
            name="photo"
            placeholder="photo url"
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            name="password"
            placeholder="Password"
          />

          <button className="btn btn-neutral mt-4 w-full">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
