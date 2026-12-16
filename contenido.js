// Todo el contenido de la página se edita en este archivo.
// Los campos vacíos ("") o las listas vacías ([]) ocultan su parte de la página.

const BANDA = {
  nombre: "Guí-Pia",
  frase: "Guitarra desde Santiago, piano desde Ciudad Juárez. Una banda que nació en Discord y sigue tocando ahí.",

  // Ilustración de la portada (la foto de perfil de Instagram). "credito" aparece debajo en letra chica.
  imagen: { src: "img/guipia.jpg", credito: "" },

  links: {
    spotify: "https://open.spotify.com/intl-es/artist/78mJnoQ4g6wkVDgawL4f88",
    youtube: "https://www.youtube.com/@Guipia",
    instagram: "https://www.instagram.com/guipia_",
    appleMusic: "https://music.apple.com/ar/artist/gu%C3%AD-pia/1693519631",
    amazonMusic: "",
    discord: "https://discord.gg/2AeqyFwfNK"
  },
  correo: "guipiacontacto@gmail.com",

  integrantes: [
    { nombre: "PaNcho", rol: "Guitarra, bajo y producción", ciudad: "Santiago, Chile", zonaHoraria: "America/Santiago", foto: "img/pancho.jpg" },
    { nombre: "Mr.Xjo", rol: "Voz, piano y producción MIDI", ciudad: "Ciudad Juárez, México", zonaHoraria: "America/Ciudad_Juarez", foto: "img/mr-xjo.jpg" }
  ],
  creditoFotos: "Ilustraciones de Jin, tomadas de la portada de Circo del Poeta.",

  historia: [
    { cuando: "", texto: "PaNcho organiza en Discord una banda online tributo a Queen." },
    { cuando: "", texto: "Llega Mr.Xjo y el proyecto se transforma en una banda de cuatro integrantes." },
    { cuando: "", texto: "Por diferencias dentro del grupo, PaNcho y Mr.Xjo deciden seguir por su cuenta." },
    { cuando: "2022", texto: "Nace Guí-Pia, una banda virtual entre Chile y México." },
    { cuando: "Hoy", texto: "Seguimos componiendo y grabando a distancia, y tocamos en vivo de servidor en servidor." }
  ],

  // Discos en el orden en que salieron. El último aparece destacado en "Lo nuevo".
  // "estreno" (AAAA-MM-DD): mientras la fecha no llegue, el disco aparece como "Sale el ...".
  // Si un disco no tiene link de Spotify, el botón lleva al perfil de la banda.
  discografia: [
    {
      titulo: "Guí-Pia, Vol. 1", tipo: "EP", portada: "img/portadas/vol-1.jpg", portadaPor: "Jin",
      links: { spotify: "https://open.spotify.com/intl-es/album/080OE0fPcHuG6vqZa2nkfh?si=cgQrhq5eQ8mWXlfLd3-2mQ", appleMusic: "https://music.apple.com/ar/album/gu%C3%AD-pia-ep/1869703626" }
    },
    {
      titulo: "Guí-Pia, Vol. 2", tipo: "Álbum", portada: "img/portadas/vol-2.jpg", portadaPor: "Jin",
      links: { spotify: "https://open.spotify.com/intl-es/album/3Zdlod0Qz3KXQj5iA0eIyC?si=d3jnY_dMThSlTW1FNYbs5g", appleMusic: "https://music.apple.com/ar/album/gu%C3%AD-pia-vol-2/6837323983", amazonMusic: "https://music.amazon.com/albums/B0HSCSHDP2" }
    },
    {
      titulo: "Abandono Universal", tipo: "EP", portada: "img/portadas/abandono-universal.jpg", portadaPor: "Jin",
      links: { spotify: "https://open.spotify.com/intl-es/album/2m2kRMYE4MP0VWoBF9F4ex?si=nNHIAtynQXOwsjiGH7umJw", appleMusic: "https://music.apple.com/ar/album/abandono-universal-ep/6828193305" }
    },
    {
      titulo: "Circo del Poeta", tipo: "EP", portada: "img/portadas/circo-del-poeta.jpg", portadaPor: "Jin",
      links: { spotify: "https://open.spotify.com/intl-es/album/0PkWHroGtXXV5LReNxNu8V?si=nlyu2WBFSK6F-nAL_6BkoQ", appleMusic: "https://music.apple.com/ar/album/circo-del-poeta-ep/6830903685" }
    },
    {
      titulo: "Atte. Guí-Pia", tipo: "EP", portada: "img/portadas/atte-gui-pia.jpg", portadaPor: "Jin",
      links: { spotify: "https://open.spotify.com/intl-es/album/3OyPzBjMHa99DlXVuyk1gp?si=B_bO_BJUTquLCY9Twml1bQ", appleMusic: "https://music.apple.com/ar/album/atte-gu%C3%AD-pia-ep/6841789757" }
    },
    {
      titulo: "Músicos Sin Pasado", tipo: "", estreno: "2026-12-25", portada: "img/portadas/musicos-sin-pasado.jpg", portadaPor: "Alex",
      links: { spotify: "", appleMusic: "" }
    }
  ],

  // Video que aparece en la sección Música
  video: "https://www.youtube.com/watch?v=HNth5he_1Ro",

  // Conciertos en Discord. La hora va tal como la anuncian, en la zona horaria indicada;
  // la página la muestra convertida a la hora de quien la visita.
  conciertos: [
    // { fecha: "2027-01-15", hora: "21:00", zonaHoraria: "America/Santiago", servidor: "Nombre del servidor", invitacion: "https://discord.gg/xxxx", nota: "" }
  ],

  // Fanarts: la imagen va en img/fanarts/; "link" es la red social del autor (Instagram, X, etc.)
  // y "descripcion" es lo que lee un lector de pantalla. El autor aparece también en Créditos.
  fanarts: [
    { imagen: "img/fanarts/bami-1.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "PaNcho con polerón rojo y un mini PaNcho en la mano" },
    { imagen: "img/fanarts/bami-2.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "Mr.Xjo señalando, con la frase «A través del sol verás que la vida puedes disfrutar»" },
    { imagen: "img/fanarts/bami-3.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "Mr.Xjo en el teclado y PaNcho en la guitarra" },
    { imagen: "img/fanarts/bami-4.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "Mr.Xjo vestido de payaso junto a una torta de cumpleaños" },
    { imagen: "img/fanarts/bami-5.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "Dibujo en papel de Mr.Xjo saludando" },
    { imagen: "img/fanarts/bami-6.jpg", autor: "Bami", link: "https://www.instagram.com/bamijoestar/", descripcion: "PaNcho vestido de payaso" },
    { imagen: "img/fanarts/pan-1.jpg", autor: "Pan", link: "https://x.com/Pan_SPR_", descripcion: "Boceto de Mr.Xjo con el texto «Joel fan!»" },
    { imagen: "img/fanarts/jin-1.jpg", autor: "Jin", link: "https://www.instagram.com/tzuv_art/", descripcion: "Boceto de Mr.Xjo en el teclado y PaNcho en la guitarra" },
    { imagen: "img/fanarts/frikositte-1.jpg", autor: "Frikositte", link: "https://www.instagram.com/frikositte/", descripcion: "Mr.Xjo tocando el piano con audífonos: «¡Viva el talento!»" },
    { imagen: "img/fanarts/frikositte-2.jpg", autor: "Frikositte", link: "https://www.instagram.com/frikositte/", descripcion: "PaNcho con una guitarra roja" },
    { imagen: "img/fanarts/naby-1.jpg", autor: "Naby", link: "https://www.instagram.com/naby_28/", descripcion: "PaNcho tocando guitarra, con un patito en la cabeza" }
  ],

  creditos: [
    { nombre: "Jin", link: "https://www.instagram.com/tzuv_art/", rol: "Portadas de Guí-Pia Vol. 1 y Vol. 2, Abandono Universal, Circo del Poeta y Atte. Guí-Pia, y un fanart" },
    { nombre: "Alex", link: "https://www.instagram.com/n.drw8415/", rol: "Portada de Músicos Sin Pasado" }
  ]
};
