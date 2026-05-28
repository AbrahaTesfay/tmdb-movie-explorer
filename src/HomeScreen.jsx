import React, { useState, useEffect } from 'react';
import MovieGallery from './MovieGallery.jsx';

const fallbackTabsData = {
  popular: [
    { id: 101, title: "Spider-Man: Cosmic Return", vote_average: 8.5, overview: "Peter Parker travels deep into the multiverse to fix a fracture in time.", poster_path: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500", runtime: 148, budget: 200000000, revenue: 890000000, tagline: "The multiverse awaits." },
    { id: 102, title: "Interstellar Horizon", vote_average: 8.8, overview: "A team of explorers travel beyond this galaxy to discover if mankind has a future among the stars.", poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500", runtime: 169, budget: 165000000, revenue: 731000000, tagline: "Mankind was born on Earth. It was never meant to die here." },
    { id: 103, title: "Cyber City 2026", vote_average: 7.9, overview: "In a neon-drenched metropolis, a data engineer discovers a security breach that changes reality.", poster_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500", runtime: 132, budget: 90000000, revenue: 210000000, tagline: "Trust the network. Fear the truth." }
  ],
  top_rated: [
    { id: 201, title: "The Dark Knight Matrix", vote_average: 9.1, overview: "When the menace known as the Joker wreaks havoc, Batman must accept one of the greatest psychological tests.", poster_path: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500", runtime: 152, budget: 185000000, revenue: 1006000000, tagline: "Why so serious?" },
    { id: 202, title: "Inception Chronicles", vote_average: 8.9, overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task.", poster_path: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500", runtime: 148, budget: 160000000, revenue: 839000000, tagline: "Your mind is the scene of the crime." }
  ],
  upcoming: [
    { id: 301, title: "Avatar: The Deep Core", vote_average: 8.3, overview: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.", poster_path: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=500", runtime: 192, budget: 350000000, revenue: 2320000000, tagline: "Return to Pandora." },
    { id: 302, title: "Dune: Spice War Chronicles", vote_average: 8.7, overview: "A mythic and emotionally charged hero's journey, Dune tells the story of Paul Atreides.", poster_path: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=500", runtime: 155, budget: 165000000, revenue: 407000000, tagline: "Beyond fear, destiny awaits." }
  ]
};

function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiStatusNotice, setApiStatusNotice] = useState(null);
  const [activeTab, setActiveTab] = useState('popular'); 

  const API_KEY = import.meta.env.VITE_MOVIE_API_KEY;

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setApiStatusNotice(null);
      
      // If key is undefined, missing, or a placeholder string, jump straight to fallback smoothly
      if (!API_KEY || API_KEY.includes('undefined') || API_KEY.includes('your_actual')) {
        setApiStatusNotice("⚠️ Running Sandbox Mode: Live TMDB link is disconnected, displaying structural mockup data matrices.");
        loadFallbackData();
        setLoading(false);
        return;
      }

      try {
        let url = searchQuery 
          ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}`
          : `https://api.themoviedb.org/3/movie/${activeTab}?api_key=${API_KEY}`;
          
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setApiStatusNotice("⚠️ Running Sandbox Mode: Live TMDB link is disconnected, displaying structural mockup data matrices.");
        loadFallbackData();
      } finally {
        setLoading(false);
      }
    };

    const loadFallbackData = () => {
      if (searchQuery) {
        const filtered = [...fallbackTabsData.popular, ...fallbackTabsData.top_rated, ...fallbackTabsData.upcoming]
          .filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));
        setMovies(filtered);
      } else {
        setMovies(fallbackTabsData[activeTab]);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchMovies();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, activeTab, API_KEY]);

  return (
    <div className="home-screen" style={{ padding: '40px 20px', textAlign: 'center' }}>
      <header>
        <h1 className="neon-title">TMDB Movie Explorer</h1>
        <div style={{ margin: '20px 0' }}>
          <div className="search-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="tab-container">
          <button className={`tab-button ${activeTab === 'popular' ? 'active' : ''}`} onClick={() => { setSearchQuery(''); setActiveTab('popular'); }}>🔥 Popular</button>
          <button className={`tab-button ${activeTab === 'top_rated' ? 'active' : ''}`} onClick={() => { setSearchQuery(''); setActiveTab('top_rated'); }}>🏆 Top Rated</button>
          <button className={`tab-button ${activeTab === 'upcoming' ? 'active' : ''}`} onClick={() => { setSearchQuery(''); setActiveTab('upcoming'); }}>⏰ Upcoming</button>
        </div>
      </header>

      {apiStatusNotice && <div className="neon-error-card">{apiStatusNotice}</div>}
      {loading && <p style={{ color: '#00ffff' }}>Syncing data matrices...</p>}

      {!loading && <MovieGallery movies={movies} />}
    </div>
  );
}

export default HomeScreen;