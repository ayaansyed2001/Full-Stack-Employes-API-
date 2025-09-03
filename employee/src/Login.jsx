import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [credientials, setCredential] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setCredential((old) => ({
      ...old,
      [name]: value
    }));
  };

  const login =  (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/login', { email: credientials.email, password: credientials.password })
      .then((res) => {
        if (res.data === '') {
          console.log(res);
          alert("Invalid Credential");
        } else {
          //this will navigate to the dashboard
          navigate('/dashboard');
        }
      })
      .catch(error => {
        console.error("Login failed:", error);
        alert("Login failed!"); // Notify user of failed login
      });
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-200 to-yellow-200 pt-24">
      <form className="backdrop-blur-xl bg-white/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center max-w-md w-full mx-4 border border-white/40" onSubmit={login}>
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-6">
          <a href="/" className="hover:text-pink-600 transition-colors cursor-pointer">
            Employee Management System
          </a>
        </h2>
        <input
          type="email"
          name="email"
          value={credientials.email}
          onChange={inputHandler}
          placeholder="Email"
          required
          className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <input
          type="password"
          name="password"
          value={credientials.password}
          onChange={inputHandler}
          placeholder="Password"
          required
          className="w-full mb-6 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <button
          type="submit"
          className="bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-yellow-500 transition font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
        >
          Login
        </button>
        <div className="mt-4 text-sm text-pink-700">
          Don't have an account?{" "}
          <a href="/register" className="text-purple-800 hover:underline font-semibold">
            Register
          </a>
        </div>
      </form>
    </div>
  );
}

export default Login;