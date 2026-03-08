import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const CartBadge = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <Link to="/cart" className="relative text-xl">
      <FaShoppingCart />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
          {totalItems}
        </span>
      )}
    </Link>
  )
}

export default CartBadge;