import React, { useState } from 'react';
import MovieDetailModal from './MovieDetailModal.jsx';

function MovieGallery({ movies }) {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div style={{ width: '100%' }}>
      <div className="movie-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '30px',
        padding: '20px 40px'
      }}>
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="movie-card" 
            onClick={() => setSelectedMovie(movie)}
            style={{
              backgroundColor: '#0c0824',
              border: '1px solid #1a134d',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
              transition: 'transform 0.2s, border-color 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.04)';
              e.currentTarget.style.borderColor = '#bc2eff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = '#1a134d';
            }}
          >
            <img
              src={movie.poster_path.startsWith('http') ? movie.poster_path : `https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '15px', textAlign: 'left' }}>
              <h3 style={{ fontSize: '15px', margin: '0 0 6px 0', color: '#fff', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                {movie.title}
              </h3>
              <p style={{ color: '#ffb400', fontSize: '14px', margin: '0' }}>⭐ {movie.vote_average.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieDetailModal 
          movieId={selectedMovie.id} 
          fallbackMovie={selectedMovie}
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
}

export default MovieGallery;