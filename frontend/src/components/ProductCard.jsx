import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } =
    useContext(CartContext);

  return (
    <div className="card h-100">

      {product.image && (
        <img
          src={`http://127.0.0.1:8000${product.image}`}
          className="card-img-top"
          alt={product.name}
        />
      )}

      <div className="card-body">

        <h5>{product.name}</h5>

        <h6>৳ {product.price}</h6>

        <button
          className="btn btn-primary me-2"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;