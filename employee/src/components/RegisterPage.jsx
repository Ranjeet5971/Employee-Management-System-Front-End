import React from "react";
import {useState,useEffect} from "react";
import { registerUser } from "../services/EmployeeService";
export default function RegisterPage(){

    const [userName,setUserName]=useState("");
    const [password,setPassword]=useState("");


    const handleRegisterUser=(event)=>{
        event.preventDefault();
        const user={userName,password};

        registerUser(user).then((response)=>{
            console.log("user registered successfully",response.data);
            alert("User Registered Successfully");
        }).catch((error)=>{
            console.log(error);
            alert("Something went wrong!");
        })
    }



    return(
        <div className="bg-slate-900 h-screen flex justify-center items-center">
            <div className="bg-[#222] p-4 rounded-md shadow-md">
                <h1 className="text-white font-semibold text-2xl text-center p-2 mb-2">Register Page </h1>
                <form>
                    <div>
                        <input type="text" placeholder="Enter Username" className="w-[400px] p-3 rounded-md bg-gray-600 focus:outline-none text-white" onChange={(event)=>setUserName(event.target.value)}/>
                    </div>
                    <div>
                        <input type="password" placeholder="Enter Password" className="mt-4 w-full p-3 rounded-md bg-gray-600 text-white focus:outline-none" onChange={(event)=>setPassword(event.target.value)} />
                    </div>
                    <div>
                        <button className="w-full bg-blue-600 p-3 rounded-md text-white font-semibold mt-4 hover:bg-blue-700" onClick={handleRegisterUser}>Register</button>
                    </div>
                </form>
            </div>
        </div>
    )
}