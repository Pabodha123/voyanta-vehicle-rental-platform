import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Car, Crown, Gem, Globe2, Headphones, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';

const fade = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.65 } };

export const AboutPage: React.FC = () => {
  const values = [
    ['Luxury First', Crown, 'Every screen, service touchpoint and vehicle is designed around a premium travel experience.'],
    ['Verified Fleet', ShieldCheck, 'Our fleet is inspected, cleaned and quality checked before every booking.'],
    ['Concierge Support', Headphones, 'Customers get fast assistance for bookings, payments, returns and special requests.'],
    ['Smart Mobility', Sparkles, 'AI-assisted vehicle matching helps customers choose the right ride for every journey.'],
  ];

  return (
    <div className="luxury-page overflow-hidden bg-[#050505] text-white">
      <section className="relative min-h-[78vh] flex items-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1800&auto=format&fit=crop" alt="Luxury showroom" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/70" />
        </div>
        <motion.div animate={{ scale: [1, 1.08, 1], opacity: [.35, .6, .35] }} transition={{ duration: 7, repeat: Infinity }} className="absolute right-10 top-28 h-80 w-80 rounded-full bg-[#d8b06a]/10 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-7xl w-full">
          <motion.p {...fade} className="mb-5 text-xs font-black uppercase tracking-[0.45em] text-[#d8b06a]">About Voyanta</motion.p>
          <motion.h1 {...fade} className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black leading-[.9]">Luxury mobility,<br/><span className="lux-gold-text">beautifully engineered.</span></motion.h1>
          <motion.p {...fade} className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">Voyanta is built as a 2026 premium vehicle rental platform — elegant, fast, responsive and conversion-focused. We combine real luxury cars, clear booking flows and trusted digital service.</motion.p>
          <motion.div {...fade} className="mt-9 flex flex-wrap gap-4">
            <Link to="/vehicles" className="rounded-sm bg-[#d8b06a] px-7 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1 hover:bg-[#f4d28b]">Explore Fleet</Link>
            <Link to="/register" className="rounded-sm border border-[#d8b06a]/40 bg-black/30 px-7 py-4 text-xs font-black uppercase tracking-widest text-white backdrop-blur transition hover:-translate-y-1 hover:bg-[#d8b06a]/10">Create Account</Link>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <motion.div {...fade} className="grid gap-6 md:grid-cols-4">
          {[["50K+", "Happy Customers"], ["10K+", "Premium Vehicles"], ["100+", "Cities Covered"], ["4.9★", "Average Rating"]].map(([n,l]) => <div key={l} className="rounded-2xl border border-[#d8b06a]/20 bg-white/[.03] p-7 text-center shadow-2xl backdrop-blur"><p className="text-4xl font-black text-white">{n}</p><p className="mt-2 text-xs uppercase tracking-widest text-zinc-400">{l}</p></div>)}
        </motion.div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[.9fr_1.1fr] items-center">
          <motion.div {...fade} className="relative overflow-hidden rounded-[2rem] border border-[#d8b06a]/20 bg-white/[.03] p-4 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=1400&auto=format&fit=crop" alt="Luxury car" className="h-[520px] w-full rounded-[1.5rem] object-cover" />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/10 bg-black/55 p-5 backdrop-blur-xl"><p className="text-xs uppercase tracking-widest text-[#d8b06a]">Digital showroom</p><h3 className="mt-2 text-2xl font-black">Premium cars, instant booking, clear payments.</h3></div>
          </motion.div>
          <div>
            <motion.p {...fade} className="text-xs font-black uppercase tracking-[0.35em] text-[#d8b06a]">Why choose us</motion.p>
            <motion.h2 {...fade} className="mt-3 font-serif text-4xl md:text-6xl font-black">A refined rental experience from search to return.</motion.h2>
            <motion.p {...fade} className="mt-6 text-zinc-300 leading-8">Our design focuses on trust, speed and premium presentation. Customers can browse luxury vehicles, compare specifications, create an account, complete booking steps and use a modern payment interface.</motion.p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(([title, Icon, text]) => <motion.div whileHover={{ y: -6 }} key={title as string} className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><Icon className="h-7 w-7 text-[#d8b06a]"/><h3 className="mt-4 font-bold text-white">{title as string}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{text as string}</p></motion.div>)}
            </div>
          </div>
        </div>

        <motion.div {...fade} className="mt-20 rounded-[2rem] border border-[#d8b06a]/20 bg-gradient-to-r from-[#d8b06a]/15 via-white/[.04] to-transparent p-8 md:p-12 text-center">
          <Gem className="mx-auto h-10 w-10 text-[#d8b06a]"/>
          <h2 className="mt-4 font-serif text-4xl font-black">Ready to drive something extraordinary?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-300">Browse the fleet, select your dates and complete the booking with a smooth luxury interface.</p>
          <Link to="/vehicles" className="mt-8 inline-flex rounded-sm bg-[#d8b06a] px-8 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1">View Premium Fleet</Link>
        </motion.div>
      </section>
    </div>
  );
};
