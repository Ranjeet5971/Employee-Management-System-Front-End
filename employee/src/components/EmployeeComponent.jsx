import React from "react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createEmployee } from "../services/EmployeeService";
import { getEmployeeById } from "../services/EmployeeService";
import { updateEmployee } from "../services/EmployeeService";

export default function EmployeeComponent() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const navigator = useNavigate();
    const [errors, setErrors] = useState({
        firstName: "",
        lastName: "",
        email: ""
    });

    const { id } = useParams();

    useEffect(() => {
        if (id) {
            getEmployeeById(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
                console.log(response.data);
            }).catch((error) => {
                console.log(error);
            })
        }
    }, [id])

    const handleCreateOrUpdateEmployee = (event) => {
        event.preventDefault();
        const employee = { firstName, lastName, email };
        console.log(employee);

        if (handleErrors()) {
            if (id) {
                updateEmployee(id, employee).then((response => {
                    console.log("employee updated successfully", response.data);
                    navigator("/employees");
                })).catch((error) => {
                    copnsole.log(error);
                })
            }
            else {
                createEmployee(employee).then((response) => {
                    console.log("Employee added successfully", response.data);
                    navigator("/employees");
                })
                    .catch((error) => {
                        console.log(error);
                    })
            }

        }
    }

    const handleErrors = () => {
        let valid = true;

        let errorCopy = { ...errors };

        if (firstName.length == 0) {
            errorCopy.firstName = "FirstName is required";
            valid = false;
        }

        if (lastName.length == 0) {
            errorCopy.lastName = "LastName is required";
            valid = false;
        }

        if (email.length == 0) {
            errorCopy.email = "Email is required";
            valid = false;
        }

        setErrors(errorCopy);
        return valid;
    }

    const handleTitle = () => {
        if (id) {
            return <h1 style={{ textAlign: "center" }}>Update Employee</h1>
        }
        else {
            return <h1 style={{ textAlign: "center" }}>Add Employee</h1>
        }
    }

    return (
        <div>
            <h1>Employee Component</h1>
            <form style={{ border: "1px solid black", width: "300px", padding: "10px", margin: "10px auto", boxShadow: "1px 1px 1px #888" }}>
                {
                    handleTitle()
                }
                <label id="f-name">First Name</label><br />
                <input type="text" id="f-name" value={firstName} onChange={(event) => setFirstName(event.target.value)}></input><br /><br />
                <p style={{ color: "red" }}>{errors.firstName}</p>

                <label id="l-name">Last Name</label><br />
                <input type="text" id="l-name" value={lastName} onChange={(event) => setLastName(event.target.value)}></input><br /><br />
                <p style={{ color: "red", margin: "0px" }}>{errors.lastName}</p>

                <label id="email">Email</label><br />
                <input type="email" id="email" value={email} onChange={(event) => setEmail(event.target.value)}></input>
                <p style={{ color: "red" }}>{errors.email}</p>
                <br /><br />
                <button onClick={handleCreateOrUpdateEmployee}>Submit</button>
            </form>
        </div>
    )
}