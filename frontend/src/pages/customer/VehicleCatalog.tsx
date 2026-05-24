import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Filter, Grid2X2, List, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { VehicleCard } from '../../components/ui/VehicleCard';
import { VehicleCategory } from '../../types';

export const VehicleCatalog: React.FC = () => {
  const { vehicles } = useAppContext();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'All'>('All');
  const [selectedTransmission, setSelectedTransmission] = useState<'All' | 'Auto' | 'Manual'>('All');
  const [fuel, setFuel] = useState<'All' | 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric'>('All');
  const [sort, setSort] = useState('premium');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const categories: (VehicleCategory | 'All')[] = ['All', 'Car', 'SUV', 'Truck', 'Van', 'Bus', 'Jeep', 'Bike'];

  const filteredVehicles = useMemo(() => {
    const result = vehicles.filter((vehicle) => {
      const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || vehicle.category === selectedCategory;
      const matchesTransmission = selectedTransmission === 'All' || vehicle.transmission === selectedTransmission;
      const matchesFuel = fuel === 'All' || vehicle.fuelType === fuel;
      return matchesSearch && matchesCategory && matchesTransmission && matchesFuel && vehicle.status === 'available';
    });
    return result.sort((a,b) => {
      if (sort === 'low') return a.dailyRate - b.dailyRate;
      if (sort === 'high') return b.dailyRate - a.dailyRate;
      if (sort === 'new') return b.year - a.year;
      return Number(!!b.isPremium) - Number(!!a.isPremium);
    });
  }, [vehicles, searchTerm, selectedCategory, selectedTransmission, fuel, sort]);

  const clear = () => { setSearchTerm(''); setSelectedCategory('All'); setSelectedTransmission('All'); setFuel('All'); setSort('premium'); };

  return (
    <div className="luxury-page min-h-screen bg-[#050505] text-white">
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1800&auto=format&fit=crop" alt="Luxury fleet" className="h-full w-full object-cover opacity-35"/><div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#050505]/80 to-[#050505]"/></div>
        <motion.div animate={{ scale:[1,1.08,1], opacity:[.25,.55,.25] }} transition={{duration:8, repeat:Infinity}} className="absolute right-10 top-20 h-96 w-96 rounded-full bg-[#d8b06a]/10 blur-3xl"/>
        <div className="relative z-10 mx-auto max-w-7xl pt-10 text-center">
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-xs font-black uppercase tracking-[0.45em] text-[#d8b06a]">Premium Inventory</motion.p>
          <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="mx-auto mt-4 max-w-4xl font-serif text-5xl font-black leading-[.95] sm:text-7xl">Choose your next <span className="lux-gold-text">signature ride.</span></motion.h1>
          <motion.p initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="mx-auto mt-6 max-w-2xl text-zinc-300">Search, filter and book premium vehicles with a refined luxury showroom experience.</motion.p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="sticky top-24 z-30 mb-8 rounded-[1.5rem] border border-[#d8b06a]/20 bg-black/70 p-4 shadow-2xl backdrop-blur-2xl">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_auto_auto] items-center">
            <div className="relative"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#d8b06a]"/><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[.06] py-4 pl-12 pr-4 text-white placeholder-zinc-500 outline-none transition focus:border-[#d8b06a]" placeholder="Search Aston, BMW, Tesla..." /></div>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">{categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`whitespace-nowrap rounded-sm px-4 py-3 text-xs font-black uppercase tracking-wider transition ${selectedCategory === category ? 'bg-[#d8b06a] text-black' : 'border border-white/10 bg-white/[.04] text-zinc-300 hover:border-[#d8b06a]/60 hover:text-white'}`}>{category}</button>)}</div>
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#d8b06a]/30 px-5 py-3 text-xs font-black uppercase tracking-wider text-[#d8b06a] transition hover:bg-[#d8b06a]/10"><SlidersHorizontal className="h-4 w-4"/> Filters</button>
            <div className="flex rounded-sm border border-white/10 p-1"><button onClick={()=>setView('grid')} className={`p-2 ${view==='grid'?'bg-[#d8b06a] text-black':'text-zinc-400'}`}><Grid2X2 className="h-4 w-4"/></button><button onClick={()=>setView('list')} className={`p-2 ${view==='list'?'bg-[#d8b06a] text-black':'text-zinc-400'}`}><List className="h-4 w-4"/></button></div>
          </div>
          {isFilterOpen && <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className="mt-4 grid gap-4 border-t border-white/10 pt-4 md:grid-cols-4">
            <Select label="Transmission" value={selectedTransmission} onChange={v=>setSelectedTransmission(v as any)} options={['All','Auto','Manual']} />
            <Select label="Fuel" value={fuel} onChange={v=>setFuel(v as any)} options={['All','Petrol','Diesel','Hybrid','Electric']} />
            <Select label="Sort by" value={sort} onChange={setSort} options={[['premium','Premium first'],['low','Price low to high'],['high','Price high to low'],['new','Newest first']]} />
            <button onClick={clear} className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-white/10 px-4 py-3 text-xs font-black uppercase tracking-wider text-zinc-300 hover:border-red-400/50 hover:text-red-200"><X className="h-4 w-4"/> Clear</button>
          </motion.div>}
        </div>

        <div className="mb-6 flex items-center justify-between"><p className="text-sm text-zinc-400">Showing <span className="font-black text-white">{filteredVehicles.length}</span> available vehicles</p><p className="hidden items-center gap-2 text-xs uppercase tracking-widest text-[#d8b06a] sm:flex"><Sparkles className="h-4 w-4"/> Luxury collection</p></div>

        {filteredVehicles.length > 0 ? <div className={view==='grid' ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid grid-cols-1 gap-5'}>{filteredVehicles.map((vehicle,index)=><motion.div key={vehicle.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:index*.04}} className={view==='list'?'max-w-none':''}><VehicleCard vehicle={vehicle} onClick={() => navigate(`/vehicles/${vehicle.id}`)} /></motion.div>)}</div> : <div className="rounded-[2rem] border border-[#d8b06a]/20 bg-white/[.03] p-12 text-center"><Filter className="mx-auto h-10 w-10 text-[#d8b06a]"/><h3 className="mt-4 text-2xl font-black">No vehicles found</h3><p className="mt-2 text-zinc-400">Adjust filters to reveal more luxury options.</p><button onClick={clear} className="mt-6 rounded-sm bg-[#d8b06a] px-7 py-3 text-xs font-black uppercase tracking-widest text-black">Clear Filters</button></div>}
      </section>
    </div>
  );
};

const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v:string)=>void; options: any[] }) => <label><span className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-500">{label}</span><select value={value} onChange={e=>onChange(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none focus:border-[#d8b06a]">{options.map((o:any)=>Array.isArray(o)?<option key={o[0]} value={o[0]}>{o[1]}</option>:<option key={o} value={o}>{o}</option>)}</select></label>;
