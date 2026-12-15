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
// Reemplazar cada "src" por fotos reales (WebP) y ajustar título/alt cuando estén disponibles.
const photo = (src, alt, title, text) => ({ src, alt, title, text });
const FACHADAS = "assets/galeria/fachadas-pintura/";
const ELECTRICOS = "assets/galeria/electricos/"; // solo fotos de iluminación decorativa

const NAVIDAD = "assets/navidad/";

const projectCategories = {
  fachadas: {
    summary: "Lavado y mantenimiento de fachadas, vidrios y estructuras exteriores.",
    items: [
      photo(FACHADAS + "fachada-243.webp", "Dos operarios suspendidos de cuerdas frente a los ventanales de un edificio", "Limpieza de ventanales", "Fachada de edificio comercial."),
      photo("assets/sitio/portada.webp", "Seis operarios suspendidos de cuerdas sobre una gran superficie blanca", "Gran superficie curva", "Equipo de seis personas en cuerdas."),
      photo(FACHADAS + "fachada-209.webp", "Fachada curva de vidrio que refleja el cielo", "Fachada de vidrio", "Edificio con fachada curva."),
      photo(FACHADAS + "fachada-222.webp", "Botas y cuerdas de un operario suspendido sobre la calle junto a un ventanal", "Lavado de ventanales", "Operario suspendido sobre la calle."),
      photo(FACHADAS + "fachada-004.webp", "Operario con casco blanco visto desde arriba mientras baja hacia la avenida", "Descenso por cuerdas", "Fachada sobre avenida."),
      photo("assets/sitio/equipo.webp", "Arnés, guantes y cuerdas de un operario suspendido sobre una calle", "Trabajo suspendido", "Acceso a fachada sin andamios."),
      photo(FACHADAS + "fachada-241.webp", "Operario junto a un aviso vertical en la fachada de un edificio", "Acceso vertical", "Fachada de edificio comercial."),
    ],
  },
  pintura: {
    summary: "Pintura y renovación de muros y fachadas.",
    items: [
      photo(FACHADAS + "fachada-157.webp", "Dos operarios trabajando en un muro interior de gran altura", "Muro interior", "Trabajo en horario nocturno."),
      photo(FACHADAS + "fachada-155.webp", "Dos operarios suspendidos pintando un muro alto", "Pintura de muro alto", "Aplicación desde cuerdas."),
      photo(FACHADAS + "fachada-168.webp", "Muro blanco de gran tamaño con un operario en plataforma elevadora", "Muro exterior", "Trabajo con plataforma elevadora."),
      photo(FACHADAS + "fachada-092.webp", "Operario suspendido sobre un muro exterior", "Fachada exterior", "Intervención puntual sobre muro."),
      photo(FACHADAS + "fachada-156.webp", "Operarios con balde de pintura suspendidos frente a un muro", "Renovación de muro", "Equipo y materiales en altura."),
    ],
  },
  cupulas: {
    summary: "Cúpulas, claraboyas, cubiertas y estructuras altas.",
    items: [
      photo(ELECTRICOS + "electrico-175.webp", "Cubierta de vidrio y estructura metálica vistas desde lo alto", "Cubierta de vidrio", "Estructura de centro comercial."),
      photo(FACHADAS + "fachada-306.webp", "Cubierta translúcida con estructura metálica vista desde abajo", "Cubierta translúcida", "Estructura metálica de gran altura."),
      photo(FACHADAS + "fachada-096.webp", "Claraboya piramidal de vidrio vista desde el interior", "Claraboya", "Vista desde el interior."),
      photo(FACHADAS + "fachada-265.webp", "Cubierta metálica con un sector limpio junto a otro manchado", "Antes y después", "Sector limpio y sector pendiente."),
      photo(FACHADAS + "fachada-018.webp", "Claraboya piramidal de vidrio vista desde arriba", "Claraboya desde arriba", "Acceso por cubierta."),
      photo(FACHADAS + "fachada-200.webp", "Cubierta metálica durante su lavado con cepillo y manguera", "Lavado de cubierta", "Limpieza con cepillo y agua."),
      photo(FACHADAS + "fachada-293.webp", "Operario limpiando una cubierta metálica con cepillo", "Limpieza de cubierta", "Limpieza manual de superficies."),
      photo(FACHADAS + "fachada-204.webp", "Operario en la estructura metálica de un techo alto", "Estructura de techo", "Trabajo en cerchas metálicas."),
    ],
  },
  decoracion: {
    summary: "Árboles, iluminación y escenografía para centros comerciales, empresas y eventos.",
    items: [
      photo(NAVIDAD + "atrio-medallones.webp", "Árbol navideño y medallones luminosos suspendidos en el atrio de un centro comercial", "Atrio con medallones", "Figuras luminosas suspendidas."),
      photo(NAVIDAD + "fachada-esquina-luces.webp", "Edificio esquinero con cortinas de luces doradas y borde azul", "Fachada esquinera", "Cortinas de luz y contorno."),
      photo(NAVIDAD + "claraboya-corona.webp", "Claraboya de un centro comercial con corona navideña y cascadas de luces", "Claraboya decorada", "Corona y cascadas de luz."),
      photo(NAVIDAD + "arbol-atrio.webp", "Árbol navideño de gran formato con esferas rojas y doradas en un centro comercial", "Árbol de atrio", "Esferas rojas y doradas."),
      photo(NAVIDAD + "columnas-simetria.webp", "Columnas altas envueltas en luces en una plazoleta de comidas", "Columnas iluminadas", "Plazoleta de comidas."),
      photo(NAVIDAD + "atrio-balcon.webp", "Medallones y estrellas luminosas suspendidos vistos desde el balcón", "Decoración suspendida", "Vista desde el segundo nivel."),
      photo(NAVIDAD + "columnas-luz.webp", "Columnas de gran altura cubiertas de luces blancas", "Luces en columnas", "Iluminación interior en altura."),
      photo(NAVIDAD + "arbol-iluminado-noche.webp", "Árbol navideño gigante iluminado al anochecer", "Árbol gigante", "Montaje exterior iluminado."),
      photo(NAVIDAD + "edificio-cortinas.webp", "Edificio comercial con cortinas de luces verticales", "Cortinas de luz", "Iluminación de fachada."),
      photo(NAVIDAD + "oso-baston.webp", "Escenografía con oso gigante, bastón de caramelo y muñecos de nieve", "Escenografía interior", "Punto de fotos para visitantes."),
      photo(NAVIDAD + "fachada-curva.webp", "Fachada curva con cortina de luces", "Fachada iluminada", "Luces en bordes y ventanas."),
      photo(NAVIDAD + "arbol-rojo-interior.webp", "Árbol navideño con flores rojas en un centro comercial", "Árbol interior", "Decoración de atrio."),
      photo(NAVIDAD + "figuras-luminosas.webp", "Bastón de caramelo y regalo gigantes hechos con luces", "Figuras luminosas", "Motivos de gran formato."),
      photo(NAVIDAD + "centro-comercial-noche.webp", "Centro comercial iluminado de noche", "Centro comercial", "Iluminación de accesos."),
      photo(NAVIDAD + "atrio-arco.webp", "Atrio con arco decorativo y árboles nevados", "Atrio decorado", "Arco y árboles nevados."),
      photo(ELECTRICOS + "electrico-008.webp", "Salón con esferas y cortinas de luces", "Evento corporativo", "Ambientación de salón."),
    ],
  },
};

