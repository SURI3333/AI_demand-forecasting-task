import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);

  const nav = useNavigate();

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const submit = async () => {
    const res = await api.post(
      "/auth/login",
      { email,password }
    );

    login(res.data.access_token);

    nav("/");
  };

  return (
    <div className="p-20">
      <input
        className="p-3 text-black"
        placeholder="Email"
        onChange={(e)=>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        className="p-3 text-black"
        placeholder="Password"
        onChange={(e)=>
          setPassword(e.target.value)
        }
      />

      <button
        onClick={submit}
        className="bg-blue-600 p-3"
      >
        Login
      </button>
    </div>
  );
}