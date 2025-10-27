// src/pages/Home.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Scissors, 
  MapPin, 
  Camera, 
  Calendar, 
  Star, 
  Users, 
  ArrowRight,
  Shield,
  Clock,
  Award
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: <Camera size={40} />,
      title: "AI Body Measurement",
      description: "Get precise body measurements using your phone's camera with our advanced AI technology.",
      color: "#007bff"
    },
    {
      icon: <MapPin size={40} />,
      title: "Find Local Tailors",
      description: "Discover and connect with professional tailors in your neighborhood.",
      color: "#28a745"
    },
    {
      icon: <Calendar size={40} />,
      title: "Easy Booking",
      description: "Book appointments with your preferred tailors in just a few clicks.",
      color: "#ff6b35"
    },
    {
      icon: <Star size={40} />,
      title: "Ratings & Reviews",
      description: "Choose from highly-rated tailors based on customer feedback and reviews.",
      color: "#ffc107"
    }
  ];

  const stats = [
    { number: "500+", label: "Professional Tailors" },
    { number: "10K+", label: "Happy Customers" },
    { number: "15K+", label: "Measurements Taken" },
    { number: "4.8", label: "Average Rating" }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Take Measurements",
      description: "Use your camera to get accurate body measurements instantly",
      icon: <Camera size={24} />
    },
    {
      step: "2",
      title: "Find Tailors",
      description: "Browse nearby tailors with ratings and specialties",
      icon: <MapPin size={24} />
    },
    {
      step: "3",
      title: "Book Appointment",
      description: "Schedule your fitting session with preferred tailor",
      icon: <Calendar size={24} />
    },
    {
      step: "4",
      title: "Perfect Fit",
      description: "Get your perfectly tailored clothing delivered",
      icon: <Award size={24} />
    }
  ];

  const handleFindTailors = () => {
    if (user) {
      navigate('/search');
    } else {
      navigate('/login');
    }
  };

  const handleGetMeasured = () => {
    if (user) {
      navigate('/measurement');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Perfect Fit, 
              <span className="highlight"> Made Simple</span>
            </h1>
            <p className="hero-description">
              Revolutionize your tailoring experience with AI-powered body measurements 
              and connect with the best local tailors. Get custom-fitted clothing 
              without the hassle of manual measurements.
            </p>
            <div className="hero-buttons">
              <button 
                onClick={handleFindTailors}
                className="btn btn-primary"
              >
                Find Tailors Near Me
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={handleGetMeasured}
                className="btn btn-secondary"
              >
                Get Measured
                <Camera size={20} />
              </button>
            </div>
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <Scissors size={120} className="hero-icon" />
              <div className="floating-card card-1">
                <MapPin size={20} />
                <span>Tailors Nearby</span>
              </div>
              <div className="floating-card card-2">
                <Camera size={20} />
                <span>AI Measurement</span>
              </div>
              <div className="floating-card card-3">
                <Star size={20} />
                <span>4.8 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose TailorPro?</h2>
            <p>Experience the future of custom tailoring with our innovative features</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div 
                  className="feature-icon"
                  style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get your perfect fit in just four simple steps</p>
          </div>
          <div className="steps-container">
            {howItWorks.map((step, index) => (
              <div key={index} className="step-item">
                <div className="step-number">{step.step}</div>
                <div className="step-icon">
                  {step.icon}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied customers who found their perfect fit with TailorPro</p>
            <div className="cta-buttons">
              {user ? (
                <>
                  <Link to="/search" className="btn btn-primary btn-large">
                    Find Tailors Now
                    <MapPin size={20} />
                  </Link>
                  <Link to="/measurement" className="btn btn-secondary btn-large">
                    Take Measurements
                    <Camera size={20} />
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/signup" className="btn btn-primary btn-large">
                    Get Started Free
                    <ArrowRight size={20} />
                  </Link>
                  <Link to="/login" className="btn btn-secondary btn-large">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-item">
              <Shield size={40} className="benefit-icon" />
              <h3>Secure & Private</h3>
              <p>Your measurements and data are encrypted and never shared without your consent</p>
            </div>
            <div className="benefit-item">
              <Clock size={40} className="benefit-icon" />
              <h3>Save Time</h3>
              <p>No more multiple visits to the tailor. Get measured once, get perfect fits always</p>
            </div>
            <div className="benefit-item">
              <Users size={40} className="benefit-icon" />
              <h3>Trusted Community</h3>
              <p>Join a community of professional tailors and satisfied customers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;