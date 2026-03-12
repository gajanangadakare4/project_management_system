// import axios from "axios";



// // export const API_BASE_URL = "http://localhost:8081"; // backend root
// export const API_BASE_URL = import.meta.env.VITE_API_URL ; // backend root
// console.log( `Here: ${process.env.REACT_APP_API_URL}`);

// const api = axios.create({
  
//   baseURL: API_BASE_URL,
//   headers: { "Content-Type": "application/json" },
// });

// // Add JWT dynamically to every request
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("jwt");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

// import axios from "axios";

// // export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
// export const API_BASE_URL = import.meta.env.VITE_API_URL || "https://project-management-system-1-h92w.onrender.com";

// // export const API_BASE_URL = import.meta.env.VITE_API_URL;

 

// const api = axios.create({
//   // baseURL: API_BASE_URL.replace(/\/+$/, ""), // trims any trailing slash

//   baseURL: API_BASE_URL.replace(/\/+$/, ""),
//   headers: { "Content-Type": "application/json" },
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("jwt");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;




import axios from "axios";

// Always use environment variable in production
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://project-management-system-1-h92w.onrender.com";

const api = axios.create({
  baseURL: API_BASE_URL, // no need for replace()
  headers: {
    "Content-Type": "application/json",
  },
});

// Add JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;