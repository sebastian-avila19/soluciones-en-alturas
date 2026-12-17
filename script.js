const WHATSAPP_NUMBER = "573163851310";
const CONTACT_EMAIL = "solucionesenalturasessas@gmail.com";
// Analítica: reemplazar por el ID real de GA4 (formato G-XXXXXXXXXX). Mientras diga [COMPLETAR] no se carga nada.
const GA4_ID = "[COMPLETAR]";

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lowPower = reducedMotion || navigator.connection?.saveData || (navigator.deviceMemory || 8) <= 2;

const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/* ---------- Analítica (GA4 opcional) ---------- */
const analyticsEnabled = Boolean(GA4_ID) && !GA4_ID.includes("COMPLETAR");
window.dataLayer = window.dataLayer || [];
window.gtag = function gtag() {
  window.dataLayer.push(arguments);
};

// GA4 solo se carga si hay ID real y la persona acepta el aviso. Al activarlo, actualizar cookies.html.
const loadAnalytics = () => {
  if (!analyticsEnabled || window.__gaLoaded) return;
  window.__gaLoaded = true;
  const gaScript = document.createElement("script");
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(gaScript);
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID);
};
if (analyticsEnabled) {
  const choice = localStorage.getItem("sea-cookies");
  if (choice === "si") loadAnalytics();
  else if (!choice) {
    const notice = document.createElement("div");
    notice.className = "cookie-notice";
    notice.setAttribute("role", "region");
    notice.setAttribute("aria-label", "Aviso de cookies");
    notice.innerHTML = '<p>¿Nos permite usar cookies para medir las visitas? <a href="cookies.html">Más información</a></p><button class="button" type="button" data-choice="no">Rechazar</button><button class="button" type="button" data-choice="si">Aceptar</button>';
    notice.addEventListener("click", (event) => {
      const answer = event.target.dataset?.choice;
      if (!answer) return;
      localStorage.setItem("sea-cookies", answer);
      notice.remove();
      if (answer === "si") loadAnalytics();
    });
    document.body.append(notice);
  }
}

const trackEvent = (name, params = {}) => {
  if (window.__gaLoaded) window.gtag("event", name, params);
};

document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest('a[href^="https://wa.me/"]') : null;
  if (!link) return;
  trackEvent("whatsapp_click", {
    location: link.hasAttribute("data-wa-float") ? "floating_button" : "page_link",
  });
});

/* ---------- Encabezado y menú ---------- */
if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function actualizarMenuPrincipal(abierto) {
  const estaAbierto = Boolean(abierto && siteNav);

  siteNav?.classList.toggle("is-open", estaAbierto);
  menuToggle?.setAttribute("aria-expanded", String(estaAbierto));
  menuToggle?.setAttribute(
    "aria-label",
    estaAbierto ? "Cerrar menú principal" : "Abrir menú principal"
  );
}

// Sincronizar el estado inicial.
actualizarMenuPrincipal(siteNav?.classList.contains("is-open"));

menuToggle?.addEventListener("click", () => {
  actualizarMenuPrincipal(!siteNav?.classList.contains("is-open"));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    actualizarMenuPrincipal(false);
  });
});

document.addEventListener("keydown", (evento) => {
  if (
    evento.key === "Escape" &&
    siteNav?.classList.contains("is-open")
  ) {
    actualizarMenuPrincipal(false);
    menuToggle?.focus();
  }
});

/* ---------- Galería de proyectos ---------- */
// Las fotos y sus textos salen de tools/galeria.json; tools/build-servicios.py genera galeria.js.
const prepararFotos = (raiz) => {
  raiz.querySelectorAll(".media-frame > img").forEach((foto) => {
    if (foto.closest("a, button")) return;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "foto-boton";
    boton.setAttribute("aria-label", `Ampliar: ${foto.alt}`);
    boton.setAttribute("aria-haspopup", "dialog");
    foto.before(boton);
    boton.append(foto);
  });
};

const galeria = window.SEA_GALERIA || [];
const projectButtons = Array.from(document.querySelectorAll("[data-project-filter]"));
const projectGrid = document.querySelector("[data-project-grid]");
const projectSummary = document.querySelector("[data-project-summary]");

