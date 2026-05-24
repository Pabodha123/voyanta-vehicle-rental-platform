import React, { useMemo, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarClock,
  Car,
  ChevronDown,
  Crown,
  Gem,
  Globe2,
  Headphones,
  Heart,
  MapPin,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { VehicleCard } from '../components/ui/VehicleCard';
import { formatCurrency } from '../utils/format';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.65, ease: 'easeOut' },
};

const heroCars = [
  {
    name: 'Toyota Land Cruiser Prado',
    tag: 'Premium SUV',
    price: 'LKR 20.7k/day',
    image: '/images/vehicles/toyota-land-cruiser-prado.jpg',
    accent: 'from-amber-500/35 via-black/10 to-white/5',
  },
  {
    name: 'Jeep Wrangler',
    tag: 'Adventure Luxury',
    price: 'LKR 21.4k/day',
    image: '/images/vehicles/jeep-waranglear.jpg',
    accent: 'from-yellow-200/25 via-black/10 to-slate-500/10',
  },
  {
    name: 'Toyota Prius',
    tag: 'Hybrid Comfort',
    price: 'LKR 8.5k/day',
    image: '/images/vehicles/toyota-prius.jpg',
    accent: 'from-blue-400/30 via-black/10 to-emerald-400/10',
  },
];

