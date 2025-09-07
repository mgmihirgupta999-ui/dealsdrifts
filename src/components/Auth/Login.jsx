import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const r = await axios.post('/api/auth/login', {emailOrMobile: email, password});
      localStorage.setItem('token', r.data.token);
      nav('/');
    }catch(err){
      alert('Login failed');
    }
  };
  return (
    <main className="container">
      <h1>Login</h1>
      <form className="card" onSubmit={submit}>
        <label>Email or Mobile</label><br/>
        <input value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <label>Password</label><br/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/><br/>
        <button>Login</button>
      </form>
    </main>
  );
}