const renderProjects = (id) => {
  const tema = galeria.find((t) => t.id === id);
  if (!tema || !projectGrid) return;

  projectButtons.forEach((boton) => {
    const activo = boton.dataset.projectFilter === id;
    boton.classList.toggle("is-active", activo);
    boton.setAttribute("aria-selected", String(activo));
    boton.tabIndex = activo ? 0 : -1;
    if (activo) projectGrid.setAttribute("aria-labelledby", boton.id);
  });
  if (projectSummary) projectSummary.textContent = tema.resumen;
  const nota = document.querySelector("[data-project-note]");
  if (nota) {
    nota.textContent = tema.nota;
    nota.hidden = !tema.nota;
  }

  const lista = document.createElement("ul");
  lista.className = "muro";
  tema.fotos.forEach(([archivo, texto, ancho, alto, anchoMini], i) => {
    const base = `assets/trabajos/${archivo}`;
    const item = document.createElement("li");
    const marco = document.createElement("div");
    marco.className = "media-frame";
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = texto;
    img.width = ancho;
    img.height = alto;
    img.dataset.full = `${base}.webp`;
    if (!lowPower) {
      img.sizes = i ? "(min-width:921px) 25vw, 50vw" : "(min-width:921px) 50vw, 100vw";
      img.srcset = `${base}-m.webp ${anchoMini}w, ${base}.webp ${ancho}w`;
    }
    img.src = `${base}-m.webp`;
    marco.append(img);
    item.append(marco);
    lista.append(item);
  });
  projectGrid.replaceChildren(lista);
  prepararFotos(lista);
  const mas = projectGrid.parentElement.querySelector("[data-ver-mas]");
  if (mas) {
    mas.hidden = tema.fotos.length <= 9;
    mas.textContent = `Ver las ${tema.fotos.length} fotos`;
  }
};

if (projectGrid) projectGrid.id = "project-panel";
projectButtons.forEach((boton, i) => {
  boton.id = `tab-${boton.dataset.projectFilter}`;
  boton.setAttribute("aria-controls", "project-panel");
  boton.addEventListener("click", () => {
    renderProjects(boton.dataset.projectFilter);
    const fila = boton.parentElement;
    fila.scrollTo({ left: boton.offsetLeft - fila.offsetLeft - 20, behavior: "smooth" });
  });
  boton.addEventListener("keydown", (evento) => {
    const n = projectButtons.length;
    const destino = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    projectButtons[destino].click();
    projectButtons[destino].focus();
  });
});

renderProjects("fachadas");

document.querySelectorAll("[data-ver-mas]").forEach((boton) => {
  boton.addEventListener("click", () => {
    const muro = boton.closest(".galeria").querySelector(".muro");
    muro.classList.add("is-open");
    boton.hidden = true;
    muro.children[9]?.querySelector("button")?.focus({ preventScroll: true });
    document.dispatchEvent(new Event("sea:alto")); // movimiento.js vuelve a medir la página
  });
});

