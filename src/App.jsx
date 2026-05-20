import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthView from './pages/AuthView';
import DashboardView from './pages/DashboardView';
import EventRegistrationView from './pages/EventRegistrationView';
import FestDetailsView from './pages/FestDetailsView';
import HomeView from './pages/HomeView';
import { featuredFests, trendingFests, filterCategories } from './data/fests.jsx';

function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [selectedFest, setSelectedFest] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [dbFests, setDbFests] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const fetchFests = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/fests');
        if (res.ok) {
          const data = await res.json();
          setDbFests(data);
        }
      } catch (err) {
        console.error("Failed to fetch DB fests:", err);
      }
    };
    fetchFests();
  }, []);

  const allTrendingFests = [...dbFests, ...trendingFests];

  const filteredByCategory = activeFilter === 'All'
    ? allTrendingFests
    : allTrendingFests.filter(fest => fest.category === activeFilter);

  const filteredTrendingFests = filteredByCategory.filter((fest) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    const searchText = [
      fest.title,
      fest.institution,
      fest.category,
      fest.date,
      fest.location,
      fest.about,
      ...(fest.events || []).map((event) => `${event.name} ${event.description}`)
    ].join(' ').toLowerCase();

    return searchText.includes(query);
  });

  const searchResults = searchQuery.trim().length > 0 ? filteredTrendingFests : [];

  useEffect(() => {
    if (selectedEvent || selectedFest || showAuth) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedEvent, selectedFest, showAuth]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredFests.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredFests.length]);

  const handlePrev = () => setCurrentSlide((prev) => (prev === 0 ? featuredFests.length - 1 : prev - 1));
  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % featuredFests.length);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    setUser(null);
    setShowDashboard(false);
    setShowAuth(false);
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/auth/delete', {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          alert("Account deleted successfully.");
          handleLogout();
        } else {
          const data = await response.json();
          alert(data.message || "Failed to delete account.");
        }
      } catch (err) {
        console.error("Error deleting account:", err);
        alert("An error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-[#00e5ff]/30 flex flex-col">
      <Navbar
        showAuth={showAuth}
        showDashboard={showDashboard}
        user={user}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onResultSelect={(fest) => { setSelectedFest(fest); setSearchQuery(''); }}
        onHome={() => { setShowAuth(false); setShowDashboard(false); setSelectedFest(null); setSelectedEvent(null); setSearchQuery(''); }}
        onDashboard={() => { setShowDashboard(true); setShowAuth(false); }}
        onAuth={() => setShowAuth(true)}
        onLogout={handleLogout}
        onDeleteAccount={handleDeleteAccount}
      />

      {showAuth ? (
        <AuthView
          onClose={() => setShowAuth(false)}
          onLoginSuccess={(userData) => {
            setUser(userData);
            setShowAuth(false);
            setShowDashboard(true);
          }}
        />
      ) : showDashboard ? (
        <DashboardView onNavigateHome={() => setShowDashboard(false)} />
      ) : selectedEvent && selectedFest ? (
        <EventRegistrationView
          fest={selectedFest}
          event={selectedEvent}
          onBack={() => setSelectedEvent(null)}
        />
      ) : selectedFest ? (
        <FestDetailsView
          fest={selectedFest}
          onBack={() => { setSelectedFest(null); setSelectedEvent(null); }}
          onRegisterEvent={(event) => setSelectedEvent(event)}
        />
      ) : (
        <HomeView
          featuredFests={featuredFests}
          currentSlide={currentSlide}
          handlePrev={handlePrev}
          handleNext={handleNext}
          setCurrentSlide={setCurrentSlide}
          setSelectedFest={setSelectedFest}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          filterCategories={filterCategories}
          filteredTrendingFests={filteredTrendingFests}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
