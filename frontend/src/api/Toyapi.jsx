const BASE_URL = "http://localhost:8080/api/toys";

 const getAllToys = async () => {
  const response = await fetch(BASE_URL);
  return response.json();
};
export default getAllToys;