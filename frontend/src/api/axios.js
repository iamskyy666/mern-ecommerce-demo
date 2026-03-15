// common file for axios-baseURL

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api", // from backend
});

export default api;
