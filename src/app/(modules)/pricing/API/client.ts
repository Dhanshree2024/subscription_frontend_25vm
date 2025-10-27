// src/api/client.ts
import axios from "axios";

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "X-API-KEY": "Asset@2024", // Or use process.env if dynamic
    "Content-Type": "application/json",
  },
});

export default client;
