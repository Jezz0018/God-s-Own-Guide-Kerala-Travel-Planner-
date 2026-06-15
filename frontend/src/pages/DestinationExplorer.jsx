import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, SlidersHorizontal, Map as MapIcon, ChevronRight } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const DestinationExplorer = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchDestinations();
  }, [category]);

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/destinations?_t=${new Date().getTime()}`);
      const items = data.value || data;
      setDestinations(items);
    } catch (error) {
      console.error("Error fetching destinations:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDestinations = (destinations || []).filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-4 uppercase">Explore Destinations</h1>
              <p className="text-lg text-gray-500 max-w-xl font-medium">Discover breathtaking spots in Kerala, from mist-covered mountains to serene backwaters.</p>
            </div>
            <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-black flex items-center gap-2 border border-blue-100 shadow-sm">
               <MapIcon size={18} />
               <span>{filteredDestinations.length} Destinations</span>
            </div>
          </div>

          <div className="mt-10 flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={22} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all text-lg font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select 
              className="pl-6 pr-10 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 font-black text-gray-700 cursor-pointer shadow-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Hill Station">Hill Stations</option>
              <option value="Beach">Beaches</option>
              <option value="Backwaters">Backwaters</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Pilgrimage">Pilgrimage</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="bg-white rounded-[2rem] h-96 animate-pulse border border-gray-100" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredDestinations.map(dest => (
              <Link key={dest.id} to={`/destination/${dest.id}`} className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback src={dest.imageUrl} alt={dest.name} className="w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-lg">
                    {dest.category}
                  </div>
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-sm font-black flex items-center gap-1.5 shadow-lg text-yellow-600">
                    <Star size={16} fill="currentColor" /> {dest.rating}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h2 className="text-2xl font-black text-gray-900 mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{dest.name}</h2>
                  <p className="text-gray-500 font-bold flex items-center gap-1 text-sm mb-6">{dest.state}, India</p>
                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                     <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{dest.bestSeason}</span>
                     <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:translate-x-2 transition-transform"><ChevronRight size={18} /></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationExplorer;
