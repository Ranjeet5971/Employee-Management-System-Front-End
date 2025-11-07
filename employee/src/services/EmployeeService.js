import axios from "axios";
import api from "./api";

const REST_API_URL = "http://localhost:8080/show-all-employee";


export const getAllEmployees = () => {
  return api.get("/show-all-employee");
};

export const createEmployee = (employee) => {
  return api.post("/add-employee", employee);
};

export const getEmployeeById = (id) => {
  return api.get(`/get-employee/${id}`);
};

export const updateEmployee = (id, employee) => {
  return api.put(`/update/${id}`, employee);
};

export const deleteEmployeeById = (id) => {
  return api.delete(`/delete/${id}`);
};

export const registerUser = (user) => {
  return axios.post("/user/register-user", user);
};

export const loginUser = (user) => {
  return api.post("/user/login", user);
};































// export const getAllEmployees=()=>{
//     return api.get(REST_API_URL);
// }

// export const createEmployee=(employee)=>{
//     return api.post("http://localhost:8080/add-employee",employee);
// }

// export const getEmployeeById=(id)=>{
//     return api.get("http://localhost:8080/get-employee"+"/"+id);
// }

// export const updateEmployee=(id,employee)=>{
//     return api.put(`http://localhost:8080/update/${id}`,employee);
// }

// export const deleteEmployeeById=(id)=>{
//     return api.delete(`http://localhost:8080/delete/${id}`);
// }

// export const registerUser=(user)=>{
//     return axios.post("http://localhost:8080/user/register-user",user);
// }

// export const loginUser=(user)=>{
//     return axios.post("http://localhost:8080/user/login",user);
// }
