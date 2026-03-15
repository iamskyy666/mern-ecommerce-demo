import { useParams } from "react-router";

function OrderSuccess() {
  const { id } = useParams();
  const goHome = () => {
    window.location.href = "/";
  };
  return (
    <div className="max-w-xl mx-auto p-6 text-center">
      <h1 className="">Order placed successfully!</h1>
      <p className="mt-4">
        Your ORDER ID:
        <span className="font-semibold">{id}</span>
      </p>
      <button
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded"
        onClick={goHome}>
        Continue Shopping 🛍️
      </button>
    </div>
  );
}

export default OrderSuccess;
