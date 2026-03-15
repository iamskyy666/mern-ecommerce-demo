import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api/axios";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const allowedFields = [
    "title",
    "description",
    "price",
    "category",
    "image",
    "stock",
  ];

  //   async function loadProduct() {
  //     const resp = await api.get("/products");
  //     const product = resp.data.find((p) => p.id === parseInt(id));
  //     setForm(product);
  //   }

  function handleChange(evt) {
    //console.log(evt);
    setForm({
      ...form,
      [evt.target.name]: evt.target.value,
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/products/update/${id}`, form);
      alert("✅Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.log("⚠️ERROR updating product:", error);
    }
  };

  //   useEffect(() => {
  //     loadProduct();
  //   },[]);

  useEffect(() => {
    async function loadProduct() {
      const resp = await api.get("/products");
      //const product = resp.data.find((p) => p._id === parseInt(id));
      const product = resp.data.find((p) => p._id === id);
      if (product) {
        setForm(product);
      }
    }

    loadProduct();
  }, [id]);

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Edit Product - {form.title}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {allowedFields.map((key) => (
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
          Update Product
        </button>
      </form>
    </div>
  );
}