/* Visor: una sola ventana para todas las fotos del sitio, con anterior y siguiente. */
{
  document.querySelectorAll("[data-zoom]").forEach(prepararFotos);
  const visor = document.createElement("dialog");
  if (typeof visor.showModal === "function") {
    visor.className = "visor";
    visor.setAttribute("aria-label", "Foto ampliada");
    visor.innerHTML =
      '<button type="button" class="visor-cerrar" aria-label="Cerrar">×</button>' +
      '<button type="button" class="visor-paso" data-paso="-1" aria-label="Foto anterior">‹</button>' +
      '<figure><img alt="" /><figcaption aria-live="polite"><span></span><b></b></figcaption></figure>' +
      '<button type="button" class="visor-paso" data-paso="1" aria-label="Foto siguiente">›</button>';
    document.body.append(visor);
    const imagen = visor.querySelector("img");
    let fotos = [];
    let actual = 0;
    let origen = null;

    const mostrar = (n) => {
      actual = (n + fotos.length) % fotos.length;
      const foto = fotos[actual];
      imagen.src = foto.dataset.full || foto.getAttribute("src");
      imagen.alt = foto.alt;
      visor.querySelector("span").textContent = foto.alt;
      visor.querySelector("b").textContent = `${actual + 1} / ${fotos.length}`;
    };

    document.addEventListener("click", (evento) => {
      const boton = evento.target.closest?.(".foto-boton");
      if (!boton) return;
      origen = boton;
      fotos = Array.from(boton.closest("[data-zoom]").querySelectorAll(".foto-boton img"));
      mostrar(fotos.indexOf(boton.querySelector("img")));
      visor.querySelectorAll(".visor-paso").forEach((p) => (p.hidden = fotos.length < 2));
      visor.showModal();
      document.documentElement.classList.add("visor-abierto");
    });
    visor.addEventListener("click", (evento) => {
      const paso = evento.target.closest("[data-paso]");
      if (paso) mostrar(actual + Number(paso.dataset.paso));
      else if (evento.target !== imagen) visor.close();
    });
    visor.addEventListener("keydown", (evento) => {
      if (evento.key === "ArrowLeft") mostrar(actual - 1);
      if (evento.key === "ArrowRight") mostrar(actual + 1);
    });
    let inicioX = null;
    visor.addEventListener("touchstart", (e) => { inicioX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    visor.addEventListener("touchend", (e) => {
      if (inicioX === null) return;
      const d = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(d) > 45) mostrar(actual + (d < 0 ? 1 : -1));
      inicioX = null;
    });
    visor.addEventListener("close", () => {
      document.documentElement.classList.remove("visor-abierto");
      imagen.removeAttribute("src");
      origen?.focus({ preventScroll: true });
    });
  }
}

/* ---------- Preguntas frecuentes ---------- */
const faqItems = Array.from(document.querySelectorAll("[data-faq-list] details"));
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ---------- Botón flotante de WhatsApp: mensaje según la sección visible ---------- */
const waFloat = document.querySelector("[data-wa-float]");
if (waFloat) {
  const messages = {
    servicio: "Hola S.E.A., quiero cotizar un servicio en alturas.",
    navidad: "Hola S.E.A., quiero cotizar un proyecto de decoración navideña.",
    general: document.body.dataset.waMessage || "Hola S.E.A., quiero información sobre sus servicios.",
  };
  const sectionTopics = document.body.dataset.waMessage ? {} : { inicio: "servicio", servicios: "servicio", "proyecto-destacado": "navidad" };

  const setTopic = (topic) => {
    waFloat.href = whatsappUrl(messages[topic] || messages.general);
  };
  setTopic("general");

  if ("IntersectionObserver" in window) {
    const topicObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setTopic(sectionTopics[entry.target.id] || "general");
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => topicObserver.observe(section));

    // No tapar los botones del formulario
    const contact = document.querySelector("#contacto-formulario");
    const actionBar = document.querySelector("[data-action-bar]");
    if (contact) {
      new IntersectionObserver(([entry]) => {
        waFloat.classList.toggle("is-tucked", entry.isIntersecting);
        actionBar?.classList.toggle("is-tucked", entry.isIntersecting);
      }).observe(contact);
    }
  }

  // Entrada suave tras la primera carga (respeta prefers-reduced-motion vía CSS).
  requestAnimationFrame(() => waFloat.classList.add("is-visible"));
}

/* ---------- Formulario ---------- */
const form = document.querySelector("[data-contact-form]");
const formFeedback = document.querySelector("[data-form-feedback]");
const whatsappFormButton = document.querySelector("[data-form-whatsapp]");

const setFeedback = (message, state) => {
  if (!formFeedback) return;
  formFeedback.textContent = message;
  formFeedback.dataset.state = state || "";
};

const validators = {
  nombre: (value) => (value.trim().length >= 2 ? "" : "Indique su nombre o el de la empresa."),
  telefono: (value) => (value.replace(/\D/g, "").length >= 7 ? "" : "Indique un teléfono válido de al menos 7 dígitos."),
};

const validateForm = () => {
  if (!form) return false;
  const data = new FormData(form);
  let firstInvalid = null;
  let valid = true;

  const setError = (name, message) => {
    const field = form.elements[name];
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (errorEl) errorEl.textContent = message;
    field?.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) {
      valid = false;
      firstInvalid = firstInvalid || field;
    }
  };

  Object.entries(validators).forEach(([name, check]) => setError(name, check(String(data.get(name) || ""))));
  setError("consentimiento", data.get("consentimiento") ? "" : "Debe autorizar el tratamiento de datos para continuar.");
  setError("terminos", data.get("terminos") ? "" : "Debe aceptar los términos y condiciones para continuar.");

  firstInvalid?.focus();
  return valid;
};

/* Registro de aceptación: viaja dentro de la solicitud para poder probar cuándo y qué aceptó la persona.
   Al cambiar un documento legal, actualizar LEGAL_VERSION. */
const LEGAL_VERSION = "2026-12-15";
const acceptedAt = {};
const bogotaTime = (date) =>
  `${date.toLocaleString("sv-SE", { timeZone: "America/Bogota" })} (hora de Colombia)`;
