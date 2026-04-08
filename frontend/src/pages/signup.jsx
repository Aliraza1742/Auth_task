import { useState } from "react";
import { signup, googleAuth } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import jwtDecode from "jwt-decode";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signup(form);

      if (res.data?.token && res.data?.user) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Signup successful");
        navigate("/dashboard");
        return;
      }

      alert("Signup successful");
      navigate("/");
    } 
    catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      
      const res = await googleAuth({
        id: decoded.sub,
        email: decoded.email,
        name: decoded.name,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Google signup successful");
      navigate("/dashboard");
    } catch (err) {
      alert("Google signup failed");
      console.error(err);
    }
  };

  const handleGoogleError = () => {
    alert("Google signup failed");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-500 py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8 border-3 border-amber-900 ">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Sign Up</h1>
        <form onSubmit={handleSubmit} className="space-y-4 bg">
          <input
            placeholder="Name"
            type="text"
            required
            onChange={e => setForm({...form, name: e.target.value})}
            className="auth-input w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900"
          />
          <input
            placeholder="Email"
            type="email"
            required
            onChange={e => setForm({...form, email: e.target.value})}
            className="auth-input w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900"
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={e => setForm({...form, password: e.target.value})}
            className="auth-input w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900"
          />
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition">
            Sign Up
          </button>
        </form>

        <div className="my-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-blue-500 hover:text-blue-700 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}