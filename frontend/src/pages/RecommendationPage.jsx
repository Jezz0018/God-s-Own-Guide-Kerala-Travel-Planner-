import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Star, MapPin, Calendar, Users, Zap, 
  Mountain, Waves, Droplets, Camera, Utensils, 
  Palmtree, Heart, Landmark, Footprints, History, 
  Coffee, ShoppingBag, Wind, ArrowRight, ChevronRight,
  Info, Clock, Hotel as HotelIcon, Coffee as RestaurantIcon, CheckCircle,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageWithFallback from '../components/ImageWithFallback';
import RouteMap from '../components/RouteMap';

const RecommendationPage = () => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [expandedDest, setExpandedDest] = useState(null);
  
  const [preferences, setPreferences] = useState({
    budget: 5000,
    duration: 5,
    interests: [],
    priorities: {
      budget: 5,
      comfort: 7,
      adventure: 4,
      relaxation: 6,
      sightseeing: 8
    },
    groupType: 'Solo',
    pace: 'Balanced',
    hotelType: 'Moderate'
  });

  const hotelOptions = [
    { id: 'Budget Friendly', label: 'Budget Friendly', range: '₹1,000 - ₹3,000' },
    { id: 'Moderate', label: 'Moderate', range: '₹2,500 - ₹4,500' },
    { id: 'Premium', label: 'Premium', range: '₹5,000 - ₹15,000' }
  ];

  const experiences = [
    { id: 'Hill Station', name: 'Hill Stations', icon: Mountain },
    { id: 'Waterfalls', name: 'Waterfalls', icon: Droplets },
    { id: 'Backwaters', name: 'Backwaters', icon: Waves },
    { id: 'Beach', name: 'Beaches', icon: Palmtree },
    { id: 'Wildlife', name: 'Wildlife', icon: Footprints },
    { id: 'Trekking', name: 'Trekking', icon: Footprints },
    { id: 'Adventure', name: 'Adventure Sports', icon: Zap },
    { id: 'Photography', name: 'Photography Spots', icon: Camera },
    { id: 'Temple', name: 'Temple Visits', icon: Landmark },
    { id: 'Culture', name: 'Cultural Experiences', icon: History },
    { id: 'Food', name: 'Local Food', icon: Utensils },
    { id: 'Shopping', name: 'Shopping', icon: ShoppingBag },
    { id: 'Romantic', name: 'Romantic', icon: Heart },
    { id: 'Family', name: 'Family Friendly', icon: Users },
    { id: 'Wellness', name: 'Ayurveda & Wellness', icon: Wind },
  ];

  const filterHotels = (hotels) => {
    if (!hotels) return [];
    const type = preferences.hotelType;
    if (type === 'Budget Friendly') return hotels.filter(h => h.pricePerNight <= 3000);
    if (type === 'Moderate') return hotels.filter(h => h.pricePerNight >= 2500 && h.pricePerNight <= 4500);
    if (type === 'Premium') return hotels.filter(h => h.pricePerNight >= 5000);
    return hotels;
  };

  const toggleInterest = (id) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(id) 
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }));
  };

  const handlePriorityChange = (key, val) => {
    setPreferences(prev => ({
      ...prev,
      priorities: { ...prev.priorities, [key]: parseInt(val) }
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_ML_API_URL}/recommend`, {
        user_id: user?.id,
        preferences
      });
      
      const detailedRecs = await Promise.all(data.map(async (rec) => {
        const { data: fullDest } = await axios.get(`${import.meta.env.VITE_API_URL}/api/destinations/${rec.id}`);
        // Handle potential nested data structure
        const destInfo = fullDest.value || fullDest;
        return { ...rec, ...destInfo };
      }));

      setRecommendations(detailedRecs);
      setStep(4);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const getDayRange = (idx, totalDests, totalDays) => {
    const daysPerDest = Math.floor(totalDays / totalDests);
    const remainder = totalDays % totalDests;
    let startDay = 1;
    for (let i = 0; i < idx; i++) {
      startDay += daysPerDest + (i < remainder ? 1 : 0);
    }
    const duration = daysPerDest + (idx < remainder ? 1 : 0);
    const endDay = startDay + duration - 1;
    if (startDay === endDay) return `Day ${startDay}`;
    return `Day ${startDay}-${endDay}`;
  };

  const btnVariants = {
    hover: { scale: 1.05, y: -2, transition: { duration: 0.2 } },
    tap: { scale: 0.95 }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {step < 4 && (
          <div className="mb-12 flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm border border-gray-100 max-w-5xl mx-auto">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3 flex-1 px-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-400'}`}>
                  {s}
                </div>
                <span className={`text-sm font-bold hidden md:block ${step >= s ? 'text-gray-900' : 'text-gray-400'}`}>
                  {s === 1 ? 'Experiences' : s === 2 ? 'Priorities' : 'Logistics'}
                </span>
                {s < 3 && <div className="h-0.5 flex-1 bg-gray-100 mx-2" />}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence mode='wait'>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} key="step1">
              <div className="text-center mb-12">
                <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-5xl font-black text-gray-900 mb-4 tracking-tight uppercase">What do you <span className="text-blue-600 italic text-6xl">crave?</span></motion.h1>
                <p className="text-lg text-gray-500 font-medium tracking-wide">Select multiple interests. Our AI will weave them into a perfect route.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
                {experiences.map(exp => {
                  const Icon = exp.icon;
                  const isSelected = preferences.interests.includes(exp.id);
                  return (
                    <motion.button
                      key={exp.id}
                      variants={btnVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={() => toggleInterest(exp.id)}
                      className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-4 group ${
                        isSelected 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200' 
                        : 'bg-white border-gray-100 text-gray-600 hover:border-blue-200 hover:bg-blue-50'
                      }`}
                    >
                      <div className={`p-3 rounded-2xl transition-colors ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-50 text-gray-400 group-hover:text-blue-600 group-hover:bg-white shadow-sm'}`}>
                        <Icon size={28} />
                      </div>
                      <span className="font-black text-[10px] uppercase tracking-widest text-center">{exp.name}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <motion.button 
                  variants={btnVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={nextStep} 
                  disabled={preferences.interests.length === 0} 
                  className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2 shadow-xl shadow-blue-200 uppercase tracking-widest"
                >
                  Continue <ChevronRight />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} key="step2" className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100 max-w-4xl mx-auto">
              <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tighter text-center uppercase">Master <span className="text-blue-600 italic">Priorities</span></h2>
              <div className="space-y-10 max-w-2xl mx-auto mb-12">
                {Object.keys(preferences.priorities).map(key => (
                  <motion.div key={key} whileHover={{ x: 5 }}>
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">{key}</label>
                      <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full font-black text-xs">{preferences.priorities[key]}/10</span>
                    </div>
                    <input type="range" min="1" max="10" className="w-full h-3 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600 transition-all hover:bg-blue-50" value={preferences.priorities[key]} onChange={(e) => handlePriorityChange(key, e.target.value)} />
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between max-w-2xl mx-auto pt-8 border-t border-gray-50">
                <motion.button whileHover={{ x: -5 }} onClick={prevStep} className="px-8 py-3 text-gray-400 font-black uppercase tracking-widest hover:text-gray-900">Back</motion.button>
                <motion.button variants={btnVariants} whileHover="hover" whileTap="tap" onClick={nextStep} className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg flex items-center gap-2 shadow-lg shadow-blue-100 uppercase tracking-widest">Next <ChevronRight /></motion.button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} key="step3" className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100 max-w-4xl mx-auto">
              <h2 className="text-4xl font-black text-gray-900 mb-12 tracking-tighter text-center uppercase">Route <span className="text-blue-600 italic">Logistics</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto mb-16">
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Group Configuration</label>
                    <div className="grid grid-cols-1 gap-3">
                      {['Solo', 'Couple', 'Friends', 'Family', 'Senior Citizens'].map(type => (
                        <motion.button 
                          key={type} 
                          variants={btnVariants}
                          whileHover="hover"
                          whileTap="tap"
                          onClick={() => setPreferences({...preferences, groupType: type})} 
                          className={`p-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest text-left transition-all ${preferences.groupType === type ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'border-gray-100 text-gray-600 hover:border-blue-200'}`}
                        >
                          {type}
                        </motion.button>
                      ))}
                    </div>
                 </div>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Pace & Comfort</label>
                    <div className="grid grid-cols-1 gap-3 mb-10">
                      {['Relaxed', 'Balanced', 'Packed'].map(pace => (
                        <motion.button 
                          key={pace} 
                          variants={btnVariants}
                          whileHover="hover"
                          whileTap="tap"
                          onClick={() => setPreferences({...preferences, pace: pace})} 
                          className={`p-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest text-left transition-all ${preferences.pace === pace ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'border-gray-100 text-gray-600 hover:border-blue-200'}`}
                        >
                          {pace}
                        </motion.button>
                      ))}
                    </div>
                    
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Stay Budget</label>
                    <div className="grid grid-cols-1 gap-3">
                      {hotelOptions.map(opt => (
                        <motion.button 
                          key={opt.id} 
                          variants={btnVariants}
                          whileHover="hover"
                          whileTap="tap"
                          onClick={() => setPreferences({...preferences, hotelType: opt.id})} 
                          className={`p-4 rounded-2xl border-2 text-left transition-all ${preferences.hotelType === opt.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'border-gray-100 text-gray-600 hover:border-blue-200'}`}
                        >
                           <div className="font-black text-[10px] uppercase tracking-widest">{opt.label}</div>
                           <div className={`text-[9px] font-bold ${preferences.hotelType === opt.id ? 'text-blue-100' : 'text-gray-400'}`}>{opt.range} / night</div>
                        </motion.button>
                      ))}
                    </div>
                 </div>
              </div>
              
              <div className="max-w-xs mx-auto mb-16">
                 <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 text-center">Duration (Days)</label>
                 <input type="number" className="w-full p-4 rounded-2xl border-2 border-gray-100 font-black text-center text-2xl focus:border-blue-600 focus:outline-none" value={preferences.duration} onChange={(e) => setPreferences({...preferences, duration: e.target.value})} />
              </div>

              <div className="flex justify-between max-w-3xl mx-auto pt-8 border-t border-gray-50">
                <motion.button whileHover={{ x: -5 }} onClick={prevStep} className="px-8 py-3 text-gray-400 font-black uppercase tracking-widest hover:text-gray-900">Back</motion.button>
                <motion.button 
                  variants={btnVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleSubmit} 
                  disabled={loading} 
                  className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-black text-xl flex items-center gap-3 shadow-2xl hover:bg-blue-600 transition-colors uppercase tracking-[0.2em]"
                >
                  {loading ? 'AI Architecting...' : 'Build Itinerary'} <Sparkles />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key="result">
              {/* Dashboard Header */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                 <div className="lg:col-span-3">
                    <RouteMap destinations={recommendations} />
                 </div>
                 <div className="flex flex-col gap-6">
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex-1 relative overflow-hidden group">
                       <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-700 opacity-50" />
                       <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4 relative z-10">Quality Score</p>
                       <div className="space-y-6 relative z-10">
                          <div className="flex justify-between items-center text-xs font-black text-gray-600 uppercase tracking-widest">
                             <span>Comfort Index</span>
                             <span className="text-blue-600">{preferences.priorities.comfort}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} animate={{ width: `${preferences.priorities.comfort*10}%` }} className="h-full bg-blue-600" />
                          </div>
                       </div>
                       <div className="mt-10 pt-8 border-t border-gray-50 relative z-10">
                          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Accomodation</p>
                          <p className="font-black text-gray-900 uppercase text-xs tracking-widest">{preferences.hotelType}</p>
                       </div>
                    </motion.div>
                    <motion.div whileHover={{ y: -5 }} className="bg-gray-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                       <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform"><Clock size={80} /></div>
                       <Clock className="text-blue-400 mb-6" />
                       <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-2">Smart Sequencing</h4>
                       <p className="text-gray-400 text-[11px] font-medium leading-relaxed uppercase tracking-wider">Route optimized for minimum fatigue. ~{recommendations.length * 4}h total transit.</p>
                    </motion.div>
                 </div>
              </div>

              {/* Master Route */}
              <div className="space-y-12">
                <div className="flex items-center gap-4 mb-12">
                   <div className="h-px flex-1 bg-gray-200" />
                   <h2 className="text-2xl font-black text-gray-900 uppercase tracking-[0.3em]">Master <span className="text-blue-600 italic">Itinerary</span></h2>
                   <div className="h-px flex-1 bg-gray-200" />
                </div>

                {recommendations.map((dest, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                    key={dest.id} 
                    className="bg-white rounded-[3.5rem] overflow-hidden shadow-xl border border-gray-100"
                  >
                    <div className="flex flex-col lg:flex-row">
                      <div className="lg:w-1/3 h-[450px] lg:h-auto relative overflow-hidden group">
                        <ImageWithFallback src={dest.imageUrl} className="w-full h-full group-hover:scale-110 transition-transform duration-[2s]" alt="" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute top-8 left-8 bg-blue-600 text-white px-6 py-2 rounded-2xl font-black shadow-2xl text-[10px] uppercase tracking-widest">
                          {getDayRange(idx, recommendations.length, preferences.duration)}
                        </div>
                      </div>
                      <div className="lg:w-2/3 p-10 lg:p-14">
                        <div className="flex justify-between items-start mb-10">
                          <div>
                             <h3 className="text-4xl font-black text-gray-900 mb-3 tracking-tighter uppercase">{dest.name}</h3>
                             <div className="flex items-center gap-4">
                                <span className="text-gray-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-1.5"><MapPin size={16} className="text-blue-600" /> {dest.city}</span>
                                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-blue-100">{dest.category}</span>
                             </div>
                          </div>
                          <motion.div whileHover={{ scale: 1.1 }} className="bg-yellow-50 px-5 py-3 rounded-[1.5rem] border border-yellow-100 flex flex-col items-center shadow-sm">
                             <Star className="text-yellow-500 fill-yellow-500 mb-1" size={20} />
                             <span className="text-xl font-black text-yellow-700">{dest.rating}</span>
                          </motion.div>
                        </div>

                        <motion.div whileHover={{ x: 5 }} className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-[2.5rem] rounded-l-lg mb-12 shadow-sm">
                          <div className="flex items-center gap-2 mb-4">
                             <Sparkles size={18} className="text-blue-600" />
                             <span className="font-black text-blue-800 text-[9px] uppercase tracking-[0.4em]">AI Intelligence Note</span>
                          </div>
                          <p className="text-blue-700 leading-relaxed font-bold italic text-base">"{dest.explanation}"</p>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                           <motion.div whileHover={{ y: -3 }} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm"><Landmark size={24} /></div>
                              <span className="font-black text-[9px] uppercase tracking-widest text-gray-500">{dest.attractions?.length || 0} Discovery Spots</span>
                           </motion.div>
                           <motion.div whileHover={{ y: -3 }} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm"><HotelIcon size={24} /></div>
                              <span className="font-black text-[9px] uppercase tracking-widest text-gray-500">{filterHotels(dest.hotels).length} Tiered Stays</span>
                           </motion.div>
                           <motion.div whileHover={{ y: -3 }} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm"><RestaurantIcon size={24} /></div>
                              <span className="font-black text-[9px] uppercase tracking-widest text-gray-500">{dest.restaurants?.length || 0} Local Eateries</span>
                           </motion.div>
                        </div>

                        <motion.button 
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setExpandedDest(expandedDest === dest.id ? null : dest.id)}
                          className={`w-full py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 border-2 ${expandedDest === dest.id ? 'bg-gray-900 border-gray-900 text-white shadow-2xl' : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50 hover:border-blue-600'}`}
                        >
                          {expandedDest === dest.id ? <>Close Details <ChevronUp /></> : <>Expand Planning Panel <ChevronDown /></>}
                        </motion.button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedDest === dest.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-gray-50 overflow-hidden bg-slate-50">
                          <div className="p-12 lg:p-16">
                             <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-12">
                                {/* Daily Schedule Column */}
                                <div className="lg:col-span-2">
                                   <h5 className="text-xl font-black text-gray-900 mb-12 flex items-center gap-3 uppercase tracking-widest"><Clock className="text-blue-600" /> Engagement Schedule</h5>
                                   <div className="space-y-12 relative">
                                      <div className="absolute left-[9px] top-2 bottom-4 w-0.5 bg-blue-100/50" />
                                      {[1, 2].map(dayNum => (
                                        <div key={dayNum} className="relative pl-10">
                                          <div className="absolute left-0 top-0 w-5 h-5 rounded-full bg-white border-4 border-blue-600 shadow-lg z-10" />
                                          <h6 className="text-[11px] font-black text-blue-600 mb-10 uppercase tracking-[0.3em] flex items-center gap-3">
                                             <span className="w-12 h-px bg-blue-100" />
                                             Logistics Day {dayNum}
                                          </h6>
                                          
                                          <div className="space-y-10">
                                             <div className="flex gap-8 group">
                                                <span className="text-[9px] font-black text-gray-300 w-16 pt-1 transition-colors group-hover:text-blue-600 uppercase tracking-widest">08:00 AM</span>
                                                <div className="flex-1 bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm group-hover:shadow-md transition-all">
                                                   <p className="font-black text-gray-900 uppercase text-[10px] tracking-tight">{dayNum === 1 ? 'Route: Hub Transition & Check-in' : 'Dining: Indigenous Breakfast'}</p>
                                                </div>
                                             </div>

                                             {(dest.attractions || []).slice((dayNum-1)*2, dayNum*2).map((att, aIdx) => (
                                               <motion.div key={att.id} whileHover={{ x: 5 }} className="flex gap-8 group">
                                                  <span className="text-[9px] font-black text-gray-300 w-16 pt-1 transition-colors group-hover:text-blue-600 uppercase tracking-widest">{aIdx === 0 ? '10:30 AM' : '03:00 PM'}</span>
                                                  <div className="flex-1 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:border-blue-200 transition-all relative overflow-hidden group/item">
                                                     <div className="absolute top-0 right-0 p-2 opacity-5 group-hover/item:opacity-10 transition-opacity"><Landmark size={60} /></div>
                                                     <div className="flex justify-between items-start mb-3">
                                                        <h6 className="font-black text-gray-900 uppercase text-xs tracking-tight">{att.name}</h6>
                                                        <span className="bg-blue-50 text-[8px] font-black px-2 py-0.5 rounded text-blue-400 uppercase tracking-widest border border-blue-100">Verified</span>
                                                     </div>
                                                     <p className="text-gray-400 text-xs font-medium leading-relaxed">{att.description}</p>
                                                  </div>
                                               </motion.div>
                                             ))}

                                             <div className="flex gap-8 group">
                                                <span className="text-[9px] font-black text-gray-300 w-16 pt-1 transition-colors group-hover:text-blue-600 uppercase tracking-widest">07:30 PM</span>
                                                <div className="flex-1 bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm group-hover:shadow-md transition-all">
                                                   <p className="font-black text-gray-900 uppercase text-[10px] tracking-tight">Leisure: Local Immersion & Gastronomy</p>
                                                </div>
                                             </div>
                                          </div>
                                        </div>
                                      ))}
                                   </div>
                                </div>

                                {/* sidebar: Stays & Food */}
                                <div className="space-y-16">
                                   <div>
                                      <h5 className="text-sm font-black text-gray-900 mb-10 flex items-center gap-3 uppercase tracking-[0.2em]"><HotelIcon className="text-blue-600" size={18} /> Accomodation</h5>
                                      <div className="space-y-4">
                                         {filterHotels(dest.hotels).map(hotel => (
                                            <motion.div key={hotel.id} whileHover={{ y: -3 }} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all relative overflow-hidden group/hotel">
                                               <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover/hotel:opacity-100 transition-opacity" />
                                               <div className="flex justify-between items-start mb-3">
                                                  <h6 className="font-black text-gray-900 text-[11px] uppercase tracking-tight">{hotel.name}</h6>
                                                  <div className="flex items-center gap-1 text-yellow-500 font-black text-[9px]"><Star size={10} fill="currentColor" /> {hotel.rating}</div>
                                               </div>
                                               <p className="text-blue-600 font-black text-xl mb-6">₹{hotel.pricePerNight.toLocaleString()}</p>
                                               <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full py-3 bg-gray-900 text-white text-[9px] font-black rounded-xl uppercase tracking-[0.3em] hover:bg-blue-600 transition-colors shadow-lg">Reserve Stay</motion.button>
                                            </motion.div>
                                         ))}
                                         {filterHotels(dest.hotels).length === 0 && (
                                            <div className="p-10 border-2 border-dashed border-gray-200 rounded-[2.5rem] text-center bg-gray-50/50">
                                               <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Adjust budget constraints</p>
                                            </div>
                                         )}
                                      </div>
                                   </div>

                                   <div>
                                      <h5 className="text-sm font-black text-gray-900 mb-10 flex items-center gap-3 uppercase tracking-[0.2em]"><RestaurantIcon className="text-blue-600" size={18} /> Gastronomy</h5>
                                      <div className="space-y-4">
                                         {(dest.restaurants || []).map(res => (
                                            <motion.div key={res.id} whileHover={{ y: -3 }} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all group/res relative overflow-hidden">
                                               <div className="flex justify-between items-start mb-4">
                                                  <h6 className="font-black text-gray-900 text-[11px] uppercase tracking-tight group-hover/res:text-blue-600 transition-colors">{res.name}</h6>
                                                  <div className="flex items-center gap-1 text-yellow-500 font-black text-[9px]"><Star size={10} fill="currentColor" /> {res.rating}</div>
                                               </div>
                                               <div className="flex justify-between items-center">
                                                  <span className="text-gray-400 text-[9px] font-black uppercase tracking-widest">{res.cuisine}</span>
                                                  <span className="text-blue-600 font-black text-[10px] tracking-tighter">{res.priceRange}</span>
                                               </div>
                                            </motion.div>
                                         ))}
                                      </div>
                                   </div>
                                </div>
                             </div>
                             
                             <div className="pt-12 border-t border-gray-200 text-center">
                                <motion.p whileHover={{ scale: 1.05 }} className="text-gray-400 text-[9px] font-black uppercase tracking-[0.5em] cursor-default flex items-center justify-center gap-4">
                                   <div className="w-12 h-px bg-gray-100" />
                                   Verified Elite Planning • God's Own Guide 2024
                                   <div className="w-12 h-px bg-gray-100" />
                                </motion.p>
                             </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              <div className="mt-24 text-center flex flex-col items-center">
                 <motion.button 
                   whileHover={{ scale: 1.05, y: -5 }} 
                   whileTap={{ scale: 0.95 }}
                   onClick={() => setStep(1)} 
                   className="bg-gray-900 text-white px-14 py-6 rounded-[2.5rem] font-black uppercase tracking-[0.3em] mb-8 shadow-2xl hover:bg-blue-600 transition-all text-sm"
                 >
                   Initiate New Planning Session
                 </motion.button>
                 <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.4em] flex items-center gap-3">
                    Premium Digital Concierge <CheckCircle size={14} className="text-blue-600" />
                 </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RecommendationPage;