export const LandingPage: React.FC = () => {
  const { vehicles } = useAppContext();
  const navigate = useNavigate();
  const [faq, setFaq] = useState(0);
  const [activeCar, setActiveCar] = useState(0);
  const featuredVehicles = useMemo(() => (vehicles.filter(v => v.isPremium).concat(vehicles)).slice(0, 3), [vehicles]);
  const [search, setSearch] = useState({ location: 'Colombo City', pickup: '', returnDate: '', type: 'Luxury' });
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const carRotateX = useTransform(rotateY, [-35, 35], [5, -5]);
  const carRotateY = useTransform(rotateX, [-35, 35], [-8, 8]);

  const submitHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/vehicles');
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set(event.clientX - bounds.left - bounds.width / 2);
    rotateY.set(event.clientY - bounds.top - bounds.height / 2);
  };

  const services = [
    ['Premium Collection', Gem, 'Handpicked luxury vehicles from the world’s most prestigious brands.'],
    ['Certified Quality', ShieldCheck, 'Every vehicle is inspected for uncompromised comfort and safety.'],
    ['Concierge Service', Headphones, 'Personalised assistance for a seamless luxury journey.'],
    ['AI Vehicle Match', Zap, 'Instant recommendations based on your trip style and occasion.'],
  ];

  const whyChoose = [
    ['Exclusive Selection', Crown, 'Access rare and high-end vehicles for every occasion.'],
    ['Unmatched Quality', Award, 'Premium service standards from booking to return.'],
    ['Client First', Users, 'Your comfort, privacy and time are our top priorities.'],
    ['Worldwide Feel', Globe2, 'A luxury rental experience designed for modern travellers.'],
  ];

  const faqs = [
    ['Can customers book instantly?', 'Yes. Users can search vehicles, select dates, complete customer details and continue to the payment UI.'],
    ['Does signup and login work?', 'Yes. Signup and login include clear frontend validation and demo fallback behavior.'],
    ['Is the website responsive?', 'Yes. The layout adapts for mobile, tablet and desktop screens with smooth animations.'],
  ];

  const current = heroCars[activeCar];

  return (
    <div className="luxury-page flex flex-col w-full overflow-hidden bg-[#050505] text-white">
      <section className="relative min-h-screen flex items-center overflow-hidden pt-24 lg:pt-20">
        <motion.div
          key={current.image}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0"
        >
          <img src={current.image} alt={current.name} className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,255,255,.03),transparent_20rem),linear-gradient(90deg,#050505_0%,rgba(5,5,5,.86)_34%,rgba(5,5,5,.35)_62%,rgba(5,5,5,.72)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/45" />
        </motion.div>

        <div className="absolute inset-0 pointer-events-none">
          <motion.div animate={{ opacity: [0.25, 0.7, 0.25], y: [0, -18, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute left-[10%] top-[18%] h-28 w-28 rounded-full border border-[#d8b06a]/20" />
          <motion.div animate={{ x: [0, 45, 0], y: [0, -35, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[8%] top-[16%] h-72 w-72 rounded-full bg-[#d8b06a]/10 blur-3xl" />
          <motion.div animate={{ x: [0, -36, 0], y: [0, 28, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-[32%] bottom-[20%] h-80 w-80 rounded-full bg-white/5 blur-3xl" />
          {[...Array(16)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-[#d8b06a]/50"
              style={{ left: `${8 + i * 5.7}%`, top: `${14 + (i % 6) * 12}%` }}
              animate={{ y: [0, -18, 0], opacity: [0.15, 0.7, 0.15] }}
              transition={{ duration: 4 + i * 0.2, delay: i * 0.15, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
          <motion.div initial={{ opacity: 0, x: -42 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85 }}>
            <motion.p className="mb-5 text-xs font-bold uppercase tracking-[0.48em] text-[#d8b06a]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Drive the extraordinary
            </motion.p>
            <h1 className="font-serif text-6xl font-black leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Luxury<br />
              <span className="lux-gold-text">Redefined.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-zinc-300 md:text-lg">
              Discover elite performance, unmatched comfort, instant booking and a futuristic digital showroom built for premium travellers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/vehicles" className="group inline-flex items-center justify-center gap-3 rounded-sm bg-[#d8b06a] px-7 py-4 text-sm font-black uppercase tracking-wider text-black shadow-[0_18px_50px_rgba(216,176,106,.25)] transition hover:-translate-y-1 hover:bg-[#f2cf8a]">
                Explore Inventory <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <button type="button" onClick={() => document.getElementById('premium-services')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center justify-center gap-3 rounded-sm border border-[#d8b06a]/35 bg-black/20 px-7 py-4 text-sm font-black uppercase tracking-wider text-white backdrop-blur-md transition hover:-translate-y-1 hover:border-[#d8b06a] hover:bg-[#d8b06a]/10">
                <Play className="h-4 w-4 text-[#d8b06a]" /> Watch Experience
              </button>
            </div>

            <div className="mt-9 grid max-w-xl grid-cols-3 gap-5 border-t border-[#d8b06a]/20 pt-6">
              {[
                ['50+', 'Premium brands'],
                ['100+', 'Luxury models'],
                ['10k+', 'Happy clients'],
              ].map(([value, label]) => (
                <motion.div key={label} whileHover={{ y: -4 }} className="group">
                  <div className="flex items-center gap-2 text-2xl font-black text-white"><Star className="h-4 w-4 text-[#d8b06a]" />{value}</div>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">{label}</p>
                </motion.div>
              ))}
            </div>

            <motion.form onSubmit={submitHeroSearch} {...fadeUp} className="mt-8 grid gap-3 rounded-2xl border border-[#d8b06a]/20 bg-black/40 p-4 shadow-2xl backdrop-blur-xl sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]">
              <label className="relative">
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-zinc-400">Pickup</span>
                <MapPin className="absolute bottom-3 left-3 h-4 w-4 text-[#d8b06a]" />
                <input value={search.location} onChange={e => setSearch({ ...search, location: e.target.value })} className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-3 text-sm text-white outline-none transition focus:border-[#d8b06a]" />
              </label>
              <label>
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-zinc-400">Pickup date</span>
                <input type="datetime-local" value={search.pickup} onChange={e => setSearch({ ...search, pickup: e.target.value })} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none transition focus:border-[#d8b06a]" />
              </label>
              <label>
                <span className="mb-1 block text-[11px] uppercase tracking-widest text-zinc-400">Vehicle type</span>
                <select value={search.type} onChange={e => setSearch({ ...search, type: e.target.value })} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none transition focus:border-[#d8b06a]"><option>Luxury</option><option>Sports</option><option>Electric</option><option>SUV</option></select>
              </label>
              <button className="self-end rounded-xl bg-white px-5 py-3 text-sm font-black uppercase tracking-wider text-black transition hover:bg-[#d8b06a] sm:col-span-2 xl:col-span-1">Find Ride</button>
            </motion.form>
          </motion.div>

          <motion.div onMouseMove={handleMouseMove} onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }} className="relative hidden min-h-[620px] items-center justify-center lg:flex">
            <motion.div style={{ rotateX: carRotateX, rotateY: carRotateY }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} className="relative h-[520px] w-full max-w-[760px] rounded-[2.5rem] border border-[#d8b06a]/20 bg-black/25 p-5 shadow-[0_40px_120px_rgba(0,0,0,.65)] backdrop-blur-sm">
              <div className={`absolute -inset-2 rounded-[2.7rem] bg-gradient-to-tr ${current.accent} opacity-80 blur-2xl`} />
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a]">
                <motion.img key={current.image + activeCar} initial={{ opacity: 0, scale: 1.12, x: 60 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.85 }} src={current.image} alt={current.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <motion.div animate={{ x: ['-120%', '120%'] }} transition={{ duration: 4.6, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }} className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between gap-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8b06a]">{current.tag}</p>
                    <h2 className="mt-2 text-4xl font-black text-white">{current.name}</h2>
                  </div>
                  <div className="rounded-2xl border border-[#d8b06a]/25 bg-black/55 px-6 py-4 text-right backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-widest text-[#d8b06a]">from</p>
                    <p className="text-3xl font-black text-white">{current.price}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-3 rounded-full border border-[#d8b06a]/20 bg-black/45 p-2 backdrop-blur-xl">
              {heroCars.map((car, i) => (
                <button key={car.name} onClick={() => setActiveCar(i)} className={`h-14 w-24 overflow-hidden rounded-full border transition ${activeCar === i ? 'border-[#d8b06a] opacity-100' : 'border-white/10 opacity-55 hover:opacity-90'}`}>
                  <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative border-y border-white/5 bg-[#070707] px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.42em] text-[#d8b06a]">Experience Excellence</p>
          <h2 className="mt-3 font-serif text-4xl font-black text-white md:text-5xl">Premium Services</h2>
          <p className="mt-4 text-zinc-400">Every detail is crafted to deliver the ultimate luxury vehicle rental experience.</p>
        </motion.div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, Icon, text]) => (
            <motion.div key={title as string} whileHover={{ y: -10, scale: 1.015 }} className="group rounded-xl border border-white/8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-7 shadow-2xl transition hover:border-[#d8b06a]/35">
              <Icon className="h-11 w-11 text-[#d8b06a] transition group-hover:scale-110" />
              <h3 className="mt-7 text-lg font-black text-white">{title as string}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{text as string}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative bg-[#050505] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.38em] text-[#d8b06a]">Our Collection</p>
              <h2 className="mt-2 font-serif text-4xl font-black text-white md:text-5xl">Featured Luxury Cars</h2>
            </div>
            <Link to="/vehicles" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#d8b06a]">View all inventory <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredVehicles.map((v, index) => (
              <motion.div key={v.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <VehicleCard vehicle={v} onClick={() => navigate(`/vehicles/${v.id}`)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/5 bg-[#070707] px-4 py-20 sm:px-6 lg:px-8">
        <img src="/images/vehicles/toyota-fortuner.jpg" alt="Luxury detail" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/92 to-[#050505]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="font-serif text-4xl font-black text-white md:text-5xl">Why Choose Voyanta Motors?</h2>
            <div className="mx-auto mt-4 h-px w-24 bg-[#d8b06a]" />
          </motion.div>
          <div className="mt-12 grid gap-0 rounded-2xl border border-white/10 bg-black/35 backdrop-blur-sm md:grid-cols-4">
            {whyChoose.map(([title, Icon, text], index) => (
              <motion.div key={title as string} whileHover={{ y: -8 }} className={`p-8 text-center ${index !== 0 ? 'md:border-l md:border-white/10' : ''}`}>
                <Icon className="mx-auto h-10 w-10 text-[#d8b06a]" />
                <h3 className="mt-5 text-base font-black text-white">{title as string}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{text as string}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#050505] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...fadeUp} className="rounded-3xl border border-[#d8b06a]/20 bg-gradient-to-br from-[#d8b06a]/12 to-white/[0.03] p-8">
            <p className="text-xs font-bold uppercase tracking-[0.38em] text-[#d8b06a]">AI Vehicle Match</p>
            <h2 className="mt-3 font-serif text-4xl font-black text-white">Where are you going today?</h2>
            <p className="mt-4 text-zinc-400">Choose your trip type and let Voyanta recommend the perfect premium vehicle instantly.</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {['Airport VIP', 'Business', 'Wedding', 'Weekend'].map((type, i) => <button key={type} onClick={() => navigate('/vehicles')} className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${i === 1 ? 'border-[#d8b06a] bg-[#d8b06a] text-black' : 'border-white/10 bg-white/5 text-white hover:border-[#d8b06a]/50'}`}>{type}</button>)}
            </div>
            <div className="mt-6 rounded-2xl border border-[#d8b06a]/20 bg-black/35 p-5">
              <p className="text-sm text-zinc-400">Recommended vehicle</p>
              <p className="mt-1 text-2xl font-black text-white">{current.name}</p>
              <p className="mt-1 text-[#d8b06a]">{current.price} • Available today • 4.9★ rating</p>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <h2 className="font-serif text-4xl font-black text-white">Frequently Asked Questions</h2>
            <div className="mt-8 space-y-3">
              {faqs.map(([q, a], i) => (
                <div key={q} className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                  <button onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between p-5 text-left font-bold text-white">
                    {q}<ChevronDown className={`h-5 w-5 text-[#d8b06a] transition ${faq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {faq === i && <p className="px-5 pb-5 text-sm leading-7 text-zinc-400">{a}</p>}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
