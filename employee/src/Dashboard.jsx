import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {


    const [employees, setEmployees]= useState([])
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8080/getAll')
        .then((res) => {
            console.log(res.data);
            setEmployees(res.data);
        })
        .catch((error) => console.log("Error fetching employee data:", error));
    }, []);

    const deleteEmployee = (id) => {
        axios.delete(`http://localhost:8080/delete?id=${id}`)
        .then((res) => {
            if (res.data) {
                alert("Employee deleted successfully");
                let updatedEmployees = employees.filter(emp => emp.id !== id);
                setEmployees(updatedEmployees);
            } else {
                alert("Employee not found");
            }
        })
        .catch((error) => console.log("Error deleting employee:", error));
    };

    const showEmp = (id) => {
        navigate(`/show/${id}`);
    };

  return (

    
    <div className="pt-24 min-h-screen bg-gradient-to-br from-purple-100 via-pink-200 to-yellow-200 flex flex-col items-center">
       <header className="w-full bg-blue-700 text-white fixed top-0 left-0 z-50">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between py-4 px-4">
        <a
          href="/"
          className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-0 hover:text-blue-300 transition-colors"
        >
          Employee Management System
        </a>
         <nav className="flex gap-4">
          <a
            href="/"
            className="bg-blue-800 hover:bg-blue-900 transition px-4 py-2 rounded font-bold focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Log Out

          </a>
          
        </nav>
       
      </div>
    </header>
      <div className="backdrop-blur-xl bg-white/40 rounded-2xl shadow-2xl p-8 w-full max-w-3xl mx-4 border border-white/40 mt-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-purple-800 mb-6 text-center">
          Employee Table
        </h1>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/60 rounded-xl shadow">
            <thead>
              <tr>
                <th className="py-2 px-4 text-left font-bold text-purple-700">Name</th>
                <th className="py-2 px-4 text-left font-bold text-purple-700">Email</th>
                <th className="py-2 px-4 text-left font-bold text-purple-700">Password</th>
                <th className="py-2 px-4 text-left font-bold text-purple-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, id) => (
                <tr key={id} className="hover:bg-pink-100 transition">
                  <td className="py-2 px-4">{emp.name}</td>
                  <td className="py-2 px-4">{emp.email}</td>
                  <td className="py-2 px-4">{emp.password}</td>
                  <td className="py-2 px-4 flex gap-2">
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded font-semibold transition"
                    onClick={() => showEmp(emp.id)}>
                      show 
                    </button>
                    <button className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded font-semibold transition"
                    onClick={() => deleteEmployee(emp.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    );
  }

  export default Dashboard;