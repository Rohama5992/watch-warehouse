import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {

const {cart,removeFromCart,increaseQty,decreaseQty} = useContext(CartContext);

return(

<div className="p-4">

<h2 className="text-2xl mb-4">Cart</h2>

{cart.map(item => (

<div key={item.id} className="flex justify-between border p-2 mb-2">

<h4>{item.name}</h4>

<div>

<button onClick={()=>decreaseQty(item.id)}>-</button>

<span className="mx-2">{item.quantity}</span>

<button onClick={()=>increaseQty(item.id)}>+</button>

</div>

<button
className="text-red-500"
onClick={()=>removeFromCart(item.id)}
>
Remove
</button>

</div>

))}

</div>

);

};

export default Cart;