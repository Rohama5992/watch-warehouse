import { useParams } from "react-router-dom";
import { watches } from "../data/watches";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const watch = watches.find((w) => w.id === parseInt(id));

  if (!watch) return <div className="p-6">Product not found</div>;

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6">
      <img src={watch.image} className="w-full md:w-1/2 rounded-xl" />
      <div className="flex-1">
        <h2 className="text-3xl font-bold mb-4">{watch.name}</h2>
        <p className="text-gray-600 mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luxury watch
          with premium build and style.
        </p>
        <p className="text-xl font-semibold mb-4">${watch.price}</p>
        <button
          onClick={() => addToCart(watch)}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;