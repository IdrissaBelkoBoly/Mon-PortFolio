import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  "https://monportfolio-20dq64c3.back4.app/api";

const API = axios.create({
  baseURL: API_BASE_URL,
});

export default API;
