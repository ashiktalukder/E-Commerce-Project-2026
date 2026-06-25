import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    removeFromCart
  } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) =>
      sum +
      item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">

      <h2>Shopping Cart</h2>

      {cart.map(item => (

        <div
          key={item.id}
          className="border p-3 mb-2"
        >
          <h5>{item.name}</h5>

          <p>
            Qty:
            {item.quantity}
          </p>

          <p>
            Price:
            ৳ {item.price}
          </p>

          <button
            className="btn btn-danger"
            onClick={() =>
              removeFromCart(item.id)
            }
          >
            Remove
          </button>

        </div>

      ))}

      <h3>Total: ৳ {total}</h3>

    </div>
  );
}

export default Cart;