const INITIAL_VISIBLE = 6;

const projectButtons = Array.from(document.querySelectorAll("[data-project-filter]"));
const projectGrid = document.querySelector("[data-project-grid]");
const projectSummary = document.querySelector("[data-project-summary]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
let activeProjectList = [];
let activeProjectIndex = 0;
let lightboxTrigger = null;
let currentCategory = "fachadas";

const projectMore = document.querySelector("[data-project-more]");
let visibleCount = INITIAL_VISIBLE;

const renderProjects = (categoryKey, keepCount) => {
  const category = projectCategories[categoryKey];
  if (!category || !projectGrid || !projectSummary) return;

  if (!keepCount) visibleCount = INITIAL_VISIBLE;
  currentCategory = categoryKey;
  activeProjectList = category.items.slice(0, visibleCount);
  activeProjectIndex = 0;
  projectSummary.textContent = category.summary;
  projectGrid.replaceChildren();

  projectButtons.forEach((button) => {
    const isActive = button.dataset.projectFilter === categoryKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
    if (isActive) projectGrid.setAttribute("aria-labelledby", button.id);
  });

  activeProjectList.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.setAttribute("aria-label", `Ampliar imagen: ${item.title}`);

     const frame = document.createElement("div");
    frame.className = "media-frame";
    const img = document.createElement("img");
    const thumb = "assets/galeria/thumbs/" + item.src.split("/").pop();
    img.src = thumb;
    if (!lowPower) img.srcset = `${thumb} 400w, ${item.src} 900w`; // en gama baja basta la miniatura
    img.sizes = "(min-width:921px) 55vw, 80vw";
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 400;
    img.height = 300;
    frame.appendChild(img);

    const content = document.createElement("div");
    content.className = "project-card-content";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    content.append(title, text);

    trigger.append(frame, content);
    trigger.addEventListener("click", () => openLightbox(index, trigger));
    card.appendChild(trigger);
    projectGrid.appendChild(card);
  });

