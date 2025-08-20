import { useState } from "react";

export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    password: "",
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      fullName: "",
      userName: "",
      password: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">User Name</label>
        {/*htmlFor in label and id in input helps when we click in Full Name it directs into the input */}
        <input
          type="text"
          placeholder="Enter your user name"
          value={formData.userName}
          id="username"
          name="userName"
          onChange={handleInputChange}
        />
        <br />
        <br />
        <label htmlFor="fullName">Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={formData.fullName}
          id="fullName"
          name="fullName"
          onChange={handleInputChange}
        />
        <br />
        <br />
        <label htmlFor="password">password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          id="password"
          name="password"
          onChange={handleInputChange}
        />
        <button>Submit</button>
      </form>
    </>
  );
}
