import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { CarFront, Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Navbar } from './Navbar';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20"><Outlet /></main>
      <footer className="luxury-page border-t border-[#d8b06a]/10 bg-black py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <div><Link to="/" className="mb-5 flex items-center gap-3"><div className="rounded-xl border border-[#d8b06a]/40 bg-[#d8b06a]/10 p-2"><CarFront className="h-6 w-6"/></div><span className="text-xl font-black">VOYANTA<span className="text-[#d8b06a]">.</span></span></Link><p className="max-w-sm text-sm leading-7 text-zinc-400">A premium vehicle rental platform with luxury UI, real vehicle photography, instant booking and modern payment experience.</p><div className="mt-5 flex gap-3"><Icon><Facebook className="h-4 w-4"/></Icon><Icon><Instagram className="h-4 w-4"/></Icon><Icon><Twitter className="h-4 w-4"/></Icon></div></div>
            <div><h4 className="mb-4 text-sm font-black uppercase tracking-widest text-[#d8b06a]">Navigation</h4><ul className="space-y-3 text-sm text-zinc-400"><li><Link className="hover:text-white" to="/">Home</Link></li><li><Link className="hover:text-white" to="/vehicles">Fleet</Link></li><li><Link className="hover:text-white" to="/about">About Us</Link></li><li><Link className="hover:text-white" to="/login">Login</Link></li></ul></div>
            <div><h4 className="mb-4 text-sm font-black uppercase tracking-widest text-[#d8b06a]">Services</h4><ul className="space-y-3 text-sm text-zinc-400"><li>Instant Booking</li><li>Secure Payments</li><li>Concierge Support</li><li>Flexible Cancellation</li></ul></div>
            <div><h4 className="mb-4 text-sm font-black uppercase tracking-widest text-[#d8b06a]">Contact</h4><div className="space-y-3 text-sm text-zinc-400"><p className="flex gap-3"><MapPin className="h-4 w-4 text-[#d8b06a]"/>Colombo City Office, Sri Lanka</p><p className="flex gap-3"><Phone className="h-4 w-4 text-[#d8b06a]"/>+94 77 123 4567</p><p className="flex gap-3"><Mail className="h-4 w-4 text-[#d8b06a]"/>hello@voyanta.com</p></div><form onSubmit={(e)=>{e.preventDefault(); alert('Thank you for subscribing!');}} className="mt-5 flex gap-2"><input required type="email" placeholder="Email" className="min-w-0 flex-1 rounded-sm border border-white/10 bg-white/[.04] px-3 py-3 text-sm outline-none focus:border-[#d8b06a]"/><button className="rounded-sm bg-[#d8b06a] px-4 py-3 text-xs font-black uppercase text-black">Join</button></form></div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">© 2026 Voyanta. Premium vehicle rental experience.</div>
        </div>
      </footer>
    </div>
  );
};
const Icon = ({children}:{children: React.ReactNode}) => <button aria-label="social link" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[.04] text-zinc-300 transition hover:border-[#d8b06a]/60 hover:text-[#d8b06a]">{children}</button>;