if (projectMore) {
  const hayMasFotos = category.items.length > visibleCount;
  const seAmplioGaleria = visibleCount > INITIAL_VISIBLE;

  projectMore.hidden = !hayMasFotos;
  projectMore.setAttribute("aria-expanded", String(seAmplioGaleria));
  projectMore.setAttribute("aria-controls", "project-panel");
}
};

projectMore?.addEventListener("click", () => {
  visibleCount = Math.min(projectCategories[currentCategory].items.length, visibleCount + 6);
  renderProjects(currentCategory, true);
});

projectButtons.forEach((button, i) => {
  button.id = `tab-${button.dataset.projectFilter}`;
  button.setAttribute("aria-controls", "project-panel");
  button.addEventListener("click", () => renderProjects(button.dataset.projectFilter));
  button.addEventListener("keydown", (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    let next = null;
    if (event.key in keys) next = (i + keys[event.key] + projectButtons.length) % projectButtons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = projectButtons.length - 1;
    if (next === null) return;
    event.preventDefault();
    renderProjects(projectButtons[next].dataset.projectFilter);
    projectButtons[next].focus();
  });
});
if (projectGrid) projectGrid.id = "project-panel";

const showLightboxItem = (index) => {
  const item = activeProjectList[index];
  if (!item || !lightboxImage) return;
  activeProjectIndex = index;
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  if (lightboxCaption) lightboxCaption.textContent = item.title;
};

const openLightbox = (index, trigger) => {
  if (!lightbox) return;
  lightboxTrigger = trigger || document.activeElement;
  showLightboxItem(index);
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lightboxClose?.focus();
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  if (lightboxTrigger instanceof HTMLElement) lightboxTrigger.focus();
  lightboxTrigger = null;
};

const moveLightbox = (direction) => {
  if (!activeProjectList.length) return;
  showLightboxItem((activeProjectIndex + direction + activeProjectList.length) % activeProjectList.length);
};

