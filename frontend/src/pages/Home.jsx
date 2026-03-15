import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  async function loadProducts() {
    try {
      const resp = await api.get(
        `/products?search=${search}&category=${category}`,
      );
      setProducts(resp.data);
      console.log(resp.data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }

  // ignore errors from the lint
  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login to add items to your cart! 🟢");
      return;
    }
    const resp = await api.post(`/cart/add`, { userId, productId });
    const total = resp.data.cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0,
    );
    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div>
      <h1 className="p-6">
        {/* Search */}
        <div className="mb-4 flex gap-3">
          <input
            type="text"
            placeholder="Search Products.."
            value={search}
            onChange={(evt) => setSearch(evt.target.value)}
            className="border px-3 py-2 rounded w-1/2"
          />
          {/* Category Filter */}
          <select
            value={category}
            onChange={(evt) => setCategory(evt.target.value)}
            className="border px-3 py-2 rounded">
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Music">Music</option>
            <option value="Footwear">Footwear</option>
            <option value="Clothing">Clothing</option>
          </select>
        </div>
        {/* Products Grid */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((product) => (
            <div className="">
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="border p-3 rounded shadow hover:shadow-lg transition">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-40 object-contain bg-white rounded"
                />
                <h2 className="mt-2 font-semibold text-lg">{product.title}</h2>
                <p className="text-gray-600">${product.price}</p>
              </Link>
              <button
                onClick={() => addToCart(product._id)}
                className="mt-2 w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600">
                Add To Cart
              </button>
            </div>
          ))}
        </div> */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((product) => (
            <div
              key={product._id}
              className="border p-3 rounded shadow hover:shadow-lg transition flex flex-col">
              <Link to={`/product/${product._id}`} className="flex-1">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-40 object-contain bg-white rounded"
                />

                <h2 className="mt-2 font-semibold text-lg">{product.title}</h2>

                <p className="text-gray-600">${product.price}</p>
              </Link>

              <button
                onClick={(evt) => {
                  evt.stopPropagation();
                  addToCart(product._id);
                }}
                className="mt-3 w-full bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600">
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </h1>
    </div>
  );
}