["consentimiento", "terminos"].forEach((name) =>
  form?.elements[name]?.addEventListener("change", (event) => {
    acceptedAt[name] = event.target.checked ? new Date() : null;
  }),
);
const acceptanceRecord = () => [
  `Autorizó el tratamiento de datos: ${bogotaTime(acceptedAt.consentimiento || new Date())}`,
  `Aceptó los términos y condiciones: ${bogotaTime(acceptedAt.terminos || new Date())}`,
  `Versión de los documentos: ${LEGAL_VERSION}`,
];

const buildFormMessage = () => {
  const data = new FormData(form);
  return [
    `Hola S.E.A., quiero cotizar: ${data.get("servicio") || "un servicio"}.`,
    `Nombre o empresa: ${data.get("nombre")}`,
    `Teléfono: ${data.get("telefono")}`,
    `Inmueble: ${data.get("inmueble") || ""}`,
    `Pisos: ${(data.get("pisos") || "").trim()}`,
    `Detalles: ${(data.get("mensaje") || "").trim()}`,
  ].filter((line) => !/: (null|undefined)?$/.test(line)).concat("", acceptanceRecord()).join("\n");
};

form?.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.getAttribute("aria-invalid")) return;
  const errorEl = form.querySelector(`[data-error-for="${target.getAttribute("name")}"]`);
  if (errorEl) errorEl.textContent = "";
  target.setAttribute("aria-invalid", "false");
});

// Sin endpoint, el botón principal envía por WhatsApp; con endpoint, por correo automático.
const formEndpoint = form?.dataset.endpoint || "";
const emailFormButton = document.querySelector("[data-form-email]");
if (formEndpoint) {
  const submit = form.querySelector("[data-submit]");
  if (submit) submit.textContent = "Enviar solicitud";
  if (emailFormButton) emailFormButton.hidden = true;
  if (whatsappFormButton) whatsappFormButton.hidden = false;
}

emailFormButton?.addEventListener("click", () => {
  if (!validateForm()) {
    setFeedback("Revise los campos marcados.", "error");
    return;
  }
  trackEvent("form_submit", { method: "mailto" });
  const subject = `Solicitud de cotización: ${form.elements["servicio"].value}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildFormMessage().replace(/\n/g, "\r\n"))}`;
  setFeedback(`Abrimos su correo con la solicitud lista para enviar. Si no se abre, escríbanos a ${CONTACT_EMAIL}.`, "success");
});

const sendByWhatsApp = () => {
  if (!validateForm()) {
    setFeedback("Revise los campos marcados.", "error");
    return;
  }
  trackEvent("form_submit", { method: "whatsapp" });
  window.open(whatsappUrl(buildFormMessage()), "_blank", "noopener,noreferrer");
  setFeedback("Abrimos WhatsApp con su solicitud. Solo falta presionar enviar.", "success");
};
whatsappFormButton?.addEventListener("click", sendByWhatsApp);

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!formEndpoint) {
    if (!form.elements["empresa_web"]?.value) sendByWhatsApp();
    return;
  }
  if (!validateForm()) {
    setFeedback("Revise los campos marcados.", "error");
    return;
  }

  if (form.elements["empresa_web"]?.value) return; // honeypot: bots

  const submitButton = form.querySelector('button[type="submit"]');
  const fallbackToWhatsApp = (reason) => {
    setFeedback(`${reason} Abrimos WhatsApp para que no pierda su solicitud.`, "error");
    window.open(whatsappUrl(buildFormMessage()), "_blank", "noopener,noreferrer");
  };

  submitButton?.setAttribute("disabled", "");
  submitButton?.setAttribute("aria-busy", "true");
  setFeedback("Enviando solicitud…", "pending");

  try {
    const body = new FormData(form);
    body.append("registro_aceptacion", acceptanceRecord().join(" | "));
    const response = await fetch(formEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    trackEvent("form_submit", { method: "email" });
    form.reset();
    setFeedback("Gracias. Recibimos su solicitud. Respondemos en horario laboral.", "success");
  } catch (error) {
    fallbackToWhatsApp("No pudimos enviar el formulario.");
  } finally {
    submitButton?.removeAttribute("disabled");
    submitButton?.removeAttribute("aria-busy");
  }
});

document.querySelector("[data-current-year]")?.append(String(new Date().getFullYear()));

// Preselecciona el servicio al pulsar "Cotizar este servicio"
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = form?.elements["servicio"];
    if (!select) return;
    const option = Array.from(select.options).find((o) => o.value === link.dataset.service || o.textContent.trim() === link.dataset.service);
    if (option) select.value = option.value;
  });
});

