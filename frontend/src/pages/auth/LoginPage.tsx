import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, authError, clearAuthError } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next: Record<string,string> = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/customer/dashboard');
    } catch { /* message handled in context */ }
    finally { setLoading(false); }
  };

  return (
    <div className="luxury-page relative min-h-screen overflow-hidden bg-[#050505] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&auto=format&fit=crop" className="h-full w-full object-cover opacity-45" alt="Luxury car" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/88 to-[#050505]/40" />
      </div>
      <motion.div animate={{ y: [0, -28, 0], opacity: [.25, .55, .25] }} transition={{ duration: 7, repeat: Infinity }} className="absolute right-10 top-32 h-80 w-80 rounded-full bg-[#d8b06a]/15 blur-3xl" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1fr_500px]">
        <motion.div initial={{opacity:0,x:-35}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
          <p className="text-xs font-black uppercase tracking-[0.45em] text-[#d8b06a]">Welcome back</p>
          <h1 className="mt-4 font-serif text-5xl font-black leading-[.9] sm:text-7xl">Access your<br/><span className="lux-gold-text">luxury garage.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-300">Login to manage upcoming rentals, saved vehicles, payments and premium booking history.</p>
          <div className="mt-8 grid max-w-lg gap-4 sm:grid-cols-3">
            {['Secure login', 'Fast booking', 'Premium support'].map((t,i)=><div key={t} className="rounded-2xl border border-[#d8b06a]/20 bg-black/40 p-4 backdrop-blur"><ShieldCheck className="mb-3 h-5 w-5 text-[#d8b06a]"/><p className="text-sm font-bold">{t}</p></div>)}
          </div>
        </motion.div>

        <motion.form onSubmit={submit} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.7, delay:.1}} className="rounded-[2rem] border border-[#d8b06a]/25 bg-black/55 p-6 shadow-2xl backdrop-blur-2xl md:p-8">
          <div className="mb-8 flex items-center gap-3"><div className="rounded-xl bg-[#d8b06a]/15 p-3"><Sparkles className="h-6 w-6 text-[#d8b06a]"/></div><div><h2 className="text-2xl font-black">Login</h2><p className="text-sm text-zinc-400">Use your registered account.</p></div></div>
          {(authError || Object.keys(errors).length > 0) && <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{authError || 'Please fix the highlighted fields.'}</div>}
          <div className="space-y-5">
            <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-zinc-400">Email</span><div className="relative"><Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8b06a]"/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className={`w-full rounded-xl border ${errors.email?'border-red-500':'border-white/10'} bg-white/[.06] py-4 pl-12 pr-4 text-white outline-none transition focus:border-[#d8b06a]`}/></div>{errors.email && <p className="mt-1 text-xs text-red-300">{errors.email}</p>}</label>
            <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-zinc-400">Password</span><div className="relative"><Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8b06a]"/><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Minimum 6 characters" className={`w-full rounded-xl border ${errors.password?'border-red-500':'border-white/10'} bg-white/[.06] py-4 pl-12 pr-12 text-white outline-none transition focus:border-[#d8b06a]`}/><button type="button" onClick={()=>setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white">{show?<EyeOff className="h-5 w-5"/>:<Eye className="h-5 w-5"/>}</button></div>{errors.password && <p className="mt-1 text-xs text-red-300">{errors.password}</p>}</label>
          </div>
          <button disabled={loading} className="mt-7 w-full rounded-sm bg-[#d8b06a] px-7 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1 hover:bg-[#f4d28b] disabled:opacity-60">{loading?'Signing in...':'Login'}</button>
          <button type="button" onClick={()=>{setEmail('admin@voyanta.com');setPassword('password123')}} className="mt-3 w-full rounded-sm border border-[#d8b06a]/30 px-7 py-3 text-xs font-black uppercase tracking-widest text-[#d8b06a] transition hover:bg-[#d8b06a]/10">Use demo admin</button>
          <button type="button" onClick={()=>{setEmail('john@example.com');setPassword('password123')}} className="mt-3 w-full rounded-sm border border-white/15 px-7 py-3 text-xs font-black uppercase tracking-widest text-zinc-200 transition hover:bg-white/10">Use demo customer</button>
          <p className="mt-6 text-center text-sm text-zinc-400">No account? <Link to="/register" className="font-bold text-[#d8b06a] hover:text-[#f4d28b]">Create one</Link></p>
        </motion.form>
      </div>
    </div>
  );
};
