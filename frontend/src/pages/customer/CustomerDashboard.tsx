import React, { useState } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Car, CreditCard, Heart, Mail, MapPin, Phone, Star, User as UserIcon } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatCurrency } from '../../utils/format';

export const CustomerDashboard: React.FC = () => {
  const { currentUser, customers, reservations, vehicles, payments, cancelReservation } = useAppContext();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'upcoming'|'history'|'profile'|'payments'>('upcoming');
  if (!currentUser || currentUser.role !== 'customer') return <Navigate to="/login" replace />;
  const profile = customers.find(c => c.email === currentUser.email) || customers[0];
  const mine = profile ? reservations.filter(r => r.customerId === profile.id) : [];
  const upcoming = mine.filter(r => ['pending','confirmed','active'].includes(r.status));
  const history = mine.filter(r => ['completed','cancelled'].includes(r.status));
  const stats = [[upcoming.length, 'Upcoming rentals'], [history.length, 'Rental history'], [payments.length, 'Payments'], [vehicles.filter(v=>v.isPremium).length, 'Saved-style premium']];
  const show = tab === 'upcoming' ? upcoming : history;

  return (
    <div className="luxury-page min-h-screen bg-[#050505] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_70%_20%,rgba(216,176,106,.14),transparent_30rem)] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.45em] text-[#d8b06a]">User dashboard</p>
            <h1 className="mt-3 font-serif text-5xl font-black">Welcome, <span className="lux-gold-text">{currentUser.name}</span></h1>
            <p className="mt-3 text-zinc-400">Manage your bookings, profile and payment history with a luxury dashboard experience.</p>
          </div>
          <Link to="/vehicles" className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#d8b06a] px-7 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1"><Car className="h-4 w-4"/> Book a Vehicle</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map(([n,l]) => <motion.div whileHover={{ y: -5 }} key={l as string} className="rounded-2xl border border-[#d8b06a]/20 bg-white/[.035] p-6 shadow-2xl backdrop-blur"><p className="text-3xl font-black text-white">{n}</p><p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">{l as string}</p></motion.div>)}
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto border-b border-white/10 pb-px">
          {[['upcoming','Upcoming'],['history','History'],['profile','Profile'],['payments','Payments']].map(([id,label]) => <button key={id} onClick={()=>setTab(id as any)} className={`whitespace-nowrap px-6 py-4 text-xs font-black uppercase tracking-widest transition ${tab===id?'border-b-2 border-[#d8b06a] text-[#d8b06a]':'text-zinc-400 hover:text-white'}`}>{label}</button>)}
        </div>
        {tab === 'profile' ? <Profile profile={profile} email={currentUser.email} name={currentUser.name}/> : tab === 'payments' ? <Payments payments={payments}/> : <div className="mt-8 grid gap-5">
          {show.length ? show.map(r => { const v = vehicles.find(x=>x.id===r.vehicleId); if(!v) return null; return <motion.div key={r.id} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="rounded-[1.5rem] border border-[#d8b06a]/15 bg-white/[.035] p-4 shadow-2xl backdrop-blur md:p-5"><div className="grid gap-5 md:grid-cols-[220px_1fr_auto]"><img src={v.image} alt={v.name} className="h-40 w-full rounded-2xl object-cover"/><div><div className="flex flex-wrap items-center gap-3"><h3 className="text-2xl font-black">{v.name}</h3><span className="rounded-full border border-[#d8b06a]/30 bg-[#d8b06a]/10 px-3 py-1 text-xs font-bold uppercase text-[#d8b06a]">{r.status}</span></div><p className="mt-2 text-sm text-zinc-400">{v.category} • {v.transmission} • {v.fuelType}</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><Info icon={Calendar} label="Pickup" value={new Date(r.startDate).toLocaleDateString()}/><Info icon={Calendar} label="Return" value={new Date(r.endDate).toLocaleDateString()}/></div></div><div className="flex flex-col justify-center md:items-end"><p className="text-xs uppercase tracking-widest text-zinc-500">Total</p><p className="mt-1 text-2xl font-black text-[#d8b06a]">{formatCurrency(r.totalAmount)}</p><div className="mt-4 flex gap-2"><button onClick={()=>navigate(`/reserve/${v.id}`)} className="rounded-sm border border-[#d8b06a]/30 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#d8b06a] hover:bg-[#d8b06a]/10">Book Again</button>{r.status==='pending' && <button onClick={()=>cancelReservation(r.id)} className="rounded-sm border border-red-400/30 px-4 py-2 text-xs font-black uppercase tracking-wider text-red-300 hover:bg-red-500/10">Cancel</button>}</div></div></div></motion.div>}) : <Empty title={tab==='upcoming'?'No upcoming rentals':'No rental history'} />}
        </div>}
      </div>
    </div>
  );
};
const Info = ({icon:Icon,label,value}: any) => <div className="rounded-xl border border-white/10 bg-black/25 p-3"><p className="text-xs uppercase tracking-widest text-zinc-500">{label}</p><p className="mt-1 flex items-center gap-2 text-sm font-bold"><Icon className="h-4 w-4 text-[#d8b06a]"/>{value}</p></div>;
const Empty = ({title}:{title:string}) => <div className="rounded-[2rem] border border-[#d8b06a]/20 bg-white/[.03] p-12 text-center"><Heart className="mx-auto h-10 w-10 text-[#d8b06a]"/><h3 className="mt-4 text-2xl font-black">{title}</h3><p className="mt-2 text-zinc-400">Start by exploring the premium fleet.</p><Link to="/vehicles" className="mt-6 inline-flex rounded-sm bg-[#d8b06a] px-7 py-3 text-xs font-black uppercase tracking-widest text-black">Explore Fleet</Link></div>;
const Profile = ({profile,email,name}: any) => <div className="mt-8 rounded-[2rem] border border-[#d8b06a]/20 bg-white/[.035] p-8"><h2 className="text-2xl font-black">Profile Details</h2><div className="mt-6 grid gap-4 md:grid-cols-2"><Info icon={UserIcon} label="Name" value={profile?.name || name}/><Info icon={Mail} label="Email" value={profile?.email || email}/><Info icon={Phone} label="Phone" value={profile?.phone || 'Not added'}/><Info icon={MapPin} label="Address" value={profile?.address || 'Not added'}/><Info icon={Car} label="Driving licence" value={profile?.drivingLicenseNo || 'Not added'}/><Info icon={Star} label="Membership" value="Premium customer"/></div></div>;
const Payments = ({payments}: any) => <div className="mt-8 grid gap-4">{payments.length ? payments.map((p:any)=><div key={p.id} className="rounded-2xl border border-[#d8b06a]/15 bg-white/[.035] p-5 flex items-center justify-between"><div className="flex items-center gap-3"><CreditCard className="h-5 w-5 text-[#d8b06a]"/><div><p className="font-bold">{p.method}</p><p className="text-sm text-zinc-500">{p.status}</p></div></div><p className="text-xl font-black text-[#d8b06a]">{formatCurrency(p.amount)}</p></div>) : <Empty title="No payments yet"/>}</div>;
