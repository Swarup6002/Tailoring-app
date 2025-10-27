// src/components/tailor/TailorSearch.jsx
import React, { useState, useEffect } from 'react';
import { MapPin, Star, Clock } from 'lucide-react';
import './TailorSearch.css';

const TailorSearch = () => {
  const [tailors, setTailors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTailors();
    getUserLocation();
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const fetchTailors = async () => {
    // Mock data - replace with actual API call
    const mockTailors = [
      {
        id: 1,
        name: "Premium Tailors",
        rating: 4.8,
        reviews: 127,
        distance: 1.2,
        specialty: ["Suits", "Traditional"],
        priceRange: "$$$",
        image: "/api/placeholder/300/200",
        available: true
      },
      {
        id: 2,
        name: "Quick Stitch",
        rating: 4.5,
        reviews: 89,
        distance: 0.8,
        specialty: ["Casual", "Repairs"],
        priceRange: "$$",
        image: "/api/placeholder/300/200",
        available: true
      },
      {
        id: 3,
        name: "Bridal Couture",
        rating: 4.9,
        reviews: 203,
        distance: 2.1,
        specialty: ["Wedding", "Formal"],
        priceRange: "$$$$",
        image: "/api/placeholder/300/200",
        available: false
      }
    ];

    setTailors(mockTailors);
    setLoading(false);
  };

  const filteredTailors = tailors.filter(tailor =>
    tailor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tailor.specialty.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const calculateDistance = (tailorLat, tailorLng) => {
    if (!userLocation) return 'N/A';
    
    // Simplified distance calculation
    const R = 6371; // Earth's radius in km
    const dLat = (tailorLat - userLocation.lat) * Math.PI / 180;
    const dLng = (tailorLng - userLocation.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(userLocation.lat * Math.PI / 180) * 
      Math.cos(tailorLat * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    return distance.toFixed(1);
  };

  if (loading) {
    return <div className="loading">Loading tailors...</div>;
  }

  return (
    <div className="tailor-search">
      <div className="search-header">
        <h2>Find Nearby Tailors</h2>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tailors or specialties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="tailors-grid">
        {filteredTailors.map(tailor => (
          <div key={tailor.id} className="tailor-card">
            <div className="tailor-image">
              <img src={tailor.image} alt={tailor.name} />
              {!tailor.available && (
                <div className="unavailable-badge">Currently Unavailable</div>
              )}
            </div>
            
            <div className="tailor-info">
              <h3>{tailor.name}</h3>
              
              <div className="tailor-rating">
                <Star size={16} fill="currentColor" />
                <span>{tailor.rating}</span>
                <span>({tailor.reviews} reviews)</span>
              </div>
              
              <div className="tailor-distance">
                <MapPin size={16} />
                <span>{tailor.distance} km away</span>
              </div>
              
              <div className="tailor-specialty">
                {tailor.specialty.map((spec, index) => (
                  <span key={index} className="specialty-tag">{spec}</span>
                ))}
              </div>
              
              <div className="tailor-price">
                <span className="price-range">{tailor.priceRange}</span>
                <Clock size={16} />
                <span>2-3 days</span>
              </div>
              
              <button 
                className={`book-btn ${!tailor.available ? 'disabled' : ''}`}
                disabled={!tailor.available}
              >
                {tailor.available ? 'Book Appointment' : 'Unavailable'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TailorSearch;