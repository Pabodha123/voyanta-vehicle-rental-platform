import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Banknote, Building, CalendarDays, CheckCircle2, CreditCard, Globe, Info, Lock, MapPin, Shield, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { PaymentMethod, RateType } from '../../types';
import { formatCurrency } from '../../utils/format';

type CardState = { name: string; number: string; expiry: string; cvv: string };

export const ReservationFlow: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getVehicleById, currentUser, customers, addReservation } = useAppContext();
  const vehicle = getVehicleById(id || '');
  const customerProfile = customers.find(c => c.email === currentUser?.email) || customers[0];
  const [step, setStep] = useState(1);
  const [pickupLocation, setPickupLocation] = useState('Colombo City Office');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [addInsurance, setInsurance] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [card, setCard] = useState<CardState>({ name: '', number: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  if (!vehicle) return <Navigate to="/vehicles" replace />;

  const duration = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }, [startDate, endDate]);
  const rateType: RateType = duration >= 30 ? 'monthly' : duration >= 7 ? 'weekly' : 'daily';
  const baseRate = duration >= 30 ? Math.floor(duration / 30) * vehicle.monthlyRate + (duration % 30) * vehicle.dailyRate : duration >= 7 ? Math.floor(duration / 7) * vehicle.weeklyRate + (duration % 7) * vehicle.dailyRate : duration * vehicle.dailyRate;
  const insuranceCost = addInsurance ? baseRate * 0.1 : 0;
  const serviceFee = baseRate > 0 ? 1250 : 0;
  const totalAmount = baseRate + insuranceCost + serviceFee;

  const validateDates = () => {
    const next: Record<string, string> = {};
    if (!pickupLocation.trim()) next.pickupLocation = 'Pickup location is required.';
    if (!startDate) next.startDate = 'Pickup date is required.';
    if (!endDate) next.endDate = 'Return date is required.';
    if (startDate && endDate && new Date(endDate) <= new Date(startDate)) next.endDate = 'Return date must be after pickup date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validatePayment = () => {
    const next: Record<string, string> = {};
    if (paymentMethod === 'card' || paymentMethod === 'online') {
      if (card.name.trim().length < 2) next.cardName = 'Cardholder name is required.';
      if (card.number.replace(/\s/g, '').length < 16) next.cardNumber = 'Enter a 16-digit card number.';
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) next.expiry = 'Use MM/YY format.';
      if (!/^\d{3,4}$/.test(card.cvv)) next.cvv = 'Enter a valid CVV.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (step === 1 && !validateDates()) return;
    if (step === 2 && !currentUser) return;
    if (step === 3 && !termsAccepted) {
      setErrors({ terms: 'Please accept the Terms & Conditions before proceeding.' });
      return;
    }
    setErrors({});
    setStep(step + 1);
  };

  const submitBooking = async () => {
    if (!validatePayment()) return;
    setIsSubmitting(true);
    try {
      await addReservation({ customerId: customerProfile?.id || '', vehicleId: vehicle.id, startDate: new Date(startDate).toISOString(), endDate: new Date(endDate).toISOString(), insuranceAdded: addInsurance, totalAmount, status: 'pending', rateType, paymentMethod });
      setStep(5);
    } finally { setIsSubmitting(false); }
  };

  const progress = ['Dates', 'Options', 'Review', 'Payment'];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-10 max-w-7xl mx-auto">
      <Link to={`/vehicles/${vehicle.id}`} className="inline-flex items-center gap-2 text-silver hover:text-white mb-6"><ArrowLeft className="w-4 h-4"/>Back to vehicle</Link>
      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="glass-panel rounded-[2rem] p-6 md:p-8">
          <div className="flex items-center gap-2 mb-8 overflow-x-auto">
            {progress.map((label, index) => <div key={label} className="flex items-center gap-2 min-w-fit"><div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${step > index + 1 ? 'bg-status-success text-white' : step === index + 1 ? 'bg-accent-blue text-white' : 'bg-white/10 text-silver'}`}>{step > index + 1 ? <CheckCircle2 className="w-5 h-5"/> : index + 1}</div><span className="text-sm text-silver-light font-medium">{label}</span>{index < progress.length - 1 && <div className="w-10 h-px bg-white/10"/>}</div>)}
          </div>

          {step === 1 && <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="space-y-6">
            <h1 className="text-3xl font-black text-white">Select pickup and return details</h1>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="md:col-span-2"><label className="block text-sm text-silver mb-2">Pickup location</label><div className="relative"><MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-light"/><input value={pickupLocation} onChange={e=>setPickupLocation(e.target.value)} className={`w-full pl-11 pr-4 py-3 rounded-xl bg-navy-dark border ${errors.pickupLocation?'border-status-error':'border-white/10'} text-white focus:ring-2 focus:ring-accent-blue outline-none`} /></div>{errors.pickupLocation && <p className="text-status-error text-xs mt-1">{errors.pickupLocation}</p>}</div>
              <div><label className="block text-sm text-silver mb-2">Pickup date & time</label><input type="datetime-local" min={new Date().toISOString().slice(0,16)} value={startDate} onChange={e=>setStartDate(e.target.value)} className={`w-full px-4 py-3 rounded-xl bg-navy-dark border ${errors.startDate?'border-status-error':'border-white/10'} text-white focus:ring-2 focus:ring-accent-blue outline-none`} />{errors.startDate && <p className="text-status-error text-xs mt-1">{errors.startDate}</p>}</div>
              <div><label className="block text-sm text-silver mb-2">Return date & time</label><input type="datetime-local" min={startDate || new Date().toISOString().slice(0,16)} value={endDate} onChange={e=>setEndDate(e.target.value)} className={`w-full px-4 py-3 rounded-xl bg-navy-dark border ${errors.endDate?'border-status-error':'border-white/10'} text-white focus:ring-2 focus:ring-accent-blue outline-none`} />{errors.endDate && <p className="text-status-error text-xs mt-1">{errors.endDate}</p>}</div>
            </div>
            {duration > 0 && <div className="p-4 bg-accent-blue/10 border border-accent-blue/20 rounded-2xl flex gap-3"><Info className="w-5 h-5 text-accent-light"/><p className="text-silver-light">Duration: <span className="text-white font-bold">{duration} days</span>. Applied rate: <span className="text-accent-light font-bold">{rateType}</span>.</p></div>}
            <div className="flex justify-end"><button onClick={goNext} className="bg-accent-blue hover:bg-accent-light text-white px-7 py-3 rounded-xl font-bold flex items-center gap-2">Continue <ArrowRight className="w-5 h-5"/></button></div>
          </motion.div>}

          {step === 2 && <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="space-y-6">
            <h1 className="text-3xl font-black text-white">Add-ons and account</h1>
            <button onClick={()=>setInsurance(!addInsurance)} className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${addInsurance?'bg-accent-blue/10 border-accent-blue':'bg-navy-dark border-white/10 hover:border-white/30'}`}><div className="flex items-start justify-between gap-4"><div className="flex gap-4"><div className="p-3 rounded-xl bg-accent-blue/15 text-accent-light"><Shield className="w-6 h-6"/></div><div><h3 className="text-white text-lg font-bold">Comprehensive insurance</h3><p className="text-silver mt-1">Collision, theft, and liability coverage for peace of mind.</p></div></div><div className="text-right text-white font-bold">+10%{addInsurance && <CheckCircle2 className="w-5 h-5 ml-auto mt-3 text-status-success"/>}</div></div></button>
            {!currentUser ? <div className="p-6 rounded-2xl bg-status-warning/10 border border-status-warning/30"><h3 className="text-white font-bold mb-2">Login required</h3><p className="text-silver mb-4">Please login or create an account before confirming the booking.</p><div className="flex gap-3"><Link to="/login" className="px-5 py-2 rounded-xl bg-white/10 text-white">Login</Link><Link to="/register" className="px-5 py-2 rounded-xl bg-accent-blue text-white">Sign up</Link></div></div> : <div className="p-5 rounded-2xl bg-status-success/10 border border-status-success/30 flex gap-3"><User className="w-5 h-5 text-status-success"/><p className="text-silver-light">Booking as <span className="text-white font-bold">{currentUser.name}</span></p></div>}
            <div className="flex justify-between"><button onClick={()=>setStep(1)} className="text-silver hover:text-white px-4 py-3">Back</button><button disabled={!currentUser} onClick={goNext} className="bg-accent-blue hover:bg-accent-light text-white px-7 py-3 rounded-xl font-bold disabled:opacity-50">Review details</button></div>
          </motion.div>}

          {step === 3 && <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="space-y-6">
            <h1 className="text-3xl font-black text-white">Review booking</h1>
            <Summary vehicle={vehicle.name} location={pickupLocation} start={startDate} end={endDate} duration={duration} baseRate={baseRate} insuranceCost={insuranceCost} serviceFee={serviceFee} totalAmount={totalAmount} />
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-black text-white mb-3">Rental Agreement & Terms</h2>
              <p className="text-silver-light mb-4">Before proceeding with payment, please confirm the following:</p>
              <ul className="space-y-3 text-silver-light mb-5">
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />I have reviewed the vehicle details and condition.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />I understand that I am responsible for any damage caused during the rental period.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />I agree to return the vehicle on the selected date and time.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />I understand that late return charges may apply.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />I agree to follow all rental policies and traffic regulations.</li>
              </ul>
              <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${termsAccepted ? 'bg-accent-blue/10 border-accent-blue' : 'bg-navy-dark border-white/10 hover:border-white/30'}`}>
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={e=>{setTermsAccepted(e.target.checked); if(e.target.checked) setErrors({});}}
                  className="mt-1 h-5 w-5 accent-blue-500"
                />
                <span className="text-white font-semibold">I have read and agree to the Terms & Conditions.</span>
              </label>
              {errors.terms && <p className="text-status-error text-sm mt-3">{errors.terms}</p>}
            </div>
            <div className="flex justify-between"><button onClick={()=>setStep(2)} className="text-silver hover:text-white px-4 py-3">Back</button><button onClick={goNext} className={`px-7 py-3 rounded-xl font-bold transition-all ${termsAccepted ? 'bg-accent-blue hover:bg-accent-light text-white' : 'bg-white/10 text-silver cursor-not-allowed'}`}>Continue to payment</button></div>
          </motion.div>}

          {step === 4 && <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="space-y-6">
            <h1 className="text-3xl font-black text-white">Payment</h1>
            <div className="grid sm:grid-cols-2 gap-3">{[['card',CreditCard,'Card'],['online',Globe,'Online gateway'],['cash',Banknote,'Pay at pickup'],['bank_transfer',Building,'Bank transfer']].map(([id,Icon,label]) => <button key={id as string} onClick={()=>{setPaymentMethod(id as PaymentMethod);setErrors({});}} className={`p-4 rounded-2xl border flex items-center gap-3 ${paymentMethod===id?'bg-accent-blue/10 border-accent-blue text-white':'bg-navy-dark border-white/10 text-silver hover:border-white/30'}`}><Icon className="w-5 h-5"/>{label as string}</button>)}</div>
            {(paymentMethod === 'card' || paymentMethod === 'online') ? <div className="grid md:grid-cols-2 gap-4 glass-panel rounded-2xl p-5">
              <Field label="Cardholder name" value={card.name} error={errors.cardName} onChange={v=>setCard({...card,name:v})} placeholder="John Doe" />
              <Field label="Card number" value={card.number} error={errors.cardNumber} onChange={v=>setCard({...card,number:v.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19)})} placeholder="4242 4242 4242 4242" />
              <Field label="Expiry" value={card.expiry} error={errors.expiry} onChange={v=>setCard({...card,expiry:v.replace(/\D/g,'').replace(/^(\d{2})(\d)/,'$1/$2').slice(0,5)})} placeholder="MM/YY" />
              <Field label="CVV" value={card.cvv} error={errors.cvv} onChange={v=>setCard({...card,cvv:v.replace(/\D/g,'').slice(0,4)})} placeholder="123" />
              <div className="md:col-span-2 flex gap-2 text-xs text-silver"><Lock className="w-4 h-4 text-status-success"/>Secure payment UI for demo. Connect your real gateway later.</div>
            </div> : <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 text-silver-light">Your booking will be created with payment marked as pending until staff confirms it.</div>}
            <div className="flex justify-between"><button disabled={isSubmitting} onClick={()=>setStep(3)} className="text-silver hover:text-white px-4 py-3">Back</button><button disabled={isSubmitting} onClick={submitBooking} className="bg-status-success hover:bg-status-success/90 text-white px-7 py-3 rounded-xl font-bold flex items-center gap-2 disabled:opacity-60">{isSubmitting ? 'Processing...' : `Confirm & Pay ${formatCurrency(totalAmount)}`} <CheckCircle2 className="w-5 h-5"/></button></div>
          </motion.div>}

          {step === 5 && <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="text-center py-16"><div className="w-24 h-24 bg-status-success/20 rounded-full mx-auto flex items-center justify-center mb-6"><CheckCircle2 className="w-12 h-12 text-status-success"/></div><h1 className="text-4xl font-black text-white">Booking confirmed</h1><p className="text-silver mt-3">Your reservation has been created successfully.</p><div className="flex flex-col sm:flex-row gap-3 justify-center mt-8"><Link to="/customer/dashboard" className="px-6 py-3 bg-accent-blue text-white rounded-xl font-bold">Go to dashboard</Link><Link to="/vehicles" className="px-6 py-3 bg-white/10 text-white rounded-xl font-bold">Browse more vehicles</Link></div></motion.div>}
        </div>

        <aside className="glass-panel rounded-[2rem] p-5 h-fit sticky top-24">
          <img src={vehicle.image} alt={vehicle.name} className="w-full h-52 object-cover rounded-2xl mb-5" />
          <h2 className="text-2xl font-black text-white">{vehicle.name}</h2>
          <div className="flex items-center gap-2 text-silver mt-2"><CalendarDays className="w-4 h-4"/>{vehicle.year} • {vehicle.seats} seats • {vehicle.transmission}</div>
          <div className="mt-6 space-y-3 text-sm"><Row label="Daily" value={formatCurrency(vehicle.dailyRate)} /><Row label="Weekly" value={formatCurrency(vehicle.weeklyRate)} /><Row label="Monthly" value={formatCurrency(vehicle.monthlyRate)} /><div className="border-t border-white/10 pt-3"><Row label="Current total" value={formatCurrency(totalAmount)} bold /></div></div>
        </aside>
      </div>
    </div>
  );
};

const Row = ({ label, value, bold=false }: { label: string; value: string; bold?: boolean }) => <div className="flex justify-between"><span className="text-silver">{label}</span><span className={bold ? 'text-accent-light text-xl font-black' : 'text-white font-semibold'}>{value}</span></div>;
const Field = ({ label, value, onChange, placeholder, error }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; error?: string }) => <div><label className="block text-sm text-silver mb-1.5">{label}</label><input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className={`w-full px-4 py-3 rounded-xl bg-navy-dark border ${error?'border-status-error':'border-white/10'} text-white focus:ring-2 focus:ring-accent-blue outline-none`} />{error && <p className="text-status-error text-xs mt-1">{error}</p>}</div>;
const Summary = ({ vehicle, location, start, end, duration, baseRate, insuranceCost, serviceFee, totalAmount }: any) => <div className="glass-panel rounded-2xl p-6 space-y-3"><Row label="Vehicle" value={vehicle}/><Row label="Pickup location" value={location}/><Row label="Pickup" value={new Date(start).toLocaleString()}/><Row label="Return" value={new Date(end).toLocaleString()}/><Row label="Duration" value={`${duration} days`}/><div className="border-t border-white/10 pt-3 space-y-3"><Row label="Base rate" value={formatCurrency(baseRate)}/><Row label="Insurance" value={formatCurrency(insuranceCost)}/><Row label="Service fee" value={formatCurrency(serviceFee)}/><Row label="Total" value={formatCurrency(totalAmount)} bold/></div></div>;
