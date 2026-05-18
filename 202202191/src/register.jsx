import React, { useState } from "react";
import "./register.css";

export default function Register() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("ID:", id, "PASSWORD:", password, "NAME:", name, "PHONE:", phone);
  };

  return (
    <div className="register-wrapper">
      <div className="register-page">
        <h1 className="register-title">회원가입</h1>
        <form className="register-form-wrapper" onSubmit={handleSubmit}>
          <div className="register-form">
            <div className="register-field">
              <label className="register-label" htmlFor="id">ID</label>
              <input id="id" type="text" className="register-input"
                value={id} onChange={(e) => setId(e.target.value)} />
            </div>
            <div className="register-field">
              <label className="register-label" htmlFor="password">PASSWORD</label>
              <input id="password" type="password" className="register-input"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="register-field">
              <label className="register-label" htmlFor="name">NAME</label>
              <input id="name" type="text" className="register-input"
                value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="register-field">
              <label className="register-label" htmlFor="phone">PHONE NUMBER</label>
              <input id="phone" type="tel" className="register-input"
                value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="register-button">회원가입</button>
        </form>
      </div>
    </div>
  );
}