// Resalta el enlace activo del menú según la sección visible
const navLinks = Array.from(document.querySelectorAll("#site-nav a[href^='#']"));
if ("IntersectionObserver" in window && navLinks.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute("href") === `#${entry.target.id}`;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const t = document.querySelector(a.getAttribute("href")); if (t) navObserver.observe(t); });
}

// Preselección por URL (?servicio=...) desde las páginas de servicio
{
  const wanted = new URLSearchParams(location.search).get("servicio");
  const select = form?.elements["servicio"];
  if (wanted && select) {
    const option = Array.from(select.options).find((o) => o.textContent.trim() === wanted);
    if (option) select.value = option.value;
  }
}

// Mensaje de temporada: de septiembre a noviembre, la Navidad del año; después, la siguiente.
{
  const title = document.querySelector("[data-season-title]");
  if (title) {
    const now = new Date();
    const month = now.getMonth();
    title.textContent = month >= 8 && month <= 10
      ? "Aún está a tiempo de decorar esta Navidad"
      : `Reserve la decoración para la Navidad ${now.getFullYear() + (month === 11 ? 1 : 0)}`;
  }
}

// Puntos interactivos sobre la foto de seguridad
document.querySelectorAll("[data-gear]").forEach((gear) => {
  const title = gear.querySelector("[data-gear-title]");
  const text = gear.querySelector("[data-gear-text]");
  const spots = Array.from(gear.querySelectorAll("button"));
  const show = (spot) => {
    spots.forEach((s) => s.setAttribute("aria-pressed", String(s === spot)));
    title.textContent = spot.getAttribute("aria-label");
    text.textContent = spot.dataset.text;
  };
  spots.forEach((spot) => {
    spot.addEventListener("click", () => show(spot));
    spot.addEventListener("pointerenter", () => show(spot));
    spot.addEventListener("focus", () => show(spot));
  });
});

/* ---------- Movimiento (GSAP) ----------
   La clase "gs" la pone index.html solo en equipos con memoria suficiente, sin ahorro de datos
   y sin movimiento reducido. Si GSAP no carga, se quita y la página queda completa pero quieta. */
const root = document.documentElement;
if (root.classList.contains("gs")) {
  const still = () => root.classList.replace("gs", "is-lite");
  const load = (src) => new Promise((ok, no) => {
    const tag = document.createElement("script");
    Object.assign(tag, { src, async: false, onload: ok, onerror: no });
    document.head.append(tag);
  });
  Promise.all(["assets/vendor/gsap.min.js", "assets/vendor/ScrollTrigger.min.js", "assets/vendor/SplitText.min.js", "movimiento.js"].map(load)).catch(still);
} else root.classList.add("is-lite");
document.querySelectorAll(".faq-list details").forEach((d) => d.addEventListener("toggle", () => document.dispatchEvent(new Event("sea:alto"))));

const setHeaderHeight = () => document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
if (header) {
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);
}

// El botón flotante no tapa las escenas que ya traen su propio botón de cotizar
const floatButton = document.querySelector(".wa-float");
if (floatButton && "IntersectionObserver" in window) {
  const scenes = new Set();
  const sceneObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => scenes[entry.isIntersecting ? "add" : "delete"](entry.target));
    floatButton.classList.toggle("is-scene", scenes.size > 0);
  }, { rootMargin: "-60% 0px -10% 0px" });
  document.querySelectorAll(".hero, .panels, [data-build], .footer-word").forEach((el) => sceneObserver.observe(el));
}

// Cotización: la foto corresponde al servicio elegido
const quotePhoto = document.querySelector("[data-quote-photo]");
if (quotePhoto && form) {
  const names = ["alto-lavado", "alto-pintura", "alto-cupulas", "alto-navidad", "alto-energia", "hero-descenso"];
  const select = form.elements["servicio"];
  const sync = () => {
    const name = names[select.selectedIndex] || "hero-descenso";
    if (quotePhoto.src.endsWith(`/${name}.webp`)) return;
    quotePhoto.removeAttribute("srcset");
    quotePhoto.src = `assets/sitio/${name}.webp`;
    quotePhoto.alt = `Trabajo de S.E.A.: ${select.value.toLowerCase()}`;
  };
  select.addEventListener("change", sync);
  document.querySelectorAll("[data-service]").forEach((link) => link.addEventListener("click", () => setTimeout(sync)));
  sync();
}
