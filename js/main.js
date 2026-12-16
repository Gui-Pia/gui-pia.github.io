(() => {
  const B = BANDA;
  const $ = (id) => document.getElementById(id);
  const esUrl = (u) => /^https?:\/\//i.test(u || "");

  // Crea un elemento con atributos e hijos; los textos se insertan como texto, no como HTML
  function el(tag, attrs = {}, ...hijos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...hijos.flat().filter((h) => h != null && h !== false && h !== ""));
    return n;
  }

  const externo = (href, texto, clase) =>
    el("a", { href, class: clase, target: "_blank", rel: "noopener" }, texto);

  function ocultar(id) {
    $(id).hidden = true;
    const link = document.querySelector(`.cabecera a[href="#${id}"]`);
    if (link) link.hidden = true;
  }

  // "@usuario" a partir del link; si no es Instagram, se agrega el nombre de la red
  const arroba = (url) => {
    const m = (url || "").match(/(instagram|x|twitter|tiktok)\.com\/@?([\w.]+)/);
    if (!m) return "";
    const red = { x: " en X", twitter: " en X", tiktok: " en TikTok" }[m[1]] || "";
    return `@${m[2]}${red}`;
  };
  const redDe = (x) => x.link || x.instagram;

  const NOMBRES = {
    spotify: "Spotify", youtube: "YouTube", instagram: "Instagram",
    appleMusic: "Apple Music", amazonMusic: "Amazon Music", discord: "Discord"
  };

  /* Portada */
  $("frase").textContent = B.frase || "";
  if (B.imagen?.src) {
    $("imagen-banda").src = B.imagen.src;
    $("imagen-banda").onerror = () => {
      $("portada-imagen").remove();
      $("inicio").classList.add("sin-imagen");
    };
    if (B.imagen.credito) $("credito-imagen").textContent = `Ilustración: ${B.imagen.credito}`;
    else $("credito-imagen").remove();
  } else {
    $("portada-imagen").remove();
    $("inicio").classList.add("sin-imagen");
  }
  const L = B.links || {};
  [["spotify", "Escuchar en Spotify", "boton boton-claro"], ["youtube", "Ver en YouTube", "boton boton-borde-claro"], ["instagram", "Seguir en Instagram", "boton boton-borde-claro"]]
    .forEach(([k, texto, clase]) => esUrl(L[k]) && $("redes-portada").append(externo(L[k], texto, clase)));

  /* Música */
  const hoy = new Date();
  const fechaLocal = (s) => new Date(s + "T00:00:00");
  const porSalir = (d) => d.estreno && fechaLocal(d.estreno) > hoy;
  const spotifyDe = (d) => (esUrl(d.links?.spotify) ? d.links.spotify : L.spotify);
  const credito = (nombre) => (B.creditos || []).find((c) => c.nombre === nombre);

  function linksDisco(d) {
    const lista = el("div", { class: "links-disco" });
    if (!porSalir(d) && esUrl(spotifyDe(d))) lista.append(externo(spotifyDe(d), "Spotify"));
    for (const k of ["appleMusic", "youtube", "amazonMusic"]) {
      if (esUrl(d.links?.[k])) lista.append(externo(d.links[k], NOMBRES[k]));
    }
    return lista;
  }

  function lineaPortada(d) {
    if (!d.portadaPor) return null;
    const c = credito(d.portadaPor);
    return el("p", { class: "portada-por" }, "Portada: ",
      c && esUrl(redDe(c)) ? externo(redDe(c), d.portadaPor) : d.portadaPor);
  }

  const fechaEstreno = (d) =>
    fechaLocal(d.estreno).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" }).replace(",", "");

  const discos = B.discografia || [];
  discos.forEach((d) => {
    const destino = esUrl(d.links?.spotify) ? d.links.spotify : esUrl(d.links?.appleMusic) ? d.links.appleMusic : L.spotify;
    const portada = el("img", { src: d.portada, alt: `Portada de ${d.titulo}`, loading: "lazy", width: "900", height: "900" });
    $("discos").append(
      el("li", { class: "disco" },
        porSalir(d) ? el("div", { class: "marco" }, portada, el("span", { class: "sello" }, "Próximamente"))
          : el("a", { class: "marco", href: destino, target: "_blank", rel: "noopener", "aria-label": `Escuchar ${d.titulo}` }, portada),
        el("h4", {}, d.titulo),
        el("p", { class: "meta" }, porSalir(d) ? `Sale el ${fechaEstreno(d)}` : d.tipo),
        lineaPortada(d),
        linksDisco(d)
      )
    );
  });

  // El último disco de la lista va destacado
  const nuevo = discos[discos.length - 1];
  if (nuevo) {
    const saliendo = porSalir(nuevo);
    const spotifyArtista = (L.spotify || "").match(/artist\/(\w+)/);
    $("destacado").append(
      el("div", { class: "nuevo" },
        el("img", { src: nuevo.portada, alt: `Portada de ${nuevo.titulo}`, width: "900", height: "900" }),
        el("div", { class: "nuevo-texto" },
          el("p", { class: "etiqueta-nuevo" }, saliendo ? `Sale el ${fechaEstreno(nuevo)}` : "Lo nuevo"),
          el("h3", {}, nuevo.titulo),
          lineaPortada(nuevo),
          saliendo
            ? el("p", {}, "Síguenos en Spotify para escucharlo apenas salga.")
            : null,
          el("div", { class: "redes redes-izq" },
            esUrl(spotifyDe(nuevo)) && externo(spotifyDe(nuevo), saliendo ? "Seguir en Spotify" : "Escuchar en Spotify", "boton"),
            !saliendo && esUrl(nuevo.links?.appleMusic) && externo(nuevo.links.appleMusic, "Apple Music", "boton boton-borde")
          )
        )
      ),
      spotifyArtista && el("iframe", {
        class: "spotify", title: `${B.nombre} en Spotify`, loading: "lazy", height: "352",
        src: `https://open.spotify.com/embed/artist/${spotifyArtista[1]}?theme=0`,
        allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      })
    );
  }

  const video = (B.video || "").match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  if (video) {
    $("video").append(
      el("h3", { class: "subtitulo" }, "En video"),
      el("div", { class: "marco-video" },
        el("iframe", {
          src: `https://www.youtube-nocookie.com/embed/${video[1]}`, title: `Video de ${B.nombre}`, loading: "lazy",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          referrerpolicy: "strict-origin-when-cross-origin", allowfullscreen: true
        })
      )
    );
  } else {
    $("video").remove();
  }

  const otras = ["spotify", "appleMusic", "youtube", "amazonMusic"].filter((k) => esUrl(L[k]));
  if (otras.length) {
    $("plataformas").append("Escúchanos en ");
    otras.forEach((k, i) => {
      $("plataformas").append(externo(L[k], NOMBRES[k], "enlace"), i < otras.length - 2 ? ", " : i === otras.length - 2 ? " y " : ".");
    });
  }

  /* Nosotros */
  // Ciudad Juárez es una zona nueva; si el navegador no la conoce se usa la de Denver, que tiene la misma hora
  const zona = (z) => {
    try {
      new Intl.DateTimeFormat("es", { timeZone: z });
      return z;
    } catch {
      return z === "America/Ciudad_Juarez" ? "America/Denver" : "UTC";
    }
  };
  const horaEn = (z, fecha = new Date()) =>
    fecha.toLocaleTimeString("es-CL", { timeZone: zona(z), hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

  const relojes = [];
  (B.integrantes || []).forEach((p) => {
    const reloj = el("span", { class: "reloj" });
    relojes.push([reloj, p.zonaHoraria]);
    $("integrantes").append(
      el("li", { class: "integrante" },
        p.foto && el("img", { src: p.foto, alt: `Ilustración de ${p.nombre}`, loading: "lazy" }),
        el("h3", {}, p.nombre),
        el("p", { class: "rol" }, p.rol),
        el("p", { class: "ciudad" }, p.ciudad, p.zonaHoraria && reloj)
      )
    );
  });
  const actualizarRelojes = () => relojes.forEach(([n, z]) => (n.textContent = `Allá son las ${horaEn(z)}`));
  actualizarRelojes();
  setInterval(actualizarRelojes, 20000);
  $("credito-fotos").textContent = B.creditoFotos || "";

  (B.historia || []).forEach((h) =>
    $("historia").append(el("li", {}, h.cuando && el("strong", {}, h.cuando), el("p", {}, h.texto)))
  );

  /* Conciertos */
  // Convierte "fecha + hora en una zona horaria" a un instante real
  function instante(fecha, hora, z) {
    const [a, m, d] = fecha.split("-").map(Number);
    const [h, mi] = (hora || "00:00").split(":").map(Number);
    const base = Date.UTC(a, m - 1, d, h, mi);
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: zona(z), hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric"
    });
    const desfase = (t) => {
      const p = Object.fromEntries(fmt.formatToParts(t).map((x) => [x.type, x.value]));
      return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t;
    };
    const t = base - desfase(base);
    return new Date(base - desfase(t));
  }

  const conciertos = (B.conciertos || [])
    .filter((c) => c.fecha)
    .map((c) => ({ ...c, cuando: instante(c.fecha, c.hora, c.zonaHoraria || "America/Santiago") }))
    .sort((a, b) => a.cuando - b.cuando);
  const limite = Date.now() - 3 * 3600 * 1000; // un concierto se considera pasado 3 horas después de empezar
  const proximos = conciertos.filter((c) => c.cuando >= limite);
  const pasados = conciertos.filter((c) => c.cuando < limite).reverse();

  function filaConcierto(c, pasado) {
    const t = c.cuando;
    const enCadaPais = (B.integrantes || [])
      .filter((p) => p.zonaHoraria)
      .map((p) => `${p.ciudad.split(",")[0]} ${horaEn(p.zonaHoraria, t)}`)
      .join(", ");
    return el("li", { class: "concierto" },
      el("time", { class: "dia", datetime: t.toISOString() },
        el("span", { class: "num" }, String(t.getDate())),
        el("span", { class: "mes" }, t.toLocaleDateString("es-CL", { month: "short" }).replace(".", ""))
      ),
      el("div", { class: "detalle" },
        el("strong", {}, c.servidor),
        el("span", {}, `${t.toLocaleDateString("es-CL", { weekday: "long" })}, ${t.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })} en tu hora`),
        !pasado && enCadaPais && el("span", { class: "zonas" }, enCadaPais),
        !pasado && c.nota && el("span", { class: "nota" }, c.nota)
      ),
      !pasado && esUrl(c.invitacion) && externo(c.invitacion, "Entrar al servidor", "boton")
    );
  }

  if (proximos.length) {
    $("t-conciertos").nextElementSibling.append(" Las horas aparecen en tu zona horaria.");
    proximos.forEach((c) => $("lista-conciertos").append(filaConcierto(c, false)));
  } else {
    $("lista-conciertos").replaceWith(
      el("div", { class: "vacio" },
        el("p", {}, "No hay conciertos anunciados por ahora. Entra a nuestro servidor para enterarte primero."),
        esUrl(L.discord) && externo(L.discord, "Entrar al servidor de Guí-Pia", "boton")
      )
    );
  }
  if (pasados.length) pasados.forEach((c) => $("lista-pasados").append(filaConcierto(c, true)));
  else $("conciertos-pasados").remove();

  const asunto = encodeURIComponent(`Invitación a tocar - ${B.nombre}`);
  $("contacto-tocar").append(
    B.correo && el("a", { class: "boton boton-claro", href: `mailto:${B.correo}?subject=${asunto}` }, "Escribir un correo"),
    esUrl(L.instagram) && externo(L.instagram, "Escribir por Instagram", "boton boton-borde-claro"),
    esUrl(L.discord) && externo(L.discord, "Hablar en Discord", "boton boton-borde-claro")
  );

  /* Fanarts */
  const fanarts = (B.fanarts || []).filter((f) => f.imagen);
  const textoFanart = (f) => `${f.descripcion ? f.descripcion + ". " : ""}Fanart de ${f.autor || "autor desconocido"}`;
  fanarts.forEach((f, i) =>
    $("galeria").append(
      el("li", {},
        el("button", { class: "miniatura", "data-i": String(i), "aria-label": `Ver en grande: ${textoFanart(f)}` },
          el("img", { src: f.imagen, alt: textoFanart(f), loading: "lazy" })
        ),
        el("p", {}, "Por ", esUrl(redDe(f)) ? externo(redDe(f), f.autor || arroba(redDe(f))) : f.autor)
      )
    )
  );
  if (fanarts.length) {
    $("intro-fanarts").append(
      "Dibujos que nos ha regalado la comunidad. ¿Hiciste uno? ",
      esUrl(L.instagram) ? externo(L.instagram, "Etiquétanos en Instagram", "enlace") : "Mándanoslo",
      " y puede aparecer aquí."
    );
  } else {
    ocultar("fanarts");
  }

  // Visor de fanarts en grande
  const visor = $("visor");
  let actual = 0;
  function mostrar(i) {
    actual = (i + fanarts.length) % fanarts.length;
    const f = fanarts[actual];
    $("visor-img").src = f.imagen;
    $("visor-img").alt = textoFanart(f);
    $("visor-texto").replaceChildren("Por ", esUrl(redDe(f)) ? externo(redDe(f), `${f.autor} (${arroba(redDe(f))})`) : f.autor || "");
  }
  $("galeria").addEventListener("click", (e) => {
    const b = e.target.closest(".miniatura");
    if (!b) return;
    mostrar(Number(b.dataset.i));
    visor.showModal();
  });
  $("visor-cerrar").onclick = () => visor.close();
  $("visor-anterior").onclick = () => mostrar(actual - 1);
  $("visor-siguiente").onclick = () => mostrar(actual + 1);
  visor.addEventListener("click", (e) => e.target === visor && visor.close()); // clic fuera de la imagen
  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
  if (fanarts.length < 2) document.querySelectorAll(".visor-flecha").forEach((b) => b.remove());

  /* Créditos (se suman solos los autores de fanarts que no estén en la lista) */
  const creditos = [...(B.creditos || [])];
  fanarts.forEach((f) => {
    if (!f.autor) return;
    const existente = creditos.find((c) => c.nombre === f.autor);
    if (!existente) creditos.push({ nombre: f.autor, link: redDe(f), rol: "Fanart", cantidad: 1 });
    else if (existente.cantidad) existente.cantidad++; // cuenta los fanarts de quienes solo aparecen por fanarts
  });
  creditos.forEach((c) => {
    if (c.cantidad > 1) c.rol = `${c.cantidad} fanarts`;
  });
  creditos.forEach((c) =>
    $("lista-creditos").append(
      el("li", {},
        el("strong", {}, c.nombre),
        el("p", {}, c.rol),
        esUrl(redDe(c)) && externo(redDe(c), arroba(redDe(c)) || "Ver perfil", "enlace")
      )
    )
  );
  if (!creditos.length) ocultar("creditos");

  /* Pie */
  if (B.correo) {
    $("correo-pie").href = `mailto:${B.correo}`;
    $("correo-pie").textContent = B.correo;
  } else {
    $("correo-pie").parentElement.remove();
  }
  Object.keys(NOMBRES).forEach((k) => esUrl(L[k]) && $("redes-pie").append(externo(L[k], NOMBRES[k], "boton boton-borde-claro")));
  $("anio").textContent = hoy.getFullYear();
})();
