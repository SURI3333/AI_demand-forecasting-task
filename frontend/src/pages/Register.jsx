import { useState } from "react";
import api from "../api/axios";

export default function Register() {
  const [form,setForm]=useState({
    username:"",
    email:"",
    password:""
  });

  const submit=async()=>{
    await api.post("/auth/register",form);
    alert("Registered");
  };

  return (
    <div className="p-20">
      <input
        placeholder="Username"
        className="p-3 text-black"
        onChange={(e)=>
          setForm({
            ...form,
            username:e.target.value
          })
        }
      />

      <input
        placeholder="Email"
        className="p-3 text-black"
        onChange={(e)=>
          setForm({
            ...form,
            email:e.target.value
          })
        }
      />

      <input
        type="password"
        className="p-3 text-black"
        placeholder="Password"
        onChange={(e)=>
          setForm({
            ...form,
            password:e.target.value
          })
        }
      />

      <button
        onClick={submit}
        className="bg-green-600 p-3"
      >
        Register
      </button>
    </div>
  );
}