export interface HistoriaChapter {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  image: string;
  content: string[];
  quote: string;
}

export const chapters: HistoriaChapter[] = [
  {
    id: "1",
    slug: "fundacion-1922",
    title: "1922: El nacimiento de una pasión",
    subtitle: "La fundación del Club Deportivo Castellón y los primeros años de historia albinegra.",
    date: "20 de julio de 1922",
    image: "/images/historia_fundacion_1777250510782.png",
    content: [
      "El Club Deportivo Castellón nació oficialmente el 20 de julio de 1922, fruto de la ilusión de un grupo de aficionados locales y la fusión de varios equipos de la ciudad que querían llevar el nombre de Castellón a lo más alto del fútbol nacional.",
      "Desde sus inicios, el equipo adoptó los colores albinegros, una combinación que pronto se convertiría en un símbolo de orgullo y resistencia para toda una provincia. Los primeros encuentros se disputaron en campos de tierra, con equipaciones humildes pero con un espíritu competitivo indomable.",
      "Aquellos primeros jugadores forjaron la identidad del club: garra, entrega y un vínculo irrompible con la grada. El nacimiento del CD Castellón no fue solo la creación de un equipo deportivo, sino el despertar de un sentimiento que, más de un siglo después, sigue latiendo con fuerza."
    ],
    quote: "No éramos solo once jugadores, éramos el reflejo de toda una ciudad que empezaba a soñar en blanco y negro."
  },
  {
    id: "2",
    slug: "noches-magicas-ascensos",
    title: "Noches mágicas y ascensos heroicos",
    subtitle: "Los momentos que definieron la gloria y el carácter del equipo.",
    date: "Años 80 y 90",
    image: "/images/historia_ascenso_1777250521666.png",
    content: [
      "La historia del CD Castellón no se entiende sin sus épicos ascensos y las noches mágicas que han quedado grabadas en la memoria colectiva de los aficionados. Las décadas de los 80 y 90 fueron testigos de algunos de los momentos más vibrantes del club.",
      "Con estadios a rebosar y un ambiente inigualable, el equipo protagonizó remontadas imposibles y victorias agónicas que certificaron su regreso a las categorías más altas del fútbol español. Cada ascenso se celebró como un triunfo de toda la ciudad.",
      "Estas gestas forjaron el 'ADN albinegro', demostrando que el Castellón es un club que nunca se rinde, capaz de resurgir de sus cenizas y luchar contra gigantes. Los héroes de aquellos ascensos siguen siendo recordados hoy como leyendas inmortales de la institución."
    ],
    quote: "La grada no animaba, la grada empujaba el balón hacia la red. En esas noches, Castalia era invencible."
  },
  {
    id: "3",
    slug: "origen-castalia",
    title: "El viejo templo de Castalia",
    subtitle: "De los primeros campos a la consolidación de nuestra fortaleza.",
    date: "1940 - Actualidad",
    image: "/images/historia_estadio_1777250535054.png",
    content: [
      "El Nuevo Estadio Castalia es mucho más que un campo de fútbol; es el hogar espiritual de miles de albinegros. Su historia está ligada indisolublemente a la evolución del propio club, pasando de los primeros recintos humildes a la estructura imponente que conocemos hoy.",
      "A lo largo de los años, Castalia ha sido testigo de lágrimas de alegría y de tristeza, de tardes de gloria y de noches oscuras. Sus gradas han visto pasar a generaciones enteras de familias que han transmitido el amor por el Castellón de padres a hijos.",
      "La arquitectura del estadio, con su inconfundible aroma a fútbol clásico, mantiene viva la esencia de este deporte. Cada domingo de partido, Castalia recobra vida, convirtiéndose en una olla a presión que intimida a los rivales y arropa a los suyos."
    ],
    quote: "Castalia no es de cemento y césped; está construido con los recuerdos y los gritos de miles de corazones albinegros."
  }
];

export function getChapterBySlug(slug: string): HistoriaChapter | undefined {
  return chapters.find(c => c.slug === slug);
}
