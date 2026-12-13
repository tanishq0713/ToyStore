import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import './css/edit.css'

const EditToy = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    imageUrl: ""
  });


  useEffect(() => {
    const fetchToy = async () => {
      const res = await axios.get(`http://localhost:8080/api/toys/${id}`);
      
      setForm(res.data);
    };
    fetchToy();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const updateToy = async () => {
    await axios.put(`http://localhost:8080/api/toys/${id}`, {
      ...form,
      price: Number(form.price)
    });

    navigate("/admin"); 
  };

  return (
  <div className="edit-page">

  <div className="edit-container">

  
    <div className="edit-card">
      <h2>Edit Toy</h2>

      <input name="name" value={form.name} onChange={handleChange} />
      <input name="category" value={form.category} onChange={handleChange} />
      <input name="price" value={form.price} onChange={handleChange} />
      <input name="imageUrl" value={form.imageUrl} onChange={handleChange} />

      <button onClick={updateToy}>
        Update Toy 🚀
      </button>
    </div>

    
    <div className="edit-image">
      <img src={form.imageUrl} alt="Preview" />
    </div>

  </div>

</div>
  );
};

export default EditToy;