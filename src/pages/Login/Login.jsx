import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {

    if(username === "admin" && password === "admin123"){
      navigate("/dashboard");
    }
    else{
      alert("Invalid username or password");
    }

  };


  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">


        <h1 className="text-3xl font-bold text-center">
          JalSeva Admin
        </h1>


        <p className="text-center text-gray-500 mt-2">
          Welcome Back 👋
        </p>


        <div className="mt-8">


          <label className="block mb-2">
            Username
          </label>

          <input

            type="text"

            className="w-full border rounded-lg p-3"

            placeholder="Enter username"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

          />


        </div>



        <div className="mt-5">


          <label className="block mb-2">
            Password
          </label>


          <input

            type="password"

            className="w-full border rounded-lg p-3"

            placeholder="Enter password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

          />


        </div>



        <button

          onClick={handleLogin}

          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"

        >

          Login

        </button>



      </div>

    </div>

  );

}