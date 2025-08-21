import axios from "axios";

const api = axios.create({
  baseURL: "/api/recipes",
});

export default api;
