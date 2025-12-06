import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import usersApi from "../../api/usersApi";
import { useAuth } from "../../context/AuthContext";

function SignIn() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await usersApi.signin(form);
      const { token, user } = res.data;
      signIn({ token, user });
      navigate("/projects");
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message ||
        "Failed to sign in. Please check your email and password.";
      setError(msg);
    }
  };

  return (
    <div>
      <h2>Sign In</h2>
      <p style={{ marginBottom: "1rem", fontSize: "0.9rem" }}>
        Sign in to manage your portfolio content.
      </p>
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;
