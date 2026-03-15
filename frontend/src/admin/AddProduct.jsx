import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const navigate = useNavigate();

  function handleChange(evt) {
    setForm({
      ...form,
      [evt.target.name]: evt.target.value,
    });
  }

  async function handleSubmit(evt) {
    evt.preventDefault();
    try {
      await api.post("/products/add", form);
      alert("✅Product added successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.log("⚠️ERROR adding product:", error);
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold m-6">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
            placeholder={key}
            className="w-full p-2 border border-gray-300 rounded"
          />
        ))}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
