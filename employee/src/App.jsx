// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import ListOfEmployee from "./components/ListOfEmployee";
import EmployeeComponent from "./components/EmployeeComponent";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import HomePage from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
    
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <HomePage/>
          }
        />
        <Route
          path="/employees"
          element={
            <PrivateRoute>
              <ListOfEmployee />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-employee"
          element={
            <PrivateRoute>
              <EmployeeComponent />
            </PrivateRoute>
          }
        />
        <Route
          path="/update-employee/:id"
          element={
            <PrivateRoute>
              <EmployeeComponent />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}





































































// // import { BrowserRouter ,Routes,Route} from "react-router-dom";
// // import ListOfEmployee from "./components/ListOfEmployee";
// // import EmployeeComponent from "./components/EmployeeComponent";
// // import RegisterPage from "./components/RegisterPage";

// import LoginPage from "./components/LoginPage";

// export default function APP(){
//   return(
//     <>
//     <LoginPage/>
//       {/* <RegisterPage/> */}
//     {/* <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<ListOfEmployee/>}/>
//         <Route path="/employees" element={<ListOfEmployee/>}/>
//         <Route path="/add-employee" element={<EmployeeComponent/>}/>
//         <Route path="/update-employee/:id" element={<EmployeeComponent/>}/>
//       </Routes>
//     </BrowserRouter> */}
    
//     </>
//   )
// }