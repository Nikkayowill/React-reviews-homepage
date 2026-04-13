import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';

function App() {
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        onLogoClick={() => { setSelectedMovieId(null); setSearch(''); }}
      />
      {selectedMovieId !== null ? (
        <MovieDetailPage
          movieId={selectedMovieId}
          onBack={() => setSelectedMovieId(null)}
        />
      ) : (
        <HomePage onSelectMovie={id => { setSelectedMovieId(id); setSearch(''); }} search={search} />
      )}
    </div>
  );
}

export default App;