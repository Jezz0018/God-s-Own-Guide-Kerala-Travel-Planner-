import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Plane, Calendar, Sparkles, ArrowRight, ShieldCheck, Globe, Star, ChevronRight } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const LandingPage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/destinations?_t=${new Date().getTime()}`);
        const items = Array.isArray(data) ? data : (data.value || []);
        const targets = ['Kochi', 'Munnar', 'Guruvayur'];
        const selected = items.filter(d => targets.includes(d.name));
        setFeatured(selected.length > 0 ? selected : items.slice(0, 3));
      } catch (error) {
        console.error("Error fetching featured destinations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* NEW TOP BRANDING */}
            <div className="mb-12">
               <span className="text-blue-600 font-black tracking-[0.3em] text-sm uppercase mb-2 block">Premium Companion</span>
               <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">God's Own <span className="text-blue-600 italic">Guide.</span></h2>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6 border border-blue-100">
              <Sparkles size={16} />
              <span>Next Generation Travel Planning</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
              Explore Kerala <br />
              <span className="text-blue-600 italic">Like Never Before.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
              Experience the perfect blend of AI intelligence and local expertise. 
              Get personalized itineraries and seamless budget planning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-white">
              <Link to="/explore" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg">
                Plan Your Trip <ArrowRight />
              </Link>
              <Link to="/recommendations" className="bg-slate-900 hover:bg-black px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                Get AI Advice
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block h-[600px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80" 
              alt="Kerala"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Branding Section */}
      <section className="py-24 text-center border-y border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-blue-600 font-black tracking-widest text-xs uppercase mb-4 block">God's Own Guide</span>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 tracking-tighter">Essential Kerala.</h2>
          <p className="text-xl text-gray-500 font-medium leading-relaxed">
            Your personal companion to the heart of South India. 
            Curated experiences, verified stays, and smart routing.
          </p>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h3 className="text-4xl font-bold text-gray-900 tracking-tight">Featured <span className="text-blue-600">Gems</span></h3>
            <Link to="/explore" className="text-blue-600 font-bold hover:underline flex items-center gap-1">View All <ChevronRight size={20} /></Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[1,2,3].map(i => <div key={i} className="bg-white rounded-[2rem] h-80 animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featured.map(dest => (
                <Link key={dest.id} to={`/destination/${dest.id}`} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="h-64 relative">
                    <ImageWithFallback src={dest.imageUrl} alt={dest.name} className="w-full h-full" />
                    <div className="absolute top-6 left-6 bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{dest.category}</div>
                  </div>
                  <div className="p-8 text-center">
                    <h4 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">{dest.name}</h4>
                    <p className="text-gray-500 text-sm font-medium line-clamp-2">{dest.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="py-12 bg-white border-t border-gray-100 text-center">
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">
          God's Own Guide • 2024 Release v1.4
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
