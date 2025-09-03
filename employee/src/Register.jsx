import { useState } from "react";
import axios from "axios";

function Register() {
  const [credentials, setCredentials] = useState({

    name: "",
    email: "",
    password: ""
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setCredentials((old) => ({
      ...old,
      [name]: value
    }));
  };


  const register = async (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/register', credentials)
      .then(response => {
        console.log("Registration successful:", response.data);
      })
      .catch(error => {
        console.error("Registration failed:", error);
      });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-200 to-yellow-200 pt-24">
      <form className="backdrop-blur-xl bg-white/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center max-w-md w-full mx-4 border border-white/40" onSubmit={register}>
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-6">
          Register
        </h2>
        <input
          type="text"
          name="name"
          value={credentials.name}
          onChange={inputHandler}
          placeholder="Name"
          required
          className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <input
          type="email"
          name="email"
          value={credentials.email}
          onChange={inputHandler}
          placeholder="Email"
          required
          className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <input
          type="password"
          name="password"
          value={credentials.password}
          onChange={inputHandler}
          placeholder="Password"
          required
          className="w-full mb-6 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <button
          type="submit"
          className="bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-yellow-500 transition font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
        >
          Register
        </button>
        <div className="mt-4 text-sm text-pink-700">
          Already have an account?{' '}
          <a href="/login" className="text-purple-800 hover:underline font-semibold">
            Login
          </a>
        </div>
      </form>
    </div>
  );
}

export default Register;
