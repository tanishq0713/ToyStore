import React, { useEffect, useState } from "react";
import ToyCard from "../../../Feature/Toys/Component/ToyCard";
import { toys } from "../../../Services/Toyservices";
import  getAllToys  from "../../../api/Toyapi";

import './css/Home.css'
import { useNavigate } from "react-router";

const Home = () => {
   const [toys, setToys] = useState([]);

   const navigate = useNavigate();
  useEffect (() => {
    fetchToys();
  }, []);

  const fetchToys = async () => {
    const data = await getAllToys();
    setToys(data);
  };

  return (
    <div className="home">
      <div className="hero">
          <h1>Welcome to ToyShop 🧸</h1>
        <p>Best Toys for Kids</p>
        
      </div>

      <div className="categories container  d-flex justify-content-between flex-nowrap ">
          <div className="category-card" onClick={()=>(navigate(`/block`))} >Blocks</div>
          <div className="category-card" onClick={()=>(navigate(`/board`))}>Board</div>
           <div className=" category-card" onClick={()=>(navigate(`/electronics`))}>Electronics</div>
          <div className="category-card" onClick={()=>(navigate(`/softtoys`))}>Softtoys</div>
         
      </div>

      <div className="products container mt-5">
        <h2 className="mb-4 '">Popular Toys</h2>
           <div className="row">

             {toys.map((toy) => (
          <div className="col-md-3 product-card" key={toy.id}>
            <ToyCard toy={toy} />
          </div>
        ))}
           </div>
      </div>
    </div>
  );
};

export default Home;