lightboxClose?.addEventListener("click", closeLightbox);
document.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => moveLightbox(-1));
document.querySelector("[data-lightbox-next]")?.addEventListener("click", () => moveLightbox(1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox?.getAttribute("aria-hidden") !== "false") return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
  if (event.key === "Tab") {
    const focusable = Array.from(lightbox.querySelectorAll("button"));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

renderProjects("fachadas");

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
/* Navidad: ampliar fotos sin alterar la galería de proyectos */
;(() => {
  function iniciarGaleriaNavidad() {
    const fotos = document.querySelectorAll(
      "#navidad .holiday-gallery .media-frame img, [data-zoom] .media-frame img"
    );

    if (!fotos.length || document.getElementById("sea-holiday-dialog")) {
      return;
    }

    const ventana = document.createElement("dialog");

    if (typeof ventana.showModal !== "function") {
      return;
    }

    ventana.id = "sea-holiday-dialog";
    ventana.setAttribute("aria-label", "Imagen navideña ampliada");

    const cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.className = "sea-holiday-close";
    cerrar.textContent = "×";
    cerrar.setAttribute("aria-label", "Cerrar imagen");

    const imagenGrande = document.createElement("img");
    imagenGrande.className = "sea-holiday-large";
    imagenGrande.decoding = "async";

    ventana.append(cerrar, imagenGrande);
    document.body.append(ventana);

    let botonOrigen = null;
    let overflowHtmlAnterior = "";
    let overflowBodyAnterior = "";

    fotos.forEach((foto) => {
      if (foto.closest("button, a")) {
        return;
      }

      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "sea-holiday-trigger";
      boton.setAttribute(
        "aria-label",
        `Ampliar imagen: ${foto.alt || "Decoración navideña"}`
      );
      boton.setAttribute("aria-haspopup", "dialog");
      boton.setAttribute("aria-controls", ventana.id);

      foto.before(boton);
      boton.append(foto);

      boton.addEventListener("click", () => {
        if (ventana.open) {
          return;
        }

        const original = foto.dataset.full;

        imagenGrande.srcset = original
          ? ""
          : (foto.getAttribute("srcset") || "");

        imagenGrande.sizes = "90vw";
        imagenGrande.src =
          original || foto.getAttribute("src") || foto.currentSrc;
        imagenGrande.alt = foto.alt || "Decoración navideña";

        botonOrigen = boton;
        overflowHtmlAnterior = document.documentElement.style.overflow;
        overflowBodyAnterior = document.body.style.overflow;

        ventana.showModal();

        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";

        cerrar.focus();
      });
    });

    cerrar.addEventListener("click", () => {
      ventana.close();
    });

    ventana.addEventListener("click", (evento) => {
      if (evento.target !== ventana) {
        return;
      }

      const limites = ventana.getBoundingClientRect();

      if (
        evento.clientX < limites.left ||
        evento.clientX > limites.right ||
        evento.clientY < limites.top ||
        evento.clientY > limites.bottom
      ) {
        ventana.close();
      }
    });

    ventana.addEventListener("close", () => {
      document.documentElement.style.overflow = overflowHtmlAnterior;
      document.body.style.overflow = overflowBodyAnterior;

      if (botonOrigen) {
        botonOrigen.focus({ preventScroll: true });
      }

      botonOrigen = null;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarGaleriaNavidad, {
      once: true
    });
  } else {
    iniciarGaleriaNavidad();
  }
})();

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
  const names = ["alto-lavado", "alto-pintura", "alto-cupulas", "alto-navidad", "hero-descenso"];
  const select = form.elements["servicio"];
  const sync = () => {
    const name = names[select.selectedIndex] || names[4];
    if (quotePhoto.src.endsWith(`/${name}.webp`)) return;
    quotePhoto.removeAttribute("srcset");
    quotePhoto.src = `assets/sitio/${name}.webp`;
    quotePhoto.alt = `Trabajo de S.E.A.: ${select.value.toLowerCase()}`;
  };
  select.addEventListener("change", sync);
  document.querySelectorAll("[data-service]").forEach((link) => link.addEventListener("click", () => setTimeout(sync)));
  sync();
}
