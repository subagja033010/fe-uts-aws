import { useState } from "react";
import { API_BASE_URL } from "../services/api";
import { setToken } from "../services/auth";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    // Validasi: Cek apakah email atau password kosong
    if (!email || !password) {
      alert("Login tidak berhasil");
      return; // Hentikan eksekusi fungsi jika salah satu field kosong
    }

    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      setToken(data.token);
      alert("Login sukses!");
      window.location.href = "/";
    } else {
      alert(data.msg);
    }
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <div className="container max-w-full sm:max-w-lg mx-auto flex-1 flex flex-col items-center justify-center px-4">
        <div className="bg-white px-6 py-12 rounded-sm shadow-md text-black w-full border border-gray-200">
          <h1 className="mb-8 text-3xl text-center font-serif">E-Basura</h1>
          <input type="text" className="block border border-gray-200 bg-gray-50 w-full p-3 rounded mb-4 text-sm" name="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

          <input type="password" className="block border border-gray-200 bg-gray-50 w-full p-3 rounded mb-4 text-sm" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

          <button onClick={login} className="w-full text-center py-3 rounded bg-blue-500 text-white hover:bg-blue-600 focus:outline-none my-1 font-semibold">
            Log In
          </button>
        </div>

        <div className="text-grey-dark mt-4 bg-white border border-gray-200 w-full text-center p-4 rounded-sm shadow-md">
          Don't have an account?{" "}
          <Link className="no-underline border-b border-blue-500 text-blue-500 font-semibold" to="/register">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
