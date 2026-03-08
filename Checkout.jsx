import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {

const {cart} = useContext(CartContext);

const total = cart.reduce((acc,item)=>
acc + item.price * item.quantity
,0);

return(

<div className="p-6">

<h2 className="text-2xl mb-4">Checkout</h2>

<h3>Total: ${total}</h3>

<button className="bg-green-600 text-white px-6 py-2 mt-4">

Place Order

</button>

</div>

);

};

export default Checkout;