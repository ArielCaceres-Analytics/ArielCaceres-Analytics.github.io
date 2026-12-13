/* Portafolio: arma cada pestaña a partir de js/datos.js. No hace falta editar este archivo. */
(function () {
  "use strict";
  const D = window.PORTAFOLIO;
  const main = document.getElementById("contenido");
  const raiz = document.documentElement;
  // En tu computadora (doble clic o servidor local) se ven también los borradores.
  const LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const QUIETO = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NIVELES = ["", "Básico", "Intermedio", "Avanzado"];
  const ETAPAS = ["Problema definido", "Extracción", "Limpieza y validación", "Modelado", "Análisis", "Tablero", "Conclusiones", "Presentación"];
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lleno = (v) => (Array.isArray(v) ? v.some(lleno) : v && typeof v === "object" ? Object.values(v).some(lleno) : String(v == null ? "" : v).trim() !== "");
  const urlSegura = (u) => (/^(https?:|mailto:|img\/|docs\/)/i.test(String(u || "").trim()) ? esc(u) : "#");
  const externo = (u) => (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "");

  const ICONOS = {
    linkedin: '<path d="M4 9h4v11H4zM6 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM10 9h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.7 2.6 4.7 6V20h-4v-4.8c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6V20H10z" fill="currentColor" stroke="none"/>',
    github: '<path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.6 0 3.7-2.3 4.6-4.4 4.8.3.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" fill="currentColor" stroke="none"/>',
    correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>',
    lugar: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    gmail: '<path d="M3 7l9 6 9-6"/><path d="M3 7v11h4v-7l5 3.5 5-3.5v7h4V7"/>',
    app: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10h8M8 14h5"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    obra: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>',
    check: '<path d="M5 12l4.5 4.5L19 7"/>',
    menos: '<path d="M6 9l6 6 6-6"/>',
    // Íconos de los pasos del método (trazo propio, no son logos de marcas)
    m0: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>',
    m1: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
    m2: '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="4" width="7" height="6" rx="1"/><rect x="8.5" y="14" width="7" height="6" rx="1"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
    m3: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 12v-2M10.5 12V8M13 12v-3"/>',
    m4: '<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>',
    m5: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  };
  const ico = (n, cl = "") => `<svg class="ico ${cl}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n] || ""}</svg>`;

  const publicados = () => (D.proyectos || []).filter((p) => p.publicado);
  const proyectosVisibles = () => (D.proyectos || []).filter((p) => p.publicado || LOCAL);
  const chips = (lista, cl = "chip") => (lista || []).filter(lleno).map((h) => `<span class="${cl}">${esc(h)}</span>`).join("");
  const rotulo = (n, t) => `<p class="rotulo"><span>${esc(n)}</span>${esc(t)}</p>`;
  const seccion = (n, t, titulo, cuerpo, extra = "") => `<section class="bloque rv" ${extra}>${rotulo(n, t)}${titulo ? `<h2>${esc(titulo)}</h2>` : ""}${cuerpo}</section>`;

  /* ---------- Botones de contacto (el de correo abre un menú) ---------- */
  function botonCorreo(cl = "btn") {
    const c = D.perfil.correo;
    if (!c) return "";
    return `<div class="correo-menu">
      <button type="button" class="${cl}" data-menu-correo aria-haspopup="true" aria-expanded="false">${ico("correo")}Correo${ico("menos", "ico-p")}</button>
      <div class="menu" role="menu" hidden>
        <a role="menuitem" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(c)}" target="_blank" rel="noopener">${ico("gmail")}<span>Escribir por Gmail<small>Se abre con mi correo ya puesto</small></span></a>
        <button role="menuitem" type="button" data-copiar="${esc(c)}">${ico("copiar")}<span>Copiar correo<small>${esc(c)}</small></span></button>
        <a role="menuitem" href="mailto:${esc(c)}">${ico("app")}<span>Abrir app de correo<small>Outlook, Correo de Windows u otra</small></span></a>
      </div>
    </div>`;
  }
  function botonesContacto(principal) {
    const p = D.perfil;
    const b = [];
    if (p.linkedin) b.push(`<a class="btn ${principal ? "prim" : ""}" href="${urlSegura(p.linkedin)}"${externo(p.linkedin)}>${ico("linkedin")}LinkedIn</a>`);
    b.push(botonCorreo());
    if (p.github) b.push(`<a class="btn" href="${urlSegura(p.github)}"${externo(p.github)}>${ico("github")}GitHub</a>`);
    if (p.cv) b.push(`<a class="btn" href="${urlSegura(p.cv)}" download>${ico("cv")}Descargar CV</a>`);
    return `<div class="botones">${b.join("")}</div>`;
  }

  /* ---------- Panel de datos: la consola escribe la consulta y los indicadores son su resultado ---------- */
  function panelDatos(kpis) {
    const nombre = D.perfil.nombre.split(" ").slice(0, 2).join(" ");
    return `<section class="panel rv" aria-label="Resumen en cifras">
      <div class="consola">
        <div class="consola-cab"><i></i><i></i><i></i><span>resumen.sql</span></div>
        <pre class="consola-sql" data-escribir><span class="k">SELECT</span> experiencias, herramientas,
       certificados, casos_de_estudio
<span class="k">FROM</span>   <span class="t">portafolio.resumen</span>
<span class="k">WHERE</span>  nombre = <span class="s">'${esc(nombre)}'</span>;</pre>
        <p class="consola-fila"><span>(1 fila afectada)</span><b>Resultado →</b></p>
      </div>
      <div class="kpis">${kpis.map(([v, t, s], i) => `
        <article class="kpi" style="--i:${i}"><b data-contar="${v}">${v}</b><span>${esc(t)}</span><small>${esc(s)}</small></article>`).join("")}
      </div>
    </section>`;
  }

  /* ---------- Trayectoria (cronograma con las fechas reales) ---------- */
  const aMes = (s) => { const [a, m] = s.split("-").map(Number); return a * 12 + (m - 1); };
  const mesTxt = (n) => `${MESES[n % 12]} ${Math.floor(n / 12)}`;
  function duracion(meses) {
    const a = Math.floor(meses / 12), m = meses % 12;
    const ta = a ? `${a} ${a === 1 ? "año" : "años"}` : "";
    const tm = m ? `${m} ${m === 1 ? "mes" : "meses"}` : "";
    return [ta, tm].filter(Boolean).join(" y ");
  }
  function trayectoria() {
    const exps = (D.experiencia || []).filter((e) => /^\d{4}-\d{2}$/.test(e.inicio || ""));
    if (!exps.length) return "";
    const hoy = new Date();
    const mesHoy = hoy.getFullYear() * 12 + hoy.getMonth();
    const finMes = (e) => (e.fin && /^\d{4}-\d{2}$/.test(e.fin) ? aMes(e.fin) : mesHoy); // último mes trabajado
    const x0 = Math.min(...exps.map((e) => aMes(e.inicio)));
    const x1 = Math.max(mesHoy, ...exps.map(finMes)) + 1; // fin exclusivo
    const total = x1 - x0;
    const pct = (m) => (((m - x0) / total) * 100).toFixed(2);
    const marcas = [];
    for (let m = x0 + 1; m < x1; m++) marcas.push(`<i class="${m % 12 === 0 ? "anio" : ""}" style="left:${pct(m)}%"></i>`);
    const anios = [];
    for (let m = x0; m < x1; m++) if (m % 12 === 0) anios.push(`<span style="left:${pct(m)}%">${m / 12}</span>`);
    const ordenadas = exps.slice().sort((a, b) => aMes(a.inicio) - aMes(b.inicio));
    return `<div class="gantt rv">
      <div class="gantt-cab"><span></span><div class="gantt-eje">${anios.join("")}<span class="hoy-txt">Hoy</span></div></div>
      ${ordenadas.map((e, i) => {
        const ini = aMes(e.inicio), fin = finMes(e);
        const actual = !e.fin;
        const periodo = `${mesTxt(ini)} – ${actual ? "actualidad" : mesTxt(fin)}`;
        return `<div class="gantt-fila">
          <div class="gantt-rot"><b>${esc(e.cargo.split(" — ")[0])}</b><span>${esc(e.empresa)}</span></div>
          <div class="gantt-pista">
            <div class="gantt-marcas">${marcas.join("")}</div>
            <div class="gantt-hoy" style="left:${pct(mesHoy + 1)}%"></div>
            <div class="gantt-barra c${i % 3} ${actual ? "actual" : ""}" style="left:${pct(ini)}%;width:${(pct(fin + 1) - pct(ini)).toFixed(2)}%"><b>${esc(e.sector || "")}</b></div>
            <p class="gantt-per" style="--x:${pct(ini)}%"><span class="gantt-sec">${esc(e.sector || "")} · </span>${esc(periodo)} · <b>${duracion(fin - ini + 1)}</b></p>
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  /* ---------- PERFIL ---------- */
  function vistaPerfil() {
    const p = D.perfil;
    const pub = publicados().length;
    const total = (D.proyectos || []).filter((x) => x.anunciar).length; // solo los anunciados como «en construcción»
    const kpis = [
      [(D.experiencia || []).length, "experiencias en empresas", "Banca, sector eléctrico y logística"],
      [(D.habilidades || []).length, "herramientas de análisis", (D.habilidades || []).map((h) => h.nombre).join(" · ")],
      [(D.certificados || []).length, "certificados y cursos", "UNI, UC Davis y Coursera"],
      pub ? [pub, pub === 1 ? "caso de estudio" : "casos de estudio", "Con datos abiertos del Perú"] : [total, total === 1 ? "caso de estudio en desarrollo" : "casos de estudio en desarrollo", "Con datos abiertos del Perú"],
    ];

    const portada = `
      <section class="portada">
        <div class="portada-txt">
          <p class="saludo"><span class="punto"></span>Disponible para nuevas oportunidades</p>
          <h1>${esc(p.nombre)}</h1>
          <p class="titular">${esc(p.titular)}</p>
          <div class="chips titular-h">${chips(p.herramientasTitular, "chip chip-h")}</div>
          <p class="frase">${esc(p.frase)}</p>
          <p class="resumen">${esc(p.resumen)}</p>
          ${botonesContacto(true)}
        </div>
        <div class="portada-vis">
          <figure class="portada-foto"><img src="${urlSegura(p.foto)}" width="800" height="800" alt="Foto de ${esc(p.nombre)}"></figure>
        </div>
      </section>
      ${panelDatos(kpis)}`;

    const sobre = seccion("01", "Sobre mí", "", `<div class="sobre"><h2 class="sobre-tit">Ingeniería, procesos <em>y datos</em></h2><div class="sobre-txt">${(D.sobreMi || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div></div>`);

    const metodo = lleno(D.metodo) ? seccion("02", "Cómo trabajo", "Del dato crudo a la decisión", `
      <ol class="metodo">${D.metodo.map((m, i) => `
        <li class="m-paso" style="--i:${i}"><span class="m-ico">${ico("m" + (i % 6))}</span><b>${esc(m.paso)}</b><p>${esc(m.detalle)}</p><div class="chips">${chips(m.herramientas, "chip chip-s")}</div></li>`).join("")}
      </ol>`) : "";

    const habilidades = seccion("03", "Habilidades", "Herramientas y dónde las usé", `
      <div class="habs">${(D.habilidades || []).map((h) => `
        <article class="hab">
          <div class="hab-cab"><b>${esc(h.nombre)}</b><span class="nivel">${NIVELES[h.nivel] || ""}</span></div>
          <div class="medidor" role="img" aria-label="Nivel ${NIVELES[h.nivel] || ""}">${[1, 2, 3].map((i) => `<i class="${i <= h.nivel ? "on" : ""}"></i>`).join("")}</div>
          <p>${esc(h.detalle)}</p>
          ${lleno(h.usos) ? `<div class="usos"><small>Dónde lo usé</small><ul>${h.usos.filter(lleno).map((u) => `<li>${ico("check")}<span>${esc(u)}</span></li>`).join("")}</ul></div>` : ""}
        </article>`).join("")}</div>
      <div class="habs-extra">
        ${lleno(D.otrasHabilidades) ? `<div><h3>Otras habilidades</h3><div class="chips">${chips(D.otrasHabilidades)}</div></div>` : ""}
        ${lleno(D.idiomas) ? `<div><h3>Idiomas</h3><div class="chips">${D.idiomas.map((i) => `<span class="chip">${esc(i.idioma)} · ${esc(i.nivel)}</span>`).join("")}</div></div>` : ""}
      </div>`);

    const experiencia = seccion("04", "Experiencia", "Trayectoria profesional", `
      ${trayectoria()}
      <div class="exps">${(D.experiencia || []).map((e, i) => `
        <details class="exp rv" ${i === 0 ? "open" : ""}>
          <summary>
            <div class="exp-cab">
              <div><h3>${esc(e.cargo)}</h3><p class="exp-emp">${esc(e.empresa)}${e.lugar ? ` · ${esc(e.lugar)}` : ""}</p></div>
              <span class="exp-per">${esc(e.periodo)}</span>
            </div>
            ${e.logro ? `<p class="logro"><b>Logro</b>${esc(e.logro)}</p>` : ""}
            <span class="exp-mas">${ico("menos")}<em class="ver">Ver funciones</em><em class="ocultar">Ocultar funciones</em></span>
          </summary>
          <ul class="exp-fun">${(e.funciones || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          ${lleno(e.herramientas) ? `<div class="chips">${chips(e.herramientas, "chip chip-s")}</div>` : ""}
        </details>`).join("")}</div>`);

    const formacion = seccion("05", "Formación", "Educación y certificados", `
      <div class="forma">${(D.formacion || []).map((f) => `
        <article class="tarjeta-f">${f.logo ? `<img src="${urlSegura(f.logo)}" width="100" height="100" alt="">` : ""}<div><b>${esc(f.titulo)}</b><span>${esc(f.institucion)}</span><small>${esc(f.detalle)}</small></div></article>`).join("")}</div>
      ${lleno(D.certificados) ? `<div class="certs">${D.certificados.map((c) => `
        <article class="cert"><span class="cert-ico">${ico("check")}</span><div><b>${c.enlace ? `<a href="${urlSegura(c.enlace)}"${externo(c.enlace)}>${esc(c.titulo)}</a>` : esc(c.titulo)}</b><span>${esc(c.emisor)}</span>${c.fecha ? `<small>${esc(c.fecha)}</small>` : ""}</div></article>`).join("")}</div>` : ""}`);

    return portada + sobre + metodo + habilidades + experiencia + formacion + llamada();
  }

  function llamada() {
    return `<section class="llamada rv"><div><p class="rotulo"><span>→</span>Siguiente paso</p><h2>¿Buscas un analista de datos?</h2><p>Conversemos sobre cómo puedo aportar a tu equipo.</p></div>${botonesContacto(true)}</section>`;
  }

  /* ---------- PROYECTOS ---------- */
  function avance(p) {
    const n = Math.max(0, Math.min(ETAPAS.length, Number(p.etapasCompletadas) || 0));
    return `<div class="avance" role="img" aria-label="Avance: ${n} de ${ETAPAS.length} etapas">
      <div class="avance-barras">${ETAPAS.map((e, i) => `<i class="${i < n ? "on" : ""}" title="${esc(e)}"></i>`).join("")}</div>
      <small>${n ? `Etapa ${n} de ${ETAPAS.length} completada: ${esc(ETAPAS[n - 1])}` : "Por iniciar"}${n < ETAPAS.length ? ` · Sigue: ${esc(ETAPAS[n])}` : ""}</small>
    </div>`;
  }

  function tarjetaProyecto(p) {
    return `
      <a class="proy rv" href="#/proyecto/${esc(p.id)}">
        <div class="proy-img">${p.portada ? `<img src="${urlSegura(p.portada)}" alt="" loading="lazy">` : `<div class="proy-ph" aria-hidden="true">${ico("m4")}</div>`}${!p.publicado ? '<span class="borrador">Borrador</span>' : ""}</div>
        <div class="proy-txt">
          <h3>${esc(p.titulo)}</h3>
          ${p.subtitulo ? `<p class="proy-sub">${esc(p.subtitulo)}</p>` : ""}
          ${p.resultadoClave ? `<p class="proy-res">${esc(p.resultadoClave)}</p>` : ""}
          ${!p.publicado ? avance(p) : ""}
          <div class="chips">${chips(p.herramientas, "chip chip-h")}</div>
          <span class="proy-ver">Ver caso de estudio ${ico("flecha")}</span>
        </div>
      </a>`;
  }

  function tarjetaObra(p) {
    return `
      <article class="obra rv">
        <span class="obra-sello">${ico("obra")}En construcción</span>
        <h3>${esc(p.titulo)}</h3>
        ${p.subtitulo ? `<p class="proy-sub">${esc(p.subtitulo)}</p>` : ""}
        ${avance(p)}
        <div class="chips">${chips(p.herramientas, "chip chip-h")}</div>
      </article>`;
  }

  function vistaProyectos() {
    const cab = `<header class="cab-pag rv">${rotulo("◆", "Proyectos")}<h1>Casos de estudio</h1><p class="lead">Cada proyecto parte de un problema real, usa datos públicos oficiales y recorre el proceso completo de un analista: extracción, limpieza, modelado, análisis y presentación de resultados.</p></header>`;
    const visibles = proyectosVisibles();
    const aviso = LOCAL && (D.proyectos || []).some((p) => !p.publicado) ? `<p class="aviso-local">Vista local: los proyectos con <b>publicado: false</b> aparecen como BORRADOR. En la web publicada no se ven; ahí solo aparecen como «En construcción» los que tengan <b>anunciar: true</b>.</p>` : "";
    if (visibles.length) return cab + aviso + `<div class="proys">${visibles.map(tarjetaProyecto).join("")}</div>`;
    const obras = (D.proyectos || []).filter((p) => p.anunciar);
    if (obras.length) return cab + `<div class="proys">${obras.map(tarjetaObra).join("")}</div>`;
    return cab + `<div class="vacio"><span class="pulso" aria-hidden="true"></span><p>${esc(D.proyectosEnCurso)}</p></div>`;
  }

  function vistaProyecto(id) {
    const p = (D.proyectos || []).find((x) => x.id === id && (x.publicado || LOCAL));
    if (!p) return vistaNoEncontrada();
    const f = p.fuente || {};
    const ficha = [
      ["Herramientas", (p.herramientas || []).join(", ")],
      ["Fuente", f.nombre ? (f.enlace ? `<a href="${urlSegura(f.enlace)}"${externo(f.enlace)}>${esc(f.nombre)}</a>` : esc(f.nombre)) : "", true],
      ["Periodo de los datos", f.periodo],
      ["Licencia", f.licencia],
      ["Fecha", p.fecha],
    ].filter((x) => lleno(x[1]));

    const secs = [];
    const add = (id, titulo, html) => secs.push({ id, titulo, html });
    if (lleno(p.problema) || lleno(p.preguntas)) add("problema", "El problema", `${p.problema ? `<p class="texto">${esc(p.problema)}</p>` : ""}${lleno(p.preguntas) ? `<h3 class="sub">Preguntas que respondo</h3><ol class="preguntas">${p.preguntas.filter(lleno).map((q) => `<li>${esc(q)}</li>`).join("")}</ol>` : ""}`);
    if (lleno(p.datos)) add("datos", "Los datos", `<ul class="puntos">${p.datos.filter(lleno).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`);
    const pasos = (p.proceso || []).filter((x) => lleno(x.detalle) || lleno(x.captura));
    if (pasos.length) add("proceso", "El proceso", `<ol class="pasos">${pasos.map((x, i) => `
      <li class="paso"><span class="paso-n">${i + 1}</span><div><h3>${esc(x.paso)}</h3>${x.detalle ? `<p>${esc(x.detalle)}</p>` : ""}${x.captura ? `<figure><img src="${urlSegura(x.captura)}" alt="${esc(x.paso)}" loading="lazy" data-zoom></figure>` : ""}</div></li>`).join("")}</ol>`);
    if (lleno(p.hallazgos)) add("hallazgos", "Hallazgos", `<div class="hallazgos">${p.hallazgos.filter(lleno).map((h) => `<article class="hallazgo">${h.cifra ? `<b>${esc(h.cifra)}</b>` : ""}<p>${esc(h.texto)}</p></article>`).join("")}</div>`);
    if (lleno(p.recomendaciones)) add("recomendaciones", "Recomendaciones", `<ol class="recos">${p.recomendaciones.filter(lleno).map((r) => `<li>${esc(r)}</li>`).join("")}</ol>`);
    if (lleno(p.capturas)) add("tablero", "Tablero", `<div class="galeria">${p.capturas.filter((c) => lleno(c.img)).map((c) => `<figure><img src="${urlSegura(c.img)}" alt="${esc(c.pie || "Captura del tablero")}" loading="lazy" data-zoom>${c.pie ? `<figcaption>${esc(c.pie)}</figcaption>` : ""}</figure>`).join("")}</div>`);
    if (lleno(p.aprendizajes)) add("aprendizajes", "Qué aprendí", `<ul class="puntos">${p.aprendizajes.filter(lleno).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`);

    const cab = `
      <a class="volver" href="#/proyectos">← Todos los proyectos</a>
      <header class="cab-caso">
        ${!p.publicado ? '<span class="borrador fijo">Borrador · solo visible en tu computadora</span>' : ""}
        ${rotulo("◆", "Caso de estudio")}
        <h1>${esc(p.titulo)}</h1>
        ${p.subtitulo ? `<p class="lead">${esc(p.subtitulo)}</p>` : ""}
        <div class="botones">${p.repositorio ? `<a class="btn prim" href="${urlSegura(p.repositorio)}"${externo(p.repositorio)}>${ico("github")}Ver código en GitHub</a>` : ""}${p.tablero ? `<a class="btn" href="${urlSegura(p.tablero)}"${externo(p.tablero)}>${ico("externo")}Abrir tablero</a>` : ""}</div>
      </header>
      ${p.portada ? `<figure class="caso-portada marco"><div class="marco-cab"><i></i><i></i><i></i></div><img src="${urlSegura(p.portada)}" alt="Vista principal del tablero" data-zoom></figure>` : ""}
      ${ficha.length ? `<dl class="ficha">${ficha.map(([k, v, html]) => `<div><dt>${esc(k)}</dt><dd>${html ? v : esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${p.resultadoClave ? `<p class="resultado"><small>Resultado clave</small>${esc(p.resultadoClave)}</p>` : ""}`;

    if (!secs.length) return cab + `<div class="vacio"><p>Este caso de estudio todavía no tiene contenido. Completa sus campos en <b>js/datos.js</b>.</p></div>`;
    return cab + `
      <div class="caso">
        <nav class="indice" aria-label="Contenido del caso"><small>Contenido</small>${secs.map((s, i) => `<a href="#${s.id}" data-ir="${s.id}"><span>${String(i + 1).padStart(2, "0")}</span>${esc(s.titulo)}</a>`).join("")}</nav>
        <div class="caso-cuerpo">${secs.map((s, i) => `<section class="bloque caso-sec" id="sec-${s.id}">${rotulo(String(i + 1).padStart(2, "0"), s.titulo)}<h2>${esc(s.titulo)}</h2>${s.html}</section>`).join("")}</div>
      </div>`;
  }

  /* ---------- INICIATIVAS ---------- */
  function vistaIniciativas() {
    return `<header class="cab-pag rv">${rotulo("◆", "Iniciativas")}<h1>Otros proyectos</h1><p class="lead">Proyectos personales que complementan mi formación en análisis de datos.</p></header>` +
      (D.iniciativas || []).map((i) => `
      <article class="inic rv">
        ${i.imagen ? `<figure class="inic-img marco"><div class="marco-cab"><i></i><i></i><i></i><span>${esc((i.enlace || "").replace(/^https?:\/\//, ""))}</span></div><img src="${urlSegura(i.imagen)}" alt="Página de inicio de ${esc(i.titulo)}" loading="lazy" data-zoom></figure>` : ""}
        <div class="inic-txt">
          <p class="rotulo"><span>${esc(i.anio)}</span>Iniciativa personal</p>
          <h2>${esc(i.titulo)}</h2>
          <p class="lead">${esc(i.subtitulo)}</p>
          ${i.rol ? `<p class="rol"><b>Mi rol</b>${esc(i.rol)}</p>` : ""}
          <ul class="puntos">${(i.puntos || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${i.enlace ? `<div class="botones"><a class="btn prim" href="${urlSegura(i.enlace)}"${externo(i.enlace)}>${ico("externo")}Visitar ${esc(i.titulo)}</a></div>` : ""}
        </div>
      </article>`).join("");
  }

  /* ---------- CONTACTO ---------- */
  function vistaContacto() {
    const p = D.perfil;
    const c = p.correo;
    return `<header class="cab-pag rv">${rotulo("◆", "Contacto")}<h1>Conversemos</h1><p class="lead">Busco oportunidades como analista de datos. Si mi perfil encaja con tu equipo, escríbeme.</p></header>
      <div class="contacto">
        ${c ? `<article class="cont-item cont-correo rv">${ico("correo")}<div><small>Correo</small><b>${esc(c)}</b>
          <div class="botones"><a class="btn prim" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(c)}" target="_blank" rel="noopener">${ico("gmail")}Escribir por Gmail</a><button class="btn" type="button" data-copiar="${esc(c)}">${ico("copiar")}Copiar</button><a class="btn" href="mailto:${esc(c)}">${ico("app")}App de correo</a></div></div></article>` : ""}
        ${p.linkedin ? `<a class="cont-item rv" href="${urlSegura(p.linkedin)}"${externo(p.linkedin)}>${ico("linkedin")}<div><small>LinkedIn</small><b>${esc(p.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</b></div>${ico("externo", "ico-p")}</a>` : ""}
        ${p.github ? `<a class="cont-item rv" href="${urlSegura(p.github)}"${externo(p.github)}>${ico("github")}<div><small>GitHub</small><b>${esc(p.github.replace(/^https?:\/\//, ""))}</b></div>${ico("externo", "ico-p")}</a>` : ""}
        ${p.ciudad ? `<div class="cont-item rv">${ico("lugar")}<div><small>Ubicación</small><b>${esc(p.ciudad)}</b></div></div>` : ""}
      </div>
      ${p.cv ? `<div class="botones centro"><a class="btn prim" href="${urlSegura(p.cv)}" download>${ico("cv")}Descargar CV</a></div>` : ""}`;
  }

  function vistaNoEncontrada() {
    return `<div class="vacio"><p>No encontré esa página.</p><div class="botones centro"><a class="btn prim" href="#/">Ir al perfil</a></div></div>`;
  }

  /* ---------- Efectos ---------- */
  function animarConsola() {
    const pre = main.querySelector("[data-escribir]");
    if (!pre) return;
    const panel = pre.closest(".panel");
    const terminar = () => { if (panel.classList.contains("lista")) return; panel.classList.add("lista"); contarKpis(); };
    if (QUIETO) { panel.classList.add("lista"); return; }
    const html = pre.innerHTML;
    // Escribe el texto carácter por carácter conservando los colores.
    const partes = html.split(/(<[^>]+>)/);
    let i = 0, j = 0, salida = "", empezado = false;
    pre.innerHTML = '<span class="cursor"></span>';
    const paso = () => {
      if (!pre.isConnected) return;
      while (i < partes.length && (partes[i] === "" || partes[i].startsWith("<"))) { salida += partes[i]; i++; }
      if (i >= partes.length) { pre.innerHTML = salida; setTimeout(terminar, 250); return; }
      const txt = partes[i];
      const ent = txt.slice(j).match(/^&[a-z#0-9]+;/i);
      const trozo = ent ? ent[0] : txt[j];
      salida += trozo; j += trozo.length;
      if (j >= txt.length) { i++; j = 0; }
      pre.innerHTML = salida + '<span class="cursor"></span>';
      setTimeout(paso, trozo === "\n" ? 140 : 22);
    };
    const empezar = () => { if (empezado) return; empezado = true; setTimeout(paso, 300); };
    // Empieza cuando el panel se ve en pantalla (o a los 2 s, por si el navegador no avisa).
    if ("IntersectionObserver" in window) {
      const ob = new IntersectionObserver((ents) => { if (ents.some((e) => e.isIntersecting)) { ob.disconnect(); empezar(); } }, { threshold: 0.35 });
      ob.observe(panel);
    }
    setTimeout(empezar, 2000);
    // Respaldo final: los indicadores nunca quedan ocultos.
    setTimeout(() => { if (pre.isConnected) { pre.innerHTML = html; terminar(); } }, 9000);
  }

  function contarKpis() {
    main.querySelectorAll("[data-contar]").forEach((b, k) => {
      const meta = Number(b.dataset.contar);
      if (QUIETO || !meta) return;
      let n = 0;
      b.textContent = "0";
      setTimeout(() => {
        const t = setInterval(() => { n++; b.textContent = n; if (n >= meta) clearInterval(t); }, Math.max(90, 600 / meta));
      }, k * 120);
    });
  }

  let observador;
  function revelar() {
    const els = main.querySelectorAll(".rv");
    if (QUIETO || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("visto")); return; }
    if (observador) observador.disconnect();
    observador = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); observador.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => observador.observe(e));
    // Respaldo: si el navegador no avisa (pestaña en segundo plano), todo se muestra igual.
    setTimeout(() => els.forEach((e) => e.classList.add("visto")), 2500);
  }

  let espia;
  function indiceCaso() {
    const enlaces = main.querySelectorAll(".indice a");
    if (!enlaces.length || !("IntersectionObserver" in window)) return;
    if (espia) espia.disconnect();
    espia = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) enlaces.forEach((a) => a.classList.toggle("activo", "sec-" + a.dataset.ir === e.target.id));
    }), { rootMargin: "-30% 0px -60% 0px" });
    main.querySelectorAll(".caso-sec").forEach((s) => espia.observe(s));
  }

  /* ---------- Navegación ---------- */
  function pintar() {
    const ruta = (location.hash.replace(/^#\/?/, "") || "").split("/");
    let html, activa;
    switch (ruta[0]) {
      case "proyectos": html = vistaProyectos(); activa = "proyectos"; break;
      case "proyecto": html = vistaProyecto(decodeURIComponent(ruta[1] || "")); activa = "proyectos"; break;
      case "iniciativas": html = vistaIniciativas(); activa = "iniciativas"; break;
      case "contacto": html = vistaContacto(); activa = "contacto"; break;
      case "": html = vistaPerfil(); activa = "perfil"; break;
      default:
        // Enlaces del índice de un caso (#problema, #datos…): solo desplazan.
        if (document.getElementById("sec-" + ruta[0])) return;
        html = vistaNoEncontrada(); activa = "";
    }
    main.innerHTML = `<div class="pagina ${activa ? "p-" + activa : ""}">${html}</div>`;
    document.querySelectorAll(".pestanas a, .btn-contactar").forEach((a) => a.classList.toggle("activa", a.dataset.ruta === activa));
    const pr = ruta[0] === "proyecto" && (D.proyectos || []).find((x) => x.id === ruta[1]);
    document.title = (pr ? pr.titulo + " · " : "") + D.perfil.nombre + " · " + D.perfil.titular;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    revelar();
    if (activa === "perfil") animarConsola();
    indiceCaso();
  }

  function cabeceraYPie() {
    const p = D.perfil;
    document.getElementById("marca-nombre").textContent = p.nombre.split(" ").slice(0, 2).join(" ");
    document.getElementById("marca-rol").textContent = p.titular;
    document.getElementById("pie").innerHTML = `<div><b>${esc(p.nombre)}</b><span>${esc(p.titular)} · ${esc(p.ciudad)}</span></div>${botonesContacto(false)}<small>© ${new Date().getFullYear()} · Hecho con datos reales y abiertos.</small>`;
  }

  function aviso(txt) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = txt;
    t.classList.add("ver");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(() => t.classList.remove("ver"), 2200);
  }

  function copiar(texto) {
    const ok = () => aviso("Correo copiado: " + texto);
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto).then(ok, () => copiarViejo(texto, ok));
    copiarViejo(texto, ok);
  }
  function copiarViejo(texto, ok) {
    const a = document.createElement("textarea");
    a.value = texto; a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select();
    try { document.execCommand("copy"); ok(); } catch (e) { aviso(texto); }
    a.remove();
  }

  function cerrarMenus(excepto) {
    document.querySelectorAll(".correo-menu").forEach((m) => {
      if (m === excepto) return;
      m.querySelector(".menu").hidden = true;
      m.querySelector("[data-menu-correo]").setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", (e) => {
    const abrir = e.target.closest("[data-menu-correo]");
    if (abrir) {
      const caja = abrir.closest(".correo-menu");
      const menu = caja.querySelector(".menu");
      cerrarMenus(caja);
      menu.hidden = !menu.hidden;
      abrir.setAttribute("aria-expanded", String(!menu.hidden));
      return;
    }
    const cp = e.target.closest("[data-copiar]");
    if (cp) { copiar(cp.dataset.copiar); cerrarMenus(); return; }
    if (!e.target.closest(".menu")) cerrarMenus();
    else if (e.target.closest("a")) cerrarMenus();

    const ir = e.target.closest("[data-ir]");
    if (ir) {
      e.preventDefault();
      const s = document.getElementById("sec-" + ir.dataset.ir);
      if (s) s.scrollIntoView({ behavior: QUIETO ? "auto" : "smooth", block: "start" });
      return;
    }
    const img = e.target.closest("img[data-zoom]");
    if (img) {
      const capa = document.createElement("div");
      capa.className = "zoom";
      capa.innerHTML = `<img src="${img.src}" alt="${esc(img.alt)}"><button type="button" aria-label="Cerrar">×</button>`;
      capa.addEventListener("click", () => capa.remove());
      document.body.appendChild(capa);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { document.querySelectorAll(".zoom").forEach((z) => z.remove()); cerrarMenus(); }
  });

  /* ---------- Tema claro / oscuro ---------- */
  function ponerTema(t) {
    raiz.dataset.tema = t;
    const b = document.getElementById("tema");
    b.innerHTML = t === "claro" ? ico("luna") : ico("sol");
    b.setAttribute("aria-label", t === "claro" ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
    b.title = b.getAttribute("aria-label");
  }
  let guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch (e) { /* sin almacenamiento */ }
  ponerTema(guardado === "claro" ? "claro" : "oscuro");
  document.getElementById("tema").addEventListener("click", () => {
    const t = raiz.dataset.tema === "claro" ? "oscuro" : "claro";
    ponerTema(t);
    try { localStorage.setItem("tema", t); } catch (e) { /* sin almacenamiento */ }
  });

  // Sombra de la barra al bajar.
  window.addEventListener("scroll", () => document.querySelector(".barra").classList.toggle("bajada", window.scrollY > 8), { passive: true });

  window.addEventListener("hashchange", pintar);
  cabeceraYPie();
  pintar();
})();
