import React, { useContext, useEffect, useState } from 'react';
import{useParams} from 'react-router-dom'
import CartContext from '../../Cart/Context/CartContext'

import './css/productdetail.css'
import getAllToys from '../../../api/Toyapi';

 
const ProductDetails = () => {
    const {id} = useParams();
    const {addToCart} = useContext(CartContext);

     const [toys, setToys] = useState([]);
        
          useEffect(() => {
            fetchToys();
          }, []);
        
          const fetchToys = async () => {
            const data = await getAllToys();
            setToys(data);
          };

   
    const toy = toys.find((t)=>t.id===parseInt(id));
    
    if(!toy){
        return <h2 className='text-center mt-5'>Product Not found</h2>
    }



    return (
      <div className="container  product-page">
  <div className="row align-items-center product-container">

    <div className="col-md-6 text-center product-image">
      <img src={toy.imageUrl} alt={toy.name} />
    </div>

    <div className="col-md-6 product-info">
      <h2>{toy.name}</h2>
      <p className="category">Category: {toy.category}</p>
      <p className="price">₹{toy.price}</p>

      <p className="desc">
        This is a high-quality toy, safe and perfect for kids (all age groups).
      </p>

      <div className="product-buttons">
        <button
          className="back-btn"
          onClick={() => window.history.back()}
        >
          ← Back
        </button>

        <button
          className="cart-btn"
          onClick={() => addToCart(toy)}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>

  </div>
</div>
    );
}

export default ProductDetails;
