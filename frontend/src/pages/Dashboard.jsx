import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, CreditCard, Clock, Star, Download } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        // In a real app, we'd have a separate endpoint for trips. 
        // For this prototype, we'll fetch them from the user profile if they were nested, 
        // or just show a welcome message.
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    if (user) {
      fetchTrips();
    }
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-2xl shadow-md border mb-8">
        <div className="flex items-center gap-6">
          <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center text-primary text-3xl font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
            <p className="text-gray-500">Manage your trips and personalized travel recommendations.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Your Itineraries</h2>
          {loading ? (
            <p>Loading your trips...</p>
          ) : (
            <div className="bg-white rounded-2xl border p-8 text-center">
              <Clock className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500 mb-6">You haven't generated any itineraries yet.</p>
              <Link to="/explore" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold">
                Start Exploring
              </Link>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="space-y-4">
            <Link to="/recommendations" className="block bg-blue-50 p-4 rounded-xl border border-blue-100 hover:bg-blue-100 transition">
              <h3 className="font-bold text-blue-800">Get AI Recommendations</h3>
              <p className="text-sm text-blue-600">Find new places based on your style.</p>
            </Link>
            <Link to="/explore" className="block bg-green-50 p-4 rounded-xl border border-green-100 hover:bg-green-100 transition">
              <h3 className="font-bold text-green-800">Browse All Destinations</h3>
              <p className="text-sm text-green-600">Explore the beauty of Kerala.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
