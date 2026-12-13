import React, { useEffect, useState } from 'react';
import { toys } from '../../../Services/Toyservices';
import ToyCard from '../../../Feature/Toys/Component/ToyCard';
import  getAllToys  from '../../../api/Toyapi';
import './css/Universal.css';

const Block = () => {
const [toys, setToys] = useState([]);
    
      useEffect (() => {
        fetchToys();
      }, []);
    
      const fetchToys = async () => {
        const data = await getAllToys();
        setToys(data);
      };
    const BlockList = toys.filter((toys)=>toys.category==="Block" );
    return (
       <div className="container     category-page">

  <div className="category-header text-center">
    <h2>Building Blocks</h2> 
  </div>

  <div className="row g-4 category-grid">
    {
      BlockList.map((toy) => (
        <div className="col-md-3" key={toy.id}>
          <ToyCard toy={toy}/>
        </div>
      ))
    }
  </div>

</div>
    );
}

export default Block;
