import type { Movie } from "../types/Movie";

interface Props {
  movie: Movie;
  onDelete: (id: number) => void;
  onToggleWatched: (id: number) => void;
}

export function MovieCard({ movie, onDelete, onToggleWatched }: Props) {
  return (
    <div className="movie-card">
      <div className="movie-header">
        <h3 className="movie-title">{movie.title}</h3>
        <span className="movie-year">{movie.year}</span>
      </div>
      
      <p className="movie-description">{movie.description}</p>
      
      <div className="movie-footer">
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={movie.watched} 
            onChange={() => onToggleWatched(movie.id)}
          />
          <span>Просмотрено</span>
        </label>
        
        <button 
          className="delete-btn"
          onClick={() => { 
            if (window.confirm(`Удалить фильм "${movie.title}"?`)) {
              onDelete(movie.id);
            }
          }}
        >
          Удалить
        </button>
      </div>
    </div>
  );
}

export default MovieCard;