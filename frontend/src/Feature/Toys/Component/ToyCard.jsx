import React, { useContext } from "react";
import CartContext from "../../Cart/Context/CartContext";
import { useNavigate } from "react-router-dom";
import './../Pages/css/toycard.css'

const ToyCard = ({ toy }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="card h-100 shadow-sm toy-card">
      <img src={toy.imageUrl} className="card-img-top " alt={toy.name} />

      <div className="card-body">
        <h4 className="card-title ">{toy.name}</h4>
        <p className="text-muted category">{toy.category}</p>
        <h6 className="price">₹{toy.price}</h6>

        <button
          type="button"
          className="btn btn-outline-dark w-100 mb-2"
          onClick={() => navigate(`/product/${toy.id}`)}
        >
          View Details
        </button>

        <button
          className="btn btn-primary w-100"
          onClick={() => addToCart(toy)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ToyCard;