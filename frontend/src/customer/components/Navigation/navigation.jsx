import         React, { useContext, useState } from 'react';
import './navigation.css';
import CartContext from '../../../Feature/Cart/Context/CartContext';
import { Link , Navigate, useNavigate } from 'react-router-dom';


const Navigation = () => {
  const navigate=useNavigate();
  const [token,settoken] = useState(localStorage.getItem("token"));
    const {cartItems} = useContext(CartContext);
    console.log("Navbar context:", cartItems);  

    const logout = () => {
    
  localStorage.removeItem("token");
  settoken(null); 

  navigate("/login");
};
    return (
            <div className='navbar'>
      <div className='nav-logo'>
         <Link to="/" className="nav-logo">
        <img src="/assets/logo.png" alt="Logo" />
        <p>TOYSTORE</p>
      </Link>
      </div>

      <ul  className='nav-menu'>
        
          <Link to="/block"><li
          className='border'
       >
            Blocks
         
        </li></Link>   


         {/* </Link> */}

         <Link to="/board">
        <li
          className='border'
          
      
        
        >
            
            Board

        </li>
</Link>

<Link to="/electronics">
        <li
          className='border'
    
        >
                 
            Electronics
          
         
        </li>
       </Link>

<Link to="/softtoys">
        <li
          className='border'
    
        >
                 
            SoftToys
          
         
        </li>
       </Link>

      </ul>

      <div className="nav-login-cart">
       
         { token ? (
  <button className="btn btn-danger" onClick={logout}>
    Logout
  </button>
) : (
  <Link to="/login"><button>Login</button></Link>
)}
     
       
          <Link to="/cart"><img src="/assets/cart_icon.png" alt="Cart" /></Link>
      
        <div className='nav-cart-count'>{cartItems.length}</div>
      </div>
    </div>
        
    );
}

export default Navigation;
