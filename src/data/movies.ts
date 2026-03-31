import type { Movie } from "../types/Movie";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Побег из Шоушенка",
    year: 1994,
    description: "Два заключённых находят дружбу и искупление на протяжении долгих лет.",
    watched: false,
  },
  {
    id: 2,
    title: "Крёстный отец",
    year: 1972,
    description: "Стареющий патриарх мафиозной династии передаёт контроль над своей тайной империей своему неохотному сыну.",
    watched: true,
  },
  {
    id: 3,
    title: "Тёмный рыцарь",
    year: 2008,
    description: "Бэтмен вступает в противостояние с Джокером, который хочет погрузить Готэм в хаос.",
    watched: false,
  },
];