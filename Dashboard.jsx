import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { watches } from "../data/watches";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { cart, totalPrice } = useContext(CartContext);
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div className="bg-blue-500 text-white p-6 rounded shadow" whileHover={{ scale:1.05 }}>
        <h3 className="text-xl font-bold">Total Products</h3>
        <p className="text-3xl mt-2">{watches.length}</p>
      </motion.div>

      <motion.div className="bg-green-500 text-white p-6 rounded shadow" whileHover={{ scale:1.05 }}>
        <h3 className="text-xl font-bold">Items in Cart</h3>
        <p className="text-3xl mt-2">{cart.length}</p>
      </motion.div>

      <motion.div className="bg-purple-500 text-white p-6 rounded shadow" whileHover={{ scale:1.05 }}>
        <h3 className="text-xl font-bold">Cart Total</h3>
        <p className="text-3xl mt-2">${totalPrice}</p>
      </motion.div>
    </div>
  )
}

export default Dashboard;