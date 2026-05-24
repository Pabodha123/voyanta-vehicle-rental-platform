import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CarFront, LayoutDashboard, LogOut, Menu, Moon, Sun, User as UserIcon, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('voyanta_theme') || 'dark');
  useEffect(() => { document.body.classList.toggle('light', theme === 'light'); localStorage.setItem('voyanta_theme', theme); }, [theme]);
  const dash = currentUser?.role === 'admin' ? '/admin/dashboard' : '/customer/dashboard';
  const signOut = () => { logout(); setProfile(false); setMenu(false); navigate('/'); };
  const navClass = ({isActive}: {isActive:boolean}) => `text-xs font-black uppercase tracking-widest transition ${isActive ? 'text-[#d8b06a]' : 'text-zinc-300 hover:text-[#d8b06a]'}`;
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#d8b06a]/10 bg-black/55 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex h-20 items-center justify-between">
        <Link to="/" className="group flex items-center gap-3"><div className="rounded-xl border border-[#d8b06a]/50 bg-[#d8b06a]/10 p-2.5 transition group-hover:bg-[#d8b06a]/20"><CarFront className="h-6 w-6 text-white"/></div><span className="text-xl font-black tracking-tight text-white">VOYANTA<span className="text-[#d8b06a]">.</span></span></Link>
        <div className="hidden items-center gap-8 md:flex"><NavLink to="/" className={navClass}>Home</NavLink><NavLink to="/vehicles" className={navClass}>Fleet</NavLink><NavLink to="/about" className={navClass}>About</NavLink></div>
        <div className="hidden items-center gap-4 md:flex">
          <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-zinc-300 transition hover:bg-white/10 hover:text-white" aria-label="Toggle theme">{theme==='dark'?<Sun className="h-4 w-4"/>:<Moon className="h-4 w-4"/>}</button>
          {currentUser ? <div className="relative"><button onClick={()=>setProfile(!profile)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 transition hover:border-[#d8b06a]/40"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#d8b06a]/15"><UserIcon className="h-4 w-4 text-[#d8b06a]"/></div><div className="hidden text-left lg:block"><p className="text-sm font-bold text-white">{currentUser.name}</p><p className="text-xs capitalize text-zinc-500">{currentUser.role}</p></div></button><AnimatePresence>{profile && <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}} className="absolute right-0 mt-3 w-56 rounded-2xl border border-[#d8b06a]/20 bg-black/90 p-2 shadow-2xl backdrop-blur-xl"><Link to={dash} onClick={()=>setProfile(false)} className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"><LayoutDashboard className="h-4 w-4"/>Dashboard</Link><button onClick={signOut} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"><LogOut className="h-4 w-4"/>Sign out</button></motion.div>}</AnimatePresence></div> : <div className="flex items-center gap-4"><Link to="/login" className="text-xs font-black uppercase tracking-widest text-white transition hover:text-[#d8b06a]">Log in</Link><Link to="/register" className="rounded-sm bg-[#d8b06a] px-5 py-3 text-xs font-black uppercase tracking-widest text-black shadow-lg shadow-[#d8b06a]/20 transition hover:-translate-y-0.5 hover:bg-[#f2cf8a]">Sign up</Link></div>}
        </div>
        <button onClick={()=>setMenu(!menu)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden">{menu?<X className="h-6 w-6"/>:<Menu className="h-6 w-6"/>}</button>
      </div></div>
      <AnimatePresence>{menu && <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-white/10 bg-black/90 md:hidden"><div className="space-y-1 px-4 py-5"><Mobile to="/" label="Home" close={()=>setMenu(false)}/><Mobile to="/vehicles" label="Fleet" close={()=>setMenu(false)}/><Mobile to="/about" label="About" close={()=>setMenu(false)}/><button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left font-bold text-white hover:bg-white/5">{theme==='dark'?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}{theme==='dark'?'Light mode':'Dark mode'}</button><div className="my-3 h-px bg-white/10"/>{currentUser ? <><Mobile to={dash} label="Dashboard" close={()=>setMenu(false)}/><button onClick={signOut} className="block w-full rounded-xl px-4 py-3 text-left font-bold text-red-300 hover:bg-red-500/10">Sign out</button></> : <><Mobile to="/login" label="Log in" close={()=>setMenu(false)}/><Mobile to="/register" label="Sign up" close={()=>setMenu(false)}/></>}</div></motion.div>}</AnimatePresence>
    </nav>
  );
};
const Mobile = ({to,label,close}:{to:string;label:string;close:()=>void}) => <Link to={to} onClick={close} className="block rounded-xl px-4 py-3 font-bold text-white hover:bg-white/5">{label}</Link>;
