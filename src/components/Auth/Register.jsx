import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      await axios.post('/api/auth/register', {email, password, name: email});
      alert('Registered — please login');
      nav('/login');
    }catch(err){
      alert('Register failed');
    }
  };
  return (
    <main className="container">
      <h1>Register</h1>
      <form className="card" onSubmit={submit}>
        <label>Email</label><br/>
        <input value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <label>Password</label><br/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/><br/>
        <button>Register</button>
      </form>
    </main>
  );
}
