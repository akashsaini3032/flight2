import React, { useState } from 'react';
import axios from '../api/axiosConfig';
import { useDispatch } from 'react-redux';
import { login } from '../store/store';

const Login = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const dispatch = useDispatch();

    const handleLogin = async () => {
        try{
            const { data } = await axios.post("/user/login", { email, password });
            dispatch(login(data));
            alert("Login Successful");
        }catch(err){
            alert(err.response.data.error);
        }
    };

    return (
        <div>
            <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
        </div>
    );
};

export default Login;
