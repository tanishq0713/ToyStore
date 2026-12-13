import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { data, useNavigate } from "react-router-dom";
import './css/Admin.css';

const Admin = () => {

    const[toys,settoys]=useState([]);
    const[form,setform]=useState({
        name:"",
        category:"",
        price:"",
        imageUrl:""
    });



const navigate = useNavigate();




   const fetchToys = async () => {
  const res = await axios.get("http://localhost:8080/api/toys", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  settoys(res.data); 
};


    useEffect(()=>{
        fetchToys();
    },[]);
    
    const handlechange =(e)=>{

        setform({...form,[e.target.name]:e.target.value});
    }

    const addtoy  = async ()=>{
        await axios.post("http://localhost:8080/api/toys",form);
        fetchToys();
    }

    const deletetoy = async (id) =>{
        await axios.delete(`http://localhost:8080/api/toys/${id}`);
        fetchToys();
    }

const [search, setSearch] = useState("");



    return (
      <div className="admin-page">

  <h2>🛠 Admin Panel</h2>


  <div className="admin-layout">

    <div className="admin-left">
     
      <div className="admin-search">
        <input
          type="text"
          placeholder="🔍 Search toys..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {toys.filter((toy) => toy.name.toLowerCase().includes(search.toLowerCase())|| toy.category.toLowerCase().includes(search.toLowerCase()) ).map((toy) => (
       <div key={toy.id} className="admin-card">

  
  <img src={toy.imageUrl} alt={toy.name} />


  <div className="admin-info">
    <h5>{toy.name}</h5>
    <p>₹{toy.price}</p>
  </div>

  
  <div className="admin-actions">
    <button
      className="delete-btn"
      onClick={() => deletetoy(toy.id)}
    >
      Delete
    </button>

    <button
      className="edit-btn"
      onClick={() => navigate(`/admin/edit/${toy.id}`)}
    >
      Edit
    </button>
  </div>

</div>
      ))}
    </div>

  
    <div className="admin-right">
      <div className="admin-form">
        <h3>Add Toy</h3>

        <input type="text" name="name" placeholder="Name" onChange={handlechange} />
        <input type="text" name="category" placeholder="Category" onChange={handlechange} />
        <input type="number" name="price" placeholder="Price" onChange={handlechange} />
        <input type="text" name="imageUrl" placeholder="Image URL" onChange={handlechange} />

        <button onClick={addtoy}>Add Toy</button>
      </div>
    </div>

  </div>
</div>
    );
}

export default Admin;
