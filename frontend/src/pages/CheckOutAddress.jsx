import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

function CheckOutAddress() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  function handleChange(evt) {
    setForm({
      ...form,
      [evt.target.name]: evt.target.value,
    });
  }

  async function saveAddress(evt) {
    evt.preventDefault();
    // recommended- try/catch
    await api.post(`/address/add`, {
      ...form,
      userId,
    });
    navigate("/checkout");
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Delivery Address</h1>
      {Object.keys(form).map((field) => (
        <input
          key={field}
          name={field}
          placeholder={field}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      ))}
      <button
        onClick={saveAddress}
        className="w-full bg-blue-500 text-white p-2 rounded">
        Save Address
      </button>
    </div>
  );
}

export default CheckOutAddress;
