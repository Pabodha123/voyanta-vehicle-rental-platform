import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, Home, Lock, Mail, Phone, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register, authError, clearAuthError } = useAppContext();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ name:'', email:'', phone:'', address:'', drivingLicenseNo:'', password:'', confirm:'' });
  const [errors, setErrors] = useState<Record<string,string>>({});
  const set = (k:string,v:string)=>setData(prev=>({...prev,[k]:v}));
  const validate = () => {
    const n: Record<string,string> = {};
    if (data.name.trim().length < 2) n.name = 'Full name is required.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) n.email = 'Enter a valid email address.';
    if (data.phone.replace(/\D/g,'').length < 9) n.phone = 'Enter a valid phone number.';
    if (data.address.trim().length < 5) n.address = 'Address is required.';
    if (data.drivingLicenseNo.trim().length < 4) n.drivingLicenseNo = 'Driving licence number is required.';
    if (data.password.length < 6) n.password = 'Password must be at least 6 characters.';
    if (data.confirm !== data.password) n.confirm = 'Passwords do not match.';
    setErrors(n); return Object.keys(n).length === 0;
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); clearAuthError(); if(!validate()) return; setLoading(true);
    try { await register(data); navigate('/customer/dashboard'); } catch {} finally { setLoading(false); }
  };
  const fields = [
    ['name','Full name','Gavini Samarakkody',User], ['email','Email','you@example.com',Mail], ['phone','Phone','+94 77 123 4567',Phone], ['address','Address','Colombo, Sri Lanka',Home], ['drivingLicenseNo','Driving licence','B1234567',Car]
  ] as const;
  return (
    <div className="luxury-page relative min-h-screen overflow-hidden bg-[#050505] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1511918984145-48de785d4c4e?w=1800&auto=format&fit=crop" alt="luxury car" className="h-full w-full object-cover opacity-40"/><div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/82 to-[#050505]/55"/></div>
      <motion.div animate={{ x:[0,45,0], y:[0,-35,0] }} transition={{duration:10, repeat:Infinity}} className="absolute left-1/2 top-20 h-96 w-96 rounded-full bg-[#d8b06a]/10 blur-3xl"/>
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div initial={{opacity:0,x:-35}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
          <p className="text-xs font-black uppercase tracking-[0.45em] text-[#d8b06a]">Join Voyanta</p>
          <h1 className="mt-4 font-serif text-5xl font-black leading-[.9] sm:text-7xl">Create your<br/><span className="lux-gold-text">premium account.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-300">Sign up to reserve vehicles, manage payments, save favourites and access your user dashboard.</p>
        </motion.div>
        <motion.form onSubmit={submit} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.7, delay:.1}} className="rounded-[2rem] border border-[#d8b06a]/25 bg-black/55 p-6 shadow-2xl backdrop-blur-2xl md:p-8">
          <h2 className="text-2xl font-black">Sign up</h2><p className="mt-1 text-sm text-zinc-400">All fields include frontend validation.</p>
          {(authError || Object.keys(errors).length > 0) && <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{authError || 'Please complete all required fields correctly.'}</div>}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {fields.map(([key,label,placeholder,Icon]) => <label key={key} className={key==='address'?'md:col-span-2':'block'}><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-zinc-400">{label}</span><div className="relative"><Icon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8b06a]"/><input value={(data as any)[key]} onChange={e=>set(key,e.target.value)} placeholder={placeholder} className={`w-full rounded-xl border ${(errors as any)[key]?'border-red-500':'border-white/10'} bg-white/[.06] py-4 pl-12 pr-4 text-white outline-none transition focus:border-[#d8b06a]`}/></div>{(errors as any)[key] && <p className="mt-1 text-xs text-red-300">{(errors as any)[key]}</p>}</label>)}
            <label><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-zinc-400">Password</span><div className="relative"><Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8b06a]"/><input type={show?'text':'password'} value={data.password} onChange={e=>set('password',e.target.value)} className={`w-full rounded-xl border ${errors.password?'border-red-500':'border-white/10'} bg-white/[.06] py-4 pl-12 pr-12 text-white outline-none transition focus:border-[#d8b06a]`}/><button type="button" onClick={()=>setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white">{show?<EyeOff className="h-5 w-5"/>:<Eye className="h-5 w-5"/>}</button></div>{errors.password && <p className="mt-1 text-xs text-red-300">{errors.password}</p>}</label>
            <label><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-zinc-400">Confirm password</span><input type="password" value={data.confirm} onChange={e=>set('confirm',e.target.value)} className={`w-full rounded-xl border ${errors.confirm?'border-red-500':'border-white/10'} bg-white/[.06] px-4 py-4 text-white outline-none transition focus:border-[#d8b06a]`}/>{errors.confirm && <p className="mt-1 text-xs text-red-300">{errors.confirm}</p>}</label>
          </div>
          <button disabled={loading} className="mt-7 w-full rounded-sm bg-[#d8b06a] px-7 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1 hover:bg-[#f4d28b] disabled:opacity-60">{loading?'Creating account...':'Create account'}</button>
          <p className="mt-6 text-center text-sm text-zinc-400">Already registered? <Link to="/login" className="font-bold text-[#d8b06a] hover:text-[#f4d28b]">Login</Link></p>
        </motion.form>
      </div>
    </div>
  );
};
