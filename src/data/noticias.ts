export interface Noticia {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  date: string;
  image: string | null;
  author: string;
  readTime: number;
  featured?: boolean;
  sourceUrl?: string;
  scraped?: boolean;
  scrapedAt?: string;
}

export const categorias = [
  "Todas",
  "Actualidad",
  "Partido",
  "Análisis",
  "Opinión",
  "Historia",
  "Cantera",
];

import scrapedData from './scraped.json';

const staticNoticias: Noticia[] = [
  {
    id: 1,
    title: "El Castellón afronta la segunda vuelta con renovada energía",
    slug: "castellon-segunda-vuelta-energia",
    excerpt:
      "Tras un inicio de temporada irregular, el conjunto albinegro llega a la segunda mitad de la competición con la plantilla al completo y objetivos claros en el horizonte.",
    category: "Actualidad",
    date: "2026-04-20",
    image: "/images/noticia-1.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 4,
    featured: true,
  },
  {
    id: 2,
    title: "Castalia, el estadio que nunca se calla",
    slug: "castalia-estadio-que-nunca-se-calla",
    excerpt:
      "Un recorrido por los momentos más emotivos vividos en el feudo albinegro, donde la afición ha sido siempre el duodécimo jugador del equipo.",
    category: "Historia",
    date: "2026-04-17",
    image: "/images/noticia-2.jpg",
    author: "Jordan Garcia Rey",
    readTime: 7,
    featured: true,
  },
  {
    id: 3,
    title: "Análisis táctico: las claves del sistema de juego albinegro",
    slug: "analisis-tactico-sistema-juego",
    excerpt:
      "Desglosamos la propuesta táctica del equipo, sus fortalezas defensivas y los espacios que busca explotar en ataque durante esta temporada.",
    category: "Análisis",
    date: "2026-04-14",
    image: "/images/noticia-3.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 6,
    featured: false,
  },
  {
    id: 4,
    title: "La cantera albinegra, semillero de talento local",
    slug: "cantera-albinegra-semillero-talento",
    excerpt:
      "El CD Castellón continúa apostando por el desarrollo de jóvenes jugadores de la provincia, con varios futbolistas destacando en las categorías inferiores.",
    category: "Cantera",
    date: "2026-04-11",
    image: "/images/noticia-4.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 5,
    featured: false,
  },
  {
    id: 5,
    title: "Opinión: el Castellón necesita estabilidad para crecer",
    slug: "opinion-castellon-necesita-estabilidad",
    excerpt:
      "La continuidad en el proyecto deportivo es fundamental para consolidar al equipo. Un análisis sobre los factores que pueden marcar el camino hacia arriba.",
    category: "Opinión",
    date: "2026-04-08",
    image: "/images/noticia-5.jpg",
    author: "Jordan Garcia Rey",
    readTime: 5,
    featured: false,
  },
  {
    id: 6,
    title: "Crónica: victoria de carácter ante un rival directo",
    slug: "cronica-victoria-caracter-rival-directo",
    excerpt:
      "El equipo albinegro demostró mentalidad y solidez defensiva para llevarse los tres puntos en un encuentro clave para la clasificación.",
    category: "Partido",
    date: "2026-04-05",
    image: "/images/noticia-6.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 4,
    featured: false,
  },
  {
    id: 7,
    title: "Los años dorados del Castellón en Primera División",
    slug: "anos-dorados-castellon-primera-division",
    excerpt:
      "Una mirada a las temporadas en las que el Club Deportivo Castellón brilló en la élite del fútbol español, dejando momentos para el recuerdo.",
    category: "Historia",
    date: "2026-04-02",
    image: "/images/noticia-7.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 8,
    featured: false,
  },
  {
    id: 8,
    title: "El proyecto deportivo de cara al mercado de fichajes",
    slug: "proyecto-deportivo-mercado-fichajes",
    excerpt:
      "Con el mercado de invierno en el horizonte, analizamos las posibles incorporaciones y bajas que podrían moldear el segundo tramo de la temporada.",
    category: "Actualidad",
    date: "2026-03-30",
    image: "/images/noticia-8.jpg",
    author: "Redacción De Sevilla a Castellón",
    readTime: 4,
    featured: false,
  },
  {
    id: 9,
    title: "La afición albinegra, siempre presente dentro y fuera de casa",
    slug: "aficion-albinegra-siempre-presente",
    excerpt:
      "Cientos de seguidores del Castellón siguen al equipo por toda España, demostrando que la identidad albinegra supera fronteras y distancias.",
    category: "Actualidad",
    date: "2026-03-27",
    image: "/images/noticia-9.jpg",
    author: "Jordan Garcia Rey",
    readTime: 3,
    featured: false,
  },
];

const allNoticias: Noticia[] = [
  ...(scrapedData as Noticia[]),
  ...staticNoticias,
];

export const noticias = allNoticias;

export function getNoticiasByCategory(category: string): Noticia[] {
  if (category === "Todas") return allNoticias;
  return allNoticias.filter((n) => n.category === category);
}

export function getNoticiaBySlug(slug: string): Noticia | undefined {
  return allNoticias.find((n) => n.slug === slug);
}

export function getFeaturedNoticias(): Noticia[] {
  return allNoticias.filter((n) => n.featured);
}

export function getLatestNoticias(limit = 6): Noticia[] {
  return [...allNoticias].slice(0, limit);
}
