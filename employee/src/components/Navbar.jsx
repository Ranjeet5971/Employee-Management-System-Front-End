import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold">Employee Management System</h1>
        <div className="flex gap-6">
          <Link to="/login" className="hover:underline">
            Login
          </Link>
          <Link to="/register" className="hover:underline">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-1 flex-col justify-center items-center text-center p-6">
        <h2 className="text-4xl font-semibold text-gray-800 mb-4">
          Welcome to Employee Management System
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl">
          Manage your employees efficiently with our secure and easy-to-use system.
          Login or register to get started.
        </p>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded hover:bg-blue-100"
          >
            Register
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-600 text-center py-3 border-t">
        © {new Date().getFullYear()} Employee Management System. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
