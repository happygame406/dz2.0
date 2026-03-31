import { useState } from "react";
import type { Movie } from "../types/Movie";

interface MovieFormProps {
  onAdd: (movie: Movie) => void;
}

export function MovieForm({ onAdd }: MovieFormProps) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert("Введите название фильма");
      return;
    }

    const yearNum = parseInt(year);
    if (isNaN(yearNum) || yearNum < 1888 || yearNum > new Date().getFullYear()) {
      alert("Введите корректный год (1888-2026)");
      return;
    }

    const newMovie: Movie = {
      id: Date.now(),
      title: title.trim(),
      year: yearNum,
      description: description.trim() || "Нет описания",
      watched: false,
    };

    onAdd(newMovie);
    
    setTitle("");
    setYear("");
    setDescription("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Добавить фильм</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Название фильма"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Год выпуска"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </div>
      <textarea
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />
      <button type="submit">Добавить фильм</button>
    </form>
  );
}