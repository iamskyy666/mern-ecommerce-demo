import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  function handleChange(evt) {
    //console.log(evt);
    setForm({
      ...form,
      [evt.target.name]: evt.target.value,
    });
  }

  async function handleSubmit(evt) {
    evt.preventDefault();
    try {
      const response = await api.post("/auth/login", form);
      // console.log(response);

      // Save token to localStorage 🟢
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userId", response.data.user.id);

      setMsg("Login successful 🎉");
      // console.log(form);

      // Redirect to Home-Page, after 1 second ⏳🏡
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      console.log("⚠️ERROR:", err);
      setMsg(
        err.response?.data?.message ||
          "Something went wrong.. Try again later ⚠️",
      );
    }
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login To Your Account 🔐
        </h2>
        {msg && (
          <div className="mb-4 text-center text-sm text-red-600 font-medium">
            {msg}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Enter Email.."
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            value={form.password}
            placeholder="Enter Password.."
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
