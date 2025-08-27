import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { register as doRegister } from '../features/auth/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const dispatch = useDispatch();
  const nav = useNavigate();

  const submit = async () => {
    const res = await dispatch(doRegister({ name, email, password }));
    if (res.meta.requestStatus === 'fulfilled') nav('/');
  };

  return (
    <div className="p-6 max-w-sm mx-auto space-y-3">
      <h1 className="text-xl font-semibold">Register</h1>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="border p-2 w-full"/>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 w-full"/>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="border p-2 w-full"/>
      <button onClick={submit} className="px-3 py-1 bg-indigo-600 text-white rounded w-full">Create account</button>
      <div className="text-sm">Have an account? <Link className="text-blue-600" to="/login">Login</Link></div>
    </div>
  );
}
