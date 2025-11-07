import React, { useEffect, useState } from "react";
import { deleteEmployeeById, getAllEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";
export default function ListOfEmployee() {

    const [employee, setEmployee] = useState([]);
    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees().then((response) => {
            setEmployee(response.data);

        }).catch((error) => {
            console.log(error);
        })
    }, [])

    const addEmployee = () => {
        navigator("/add-employee");
    }

    const updateEmployee = (id) => {
        navigator(`/update-employee/${id}`);
    }

    const deleteEmployee = (id) => {
        console.log("delete employee by id", id);
        deleteEmployeeById(id).then((response) => {
            console.log("employee deleted successfully", response.data);
            setEmployee(employee.filter((emp) => emp.id !== id));
        })

    }


    return (
        <div className="bg-slate-900 h-screen p-4 text-white">
            <h1>List of Employees</h1>
            <button onClick={addEmployee} className="p-4 bg-blue-600 rounded-md mt-2 text-lg font-medium mb-2">Add Employee</button>
            <table className="w-full shadow-2xl bg-cyan-900   border-2 border-cyan-900 rounded-lg">
                <thead className="border-2 border-cyan-600">
                    <tr className="bg-cyan-600">
                        <th className="p-2 bg-cyan-600">Employee Id</th>
                        <th  className="p-2 bg-cyan-600">Employee First Name</th>
                        <th  className="p-2 bg-cyan-600">Employee Last Name</th>
                        <th  className="p-2 bg-cyan-600">Employee Email</th>
                        <th  className="p-2 bg-cyan-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employee.map((employee) => (
                            <tr key={employee.id}>
                                <td className="px-8 py-4 w-1/5 text-center">{employee.id}</td>
                                <td className="px-8 py-4 w-1/5 text-center">{employee.firstName}</td>
                                <td className="px-8 py-4 w-1/5 text-center">{employee.lastName}</td>
                                <td className="px- py-4 w-1/5 text-center">{employee.email}</td>
                                <td className="px-8 py-4 w-1/5 text-center flex gap-2">
                                    <button className="p-2 bg-blue-700 rounded-md text-md font-medium hover:bg-white hover:text-black" onClick={() => updateEmployee(employee.id)}>Update</button>
                                    <button className="p-2 bg-blue-700 rounded-md text-md font-medium hover:bg-white hover:text-black" onClick={() => deleteEmployee(employee.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}