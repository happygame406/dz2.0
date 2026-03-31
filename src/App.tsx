import { useState } from 'react';
import "./App.css";
import { movies as initialMovies } from "./data/movies";
import type { Movie } from "./types/Movie";
import MovieList from "./components/MovieList";
import { MovieForm } from "./components/MovieForm";

function App() {
  const [movieList, setMovieList] = useState<Movie[]>(initialMovies);
  
  function deleteMovie(id: number) {
    setMovieList(movieList.filter(movie => movie.id !== id));
  }

  function addMovie(movie: Movie) {
    setMovieList([...movieList, movie]);
  }

  function handleToggleWatched(id: number) {
    setMovieList(movieList.map(movie =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    ));
  }

  function clearAllMovies() {
    if (window.confirm("Вы уверены, что хотите удалить все фильмы?")) {
      setMovieList([]);
    }
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>🎬 Моя коллекция фильмов</h1>
        <button className="clear-btn" onClick={clearAllMovies}>
          Очистить список
        </button>
      </div>
      
      <div className="stats">
        📊 Всего фильмов: <strong>{movieList.length}</strong>
        {movieList.length > 0 && (
          <span style={{ marginLeft: '12px' }}>
            | ✅ Просмотрено: <strong>{movieList.filter(m => m.watched).length}</strong>
          </span>
        )}
      </div>
      
      <MovieForm onAdd={addMovie} />
      
      <MovieList 
        movies={movieList} 
        onDelete={deleteMovie} 
        onToggleWatched={handleToggleWatched}
      />
      
      {movieList.length === 0 && <p className="empty-list">✨ Список пуст! Добавьте первый фильм ✨</p>}
    </div>
  );
}

export default App;