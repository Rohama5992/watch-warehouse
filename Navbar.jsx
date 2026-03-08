import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { ThemeContext } from "../../context/ThemeContext";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaSun, FaMoon } from "react-icons/fa";

const Navbar = () => {
  const {cart} = useContext(CartContext);
  const {darkMode,toggleTheme} = useContext(ThemeContext);

  const totalItems = cart.reduce((a,b)=>a+b.qty,0);

  return (
    <div className={`flex justify-between items-center p-4 shadow ${darkMode?"bg-gray-800 text-white":"bg-white text-black"}`}>
      <Link to="/" className="text-2xl font-bold">ChronoVault</Link>

      <div className="flex items-center gap-6">
        <button onClick={toggleTheme} className="text-xl">
          {darkMode?<FaSun/>:<FaMoon/>}
        </button>

        <Link to="/cart" className="relative text-xl">
          <FaShoppingCart/>
          {totalItems>0 && <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">{totalItems}</span>}
        </Link>
      </div>
    </div>
  )
}

export default Navbar;