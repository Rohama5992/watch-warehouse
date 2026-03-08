import { useContext } from "react";
import { CartContext } from "../context/CartContext"; // <- correct path
import { Link } from "react-router-dom";

const ProductCard = ({ watch }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:scale-105 transition">
      <Link to={`/products/${watch.id}`}>
        <img src={watch.image} className="h-48 w-full object-cover"/>
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{watch.name}</h3>
        <p className="text-gray-600">${watch.price}</p>
        <button onClick={()=>addToCart(watch)} className="mt-2 bg-black text-white w-full py-2 rounded hover:bg-gray-800">
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard;