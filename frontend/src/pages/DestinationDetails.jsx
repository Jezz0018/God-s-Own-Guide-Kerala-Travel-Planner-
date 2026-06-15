import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calendar, CreditCard, Cloud, Download, Map as MapIcon, ArrowLeft } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const DestinationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dest, setDest] = useState(null);
  const [weather, setWeather] = useState(null);
  const [duration, setDuration] = useState(3);
  const [generating, setGenerating] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/destinations/${id}`);
      setDest(data);
      fetchWeather(data.latitude, data.longitude);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchWeather = async (lat, lon) => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/weather/${id}?lat=${lat}&lon=${lon}`);
      setWeather(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleGenerateItinerary = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setGenerating(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/itinerary/generate`,
        { destinationId: id, duration },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setItinerary(data);
    } catch (error) {
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  if (!dest) return <div className="text-center py-20">Loading details...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-bold mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Explore
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Images & Info */}
        <div className="lg:col-span-2">
          <ImageWithFallback src={dest.imageUrl} alt={dest.name} className="w-full h-[400px] rounded-2xl mb-8" />
          
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold">{dest.name}</h1>
            <div className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg font-bold">
              <span>{dest.rating}</span>
            </div>
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">{dest.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white p-4 rounded-xl border flex flex-col items-center">
              <MapPin className="text-primary mb-2" />
              <span className="text-xs text-gray-500 uppercase">Location</span>
              <span className="font-semibold">{dest.city}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border flex flex-col items-center">
              <Calendar className="text-primary mb-2" />
              <span className="text-xs text-gray-500 uppercase">Best Season</span>
              <span className="font-semibold">{dest.bestSeason}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border flex flex-col items-center">
              <Cloud className="text-primary mb-2" />
              <span className="text-xs text-gray-500 uppercase">Weather</span>
              <span className="font-semibold">{weather ? '25°C' : 'Loading...'}</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6">Attractions</h2>
          <div className="space-y-4 mb-12">
            {dest.attractions.map(att => (
              <div key={att.id} className="bg-white p-6 rounded-xl border flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold mb-1">{att.name}</h3>
                  <p className="text-gray-500 text-sm">{att.description}</p>
                </div>
                <div className="text-right">
                  <span className="block text-primary font-bold">₹{att.entryFee}</span>
                  <span className="text-xs text-gray-400">{att.openingTime} - {att.closingTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Planner & Booking */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-2xl shadow-lg border sticky top-24">
            <h3 className="text-2xl font-bold mb-6">Plan Your Trip</h3>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days)</label>
              <input 
                type="number" 
                min="1" 
                max="10" 
                className="w-full border rounded-lg px-4 py-2"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <button 
              onClick={handleGenerateItinerary}
              disabled={generating}
              className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition mb-4"
            >
              {generating ? 'Generating...' : 'Generate Itinerary'}
            </button>
            
            {itinerary && (
              <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-800 mb-2">Itinerary Ready!</h4>
                <p className="text-sm text-blue-600 mb-4">Your {duration}-day plan for {dest.name} is ready.</p>
                <a 
                  href={`${import.meta.env.VITE_API_URL}/api/itinerary/download/${itinerary.trip.id}`}
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg font-semibold"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
