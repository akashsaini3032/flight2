import React, { useState } from 'react';
import axios from '../api/axiosConfig';

const Register = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleRegister = async () => {
        try{
            await axios.post("/user/register", { name,email,password });
            alert("Registration Successful");
        }catch(err){
            alert(err.response.data.error);
        }
    };

    return (
        <div>
            <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button onClick={handleRegister}>Register</button>
        </div>
    );
};

export default Register;
