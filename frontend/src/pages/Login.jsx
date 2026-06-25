import { useState } from "react";
import API from "../services/api";

function Login() {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response =
        await API.post(
          "/token/",
          {
            username,
            password,
          }
        );

      localStorage.setItem(
        "token",
        response.data.access
      );

      alert("Login Successful");

    } catch (error) {

      console.error(error);

      alert("Login Failed");
    }
  };

  return (
    <div className="container mt-4">

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="btn btn-primary"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;