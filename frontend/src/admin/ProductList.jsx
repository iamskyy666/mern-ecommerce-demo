import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../api/axios";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    try {
      const resp = await api.get("/products");
      setProducts(resp.data);
      console.log(resp.data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }

  async function deleteProduct(id) {
    try {
      await api.delete(`/products/delete/${id}`);
      alert(`☑️ Product deleted successfully!`);
      loadProducts(); //! imoortant ⚠️
    } catch (error) {
      console.log(`ERROR deleting product: ${error.error}`);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Product List</h2>
        <Link
          to="/admin/products/add"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add New Product
        </Link>
      </div>
      <table className="w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-200 px-4 py-2">Title</th>
            <th className="border border-gray-200 px-4 py-2">Price</th>
            <th className="border border-gray-200 px-4 py-2">Stock</th>
            <th className="border border-gray-200 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody className="">
          {products.map((product) => (
            <tr key={product._id} className="text-center">
              <td className="border border-gray-200 px-4 py-2">
                {product.title}
              </td>
              <td className="border border-gray-200 px-4 py-2">
                {product.price}
              </td>
              <td className="border border-gray-200 px-4 py-2">
                {product.stock}
              </td>
              <td className="border border-gray-200 px-4 py-2 text-blue-500 hover:text-blue-700">
                <Link to={`/admin/products/update/${product._id}`}>Edit</Link>
                <button
                  onClick={() => deleteProduct(product._id)}
                  className="text-red-500 hover:underline px-2">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
