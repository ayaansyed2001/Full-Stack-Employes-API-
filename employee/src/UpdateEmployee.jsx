import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateEmployee() {

    const [employee, setEmployee] = useState({
        id: "",
        name: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();


    const inputHandler = (e) => {
        const { name, value } = e.target;
        setEmployee((old) => ({ ...old, [name]: value }));
    };

    const updateEmployee =  (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8080/update`,
            {id: employee.id,
                 name: employee.name,
                 email: employee.email, 
                 password: employee.password}
        )
        .then((res) => {
            if(res.data) {
                // Handle successful update
                alert("Employee updated successfully");
                navigate('/dashboard'); // Redirect to dashboard after update
            }else{
                alert("Not Exist")
            }
        })
        .catch((error) => console.log(error))
       
    };

    const { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8080/getById?id=${id}`)
        .then((res) => setEmployee(res.data))
        .catch((err) => console.error("Error fetching employee data:", err));


        


    }, []);

  return (
 <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-200 to-yellow-200 pt-24">
  <form 
    className="backdrop-blur-xl bg-white/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center max-w-lg w-full mx-4 border border-white/40"
    onSubmit={updateEmployee}
  >
    <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-6">
      Update Employee
    </h2>

    {/* Employee ID */}
    <label htmlFor="employeeId" className="w-full text-purple-900 font-medium mb-1">
      Employee ID
    </label>
    <input
      id="Id"
      name="id"
      value={employee.id}
      onChange={inputHandler}
      type="text"
      placeholder="Enter Employee ID"
      className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
    />

    {/* Full Name */}
    <label htmlFor="fullName" className="w-full text-purple-900 font-medium mb-1">
      Full Name
    </label>
    <input
      id="Name"
      name="name"
      value={employee.name}
      onChange={inputHandler}
      type="text"
      placeholder="Enter Full Name"
      className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
    />

    {/* Email */}
    <label htmlFor="email" className="w-full text-purple-900 font-medium mb-1">
      Email
    </label>
    <input
      id="email"
      name="email"
      value={employee.email}
      onChange={inputHandler}
      type="email"
      placeholder="Enter Email"
      className="w-full mb-4 px-4 py-2 rounded bg-white/60 border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
    />

    {/* Password */}
    <label htmlFor="password" className="w-full text-purple-900 font-medium mb-1">
      Password
    </label>
    <input
      id="password"
      name="password"
      value={employee.password}
      onChange={inputHandler}
      type="password"
      placeholder="Enter Password"
      className="w-full mb-6 px-4 py-2 rounded bg-white/60 border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
    />

    <button
      type="submit"
      className="bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-yellow-500 transition font-semibold focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
      onClick={updateEmployee}
    >
      Update
    </button>
  </form>
</div>

  );
}

export default UpdateEmployee;
