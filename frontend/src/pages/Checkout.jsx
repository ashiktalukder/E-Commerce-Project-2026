import { useParams } from "react-router-dom";

function Checkout() {

  const { id } = useParams();

  return (
    <div className="container mt-4">
      <h2>Checkout Page</h2>

      <p>Product ID: {id}</p>
    </div>
  );
}

export default Checkout;