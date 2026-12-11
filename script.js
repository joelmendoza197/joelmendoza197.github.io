{
  // Textos de cada enfoque. "completo" une los dos CV; los otros dos son los de cada CV de Canva.
  const VIEWS = {
    completo: {
      role: "Software Engineer · Technical Support",
      about: "Tecnólogo en Análisis de Sistemas Informáticos con experiencia en desarrollo de software y en soporte técnico de aplicaciones. He desarrollado y mantenido funcionalidades con Python, PHP y PostgreSQL, y he diagnosticado y resuelto incidentes de forma remota mediante el análisis de logs, bases de datos y servidores. Esa combinación me da una visión práctica de cómo el software se usa y falla en producción. Me caracterizo por comunicar soluciones técnicas con claridad, dar seguimiento a cada caso hasta su cierre y seguir creciendo en buenas prácticas de ingeniería.",
      first: "software"
    },
    software: {
      role: "Software Engineer",
      about: "Tecnólogo en Análisis de Sistemas Informáticos orientado al desarrollo de software, con una base sólida en soporte y operación de sistemas que me da una visión práctica de cómo el software se usa y falla en producción. Me enfoco en construir soluciones funcionales y mantenibles con Python, PHP y PostgreSQL: análisis de requerimientos, desarrollo, pruebas, depuración y documentación. Me interesa trabajar en equipos donde pueda aportar a la calidad del código, automatizar tareas repetitivas y resolver problemas reales de los usuarios, mientras sigo creciendo en buenas prácticas de ingeniería.",
      first: "software"
    },
    soporte: {
      role: "Technical Support",
      about: "Tecnólogo en Análisis de Sistemas Informáticos con experiencia en Soporte Técnico de primer nivel y soporte de aplicaciones. Me especializo en diagnosticar y resolver incidentes de software de forma remota, mediante el análisis de logs, bases de datos y servidores, priorizando la continuidad del servicio y la satisfacción del usuario. Cuento con conocimientos básicos de hardware y experiencia en gestión de tickets y documentación de procedimientos. Me caracterizo por comunicar soluciones técnicas de forma clara, dar seguimiento a cada caso hasta su cierre y escalar oportunamente las incidencias.",
      first: "soporte"
    }
  };

  const VISIBLE = 6; // viñetas visibles antes de "Ver más"
  const role = document.getElementById("role");
  const about = document.getElementById("about");
  const jobs = document.getElementById("jobs");
  const tabs = document.querySelectorAll(".seg button");

  function setView(name) {
    const v = VIEWS[name] || VIEWS.completo;
    const key = VIEWS[name] ? name : "completo";
    role.style.opacity = about.style.opacity = 0;
    setTimeout(() => {
      role.textContent = v.role;
      about.textContent = v.about;
      role.style.opacity = about.style.opacity = 1;
    }, 120);
    const firstJob = jobs.querySelector(`.job[data-key="${v.first}"]`);
    if (firstJob && jobs.firstElementChild !== firstJob) jobs.prepend(firstJob);
    tabs.forEach(t => t.setAttribute("aria-selected", String(t.dataset.view === key)));
    document.title = "Joel Mendoza · CV · " + v.role;
  }

  // Lista de experiencia plegable
  document.querySelectorAll(".job .bul").forEach(list => {
    const items = [...list.children];
    if (items.length <= VISIBLE) return;
    items.slice(VISIBLE).forEach(li => li.classList.add("hide"));
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "more";
    const label = open => open ? "Ver menos" : `Ver todas las funciones (${items.length})`;
    btn.textContent = label(false);
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      items.slice(VISIBLE).forEach(li => li.classList.toggle("hide", !open));
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = label(open);
    });
    list.after(btn);
  });

  // Enfoque elegido por enlace: tusitio/#software o tusitio/#soporte
  tabs.forEach(t => t.addEventListener("click", () => {
    const name = t.dataset.view;
    if (name === "completo") history.replaceState(null, "", location.pathname + location.search);
    else location.hash = name;
    setView(name);
  }));
  window.addEventListener("hashchange", () => setView(location.hash.slice(1)));
  setView(location.hash.slice(1));

  // Guardar como PDF (usa la impresión del navegador)
  document.getElementById("btnPrint").addEventListener("click", () => {
    try { window.print(); }
    catch (e) { /* la vista previa de Claude bloquea la impresión; funciona en el sitio publicado */ }
  });
}
