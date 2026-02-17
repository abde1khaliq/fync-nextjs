import axios from "axios";

const AxClient = axios.create({
  baseURL: "/api/",
  headers: { "Content-Type": "application-json" },
});

export default AxClient;
