import React from "react";
import {useState,useEffect} from "react";
import { loginUser } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";
export default function LoginPage(){

        const navigate = useNavigate();
    
        const [userName,setUserName]=useState("");
        const [password,setPassword]=useState("");
    
    
        const handleRegisterUser=(event)=>{
            event.preventDefault();
            const user={userName,password};
    
            loginUser(user).then((response)=>{
                console.log("user registered successfully",response.data);
                localStorage.setItem("token",response.data);
                alert("UserLogin Successfully");
                navigate("/employees");
            }).catch((error)=>{
                console.log(error);
                alert("Something went wrong!");
            })
        }

        return(
        <div className="bg-slate-900 h-screen flex justify-center items-center">
            <div className="bg-[#222] p-4 rounded-md shadow-md">
                <h1 className="text-white font-semibold text-2xl text-center p-2 mb-2">User Login</h1>
                <form>
                    <div>
                        <input type="text" placeholder="Enter Username" className="w-[400px] p-3 rounded-md bg-gray-600 focus:outline-none text-white" onChange={(event)=>setUserName(event.target.value)}/>
                    </div>
                    <div>
                        <input type="password" placeholder="Enter Password" className="mt-4 w-full p-3 rounded-md bg-gray-600 text-white focus:outline-none" onChange={(event)=>setPassword(event.target.value)} />
                    </div>
                    <div>
                        <button className="w-full bg-blue-600 p-3 rounded-md text-white font-semibold mt-4 hover:bg-blue-700" onClick={handleRegisterUser}>Login</button>
                    </div>
                </form>
            </div>
        </div>
    )

}
