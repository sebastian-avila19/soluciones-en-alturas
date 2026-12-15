/* Movimiento de la página con GSAP 3.15 (https://gsap.com/standard-license).
   script.js lo carga solo si el equipo lo aguanta; sin él, la página queda completa y quieta. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => gsap.utils.toArray(s, c);
  const top = () => $("[data-header]").offsetHeight;

  /* ---------- Portada: la avenida viva y la caída ---------- */
  const hero = $("[data-fall]");
  if (hero) {
    const letters = $$(".hero-word i", hero);
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(".street-move", { scale: 1.7, duration: 2.2 }, 0)
      .from(".ledge-move", { scale: 1.5, yPercent: 26, duration: 1.9 }, 0)
      .set(".hero-word", { visibility: "visible" }, 0)
      .from(letters, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.5, stagger: 0.09, ease: "power2.inOut" }, 0.45)
      .from(".hero-lead", { yPercent: 60, autoAlpha: 0, duration: 0.8 }, 0.9)
      .from(".hero-panel>*", { y: 34, autoAlpha: 0, duration: 0.9, stagger: 0.12, clearProps: "all" }, 0.8);

    // Tráfico: los carros de cada carril van a la misma velocidad y nunca se alcanzan
    const traffic = $$(".lane", hero).map((lane) => {
      const cars = $$(".car", lane);
      const time = Number(lane.dataset.time);
      return cars.map((car, i) => gsap.fromTo(car, { xPercent: -16 }, { xPercent: 102, duration: time, ease: "none", repeat: -1 }).progress((i / cars.length + Number(lane.dataset.from)) % 1));
    }).flat();
    // Vaivén suave de quien cuelga de una cuerda
    const sway = gsap.to(".ledge-sway", { rotation: 0.5, x: 7, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    ScrollTrigger.create({ trigger: hero, start: "top bottom", end: "bottom top", onToggle: (st) => [...traffic, sway].forEach((t) => t.paused(!st.isActive)) });

    // En pantallas anchas el recuadro vive dentro de la escena fija y se aparta al bajar
    const panel = $(".hero-panel", hero);
    gsap.matchMedia().add("(min-width:641px) and (min-height:561px)", () => {
      $(".hero-pin", hero).append(panel);
      gsap.fromTo(panel, { x: 0 }, { x: () => panel.offsetWidth + 20, ease: "power1.in", immediateRender: false, scrollTrigger: { trigger: ".hero-track", start: () => `top ${top()}px`, end: () => `+=${innerHeight * 0.5}`, scrub: 0.5, invalidateOnRefresh: true } });
      return () => hero.append(panel);
    });

    // Al bajar, la cámara cae hacia la calle
    gsap.set(".hero-second .clip>span", { yPercent: 130 });
    gsap.set(".hero-second", { visibility: "visible" });
    gsap.timeline({ scrollTrigger: { trigger: ".hero-track", start: () => `top ${top()}px`, end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true } })
      .to(".street-fall", { scale: 2.25, ease: "power1.in", duration: 1 }, 0)
      .to(".ledge-fall", { scale: 1.24, yPercent: 4, ease: "none", duration: 1 }, 0)
      .to(".hero-shade", { opacity: 0.62, ease: "none", duration: 0.4 }, 0.4)
      .to(".hero-second .clip>span", { yPercent: 0, stagger: 0.09, duration: 0.3, ease: "power3.out" }, 0.48)
      .to({}, { duration: 0.12 });

    // La escena se inclina con el cursor
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      const sx = gsap.quickTo(".street-tilt", "x", { duration: 0.9, ease: "power3" }), sy = gsap.quickTo(".street-tilt", "y", { duration: 0.9, ease: "power3" });
      const lx = gsap.quickTo(".ledge-tilt", "x", { duration: 0.6, ease: "power3" }), ly = gsap.quickTo(".ledge-tilt", "y", { duration: 0.6, ease: "power3" });
      hero.addEventListener("pointermove", (e) => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        sx(x * 26); sy(y * 18); lx(x * -30); ly(y * -14);
      }, { passive: true });
    }
  }

  /* ---------- Títulos: suben por líneas ---------- */
  document.fonts.ready.then(() => {
    $$("main h2").filter((h) => !h.closest("[data-build]")).forEach((h) => {
      SplitText.create(h, {
        type: "lines", mask: "lines", linesClass: "ln", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } }),
      });
    });
    ScrollTrigger.refresh();
  });

  /* ---------- Servicios: las cuatro franjas se descuelgan ---------- */
  if ($(".panels")) {
    gsap.from(".panel", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, stagger: 0.12, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: ".panels", start: "top 78%", once: true } });
    $$(".panel>img").forEach((img) => gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
  }

  /* ---------- Cubierta: se destapa desde el lado limpio ---------- */
  if ($(".result-photo")) {
    gsap.timeline({ scrollTrigger: { trigger: ".result-photo", start: "top 70%", once: true } })
      .from(".result-photo img", { clipPath: "inset(0% 100% 0% 0%)", scale: 1.15, duration: 1.3, ease: "expo.inOut" })
      .from(".result-tag", { yPercent: 110, duration: 0.6, stagger: 0.12, ease: "back.out(1.6)" }, "-=.35");
  }

  /* ---------- Árbol: tres fotos alineadas que suben una sobre otra ---------- */
  const build = $("[data-build]");
  if (build) {
    const steps = $$(".build-steps li", build);
    const frames = steps.map((li) => $(".media-frame", li));
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: build, start: () => `top ${top()}px`, end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
      onUpdate() { const t = tl.time(), on = t > 2.1 ? 2 : t > 0.9 ? 1 : 0; steps.forEach((li, i) => li.classList.toggle("is-on", i === on)); },
    });
    steps[0].classList.add("is-on");
    tl.fromTo(frames[1], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 }, 0.4)
      .fromTo(frames[2], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 }, 1.6)
      .to({}, { duration: 0.35 });
  }

  /* ---------- Navidad: cada foto se enciende al llegar ---------- */
  $$(".wall-row img").forEach((img, i) => {
    gsap.timeline({ scrollTrigger: { trigger: img.closest("li"), start: "top 80%", once: true }, delay: (i % 3) * 0.16 })
      .fromTo(img, { filter: "brightness(.12) saturate(.4)" }, { filter: "brightness(1.25) saturate(1.2)", duration: 0.07 })
      .to(img, { filter: "brightness(.2) saturate(.5)", duration: 0.09 })
      .to(img, { filter: "brightness(1.1) saturate(1.1)", duration: 0.06 }, "+=.08")
      .to(img, { filter: "brightness(.35) saturate(.6)", duration: 0.08 })
      .to(img, { filter: "brightness(1) saturate(1)", duration: 0.9, ease: "power2.out", clearProps: "filter" }, "+=.05");
  });

  /* ---------- Proceso: el pintor baja y deja la pared pintada ---------- */
  const wall = $("[data-paint]");
  if (wall) {
    const man = $(".painter", wall), strips = $$(".coat i", wall);
    const uneven = [0, 34, -18, 52, 12, -30, 40, 6, -22, 46, 18, -12, 30, -6];
    const set = strips.map((s) => gsap.quickSetter(s, "scaleY"));
    const down = { p: 0 };
    const paint = () => {
      const H = wall.offsetHeight, h = man.offsetHeight;
      const y = gsap.utils.interpolate(-h * 0.25, H - h * 1.04, down.p);
      const end = gsap.utils.clamp(0, 1, (down.p - 0.88) / 0.12);
      gsap.set(man, { y });
      set.forEach((s, i) => { const k = gsap.utils.clamp(0, 1, (y + h * 0.36 + uneven[i % 14]) / H); s(k + (1 - k) * end); });
    };
    gsap.to(down, { p: 1, ease: "none", onUpdate: paint, scrollTrigger: { trigger: wall, start: "top 25%", end: "bottom 80%", scrub: 0.8, onRefresh: paint } });
    paint();
    gsap.fromTo(".painter-sway", { rotation: -1.6 }, { rotation: 1.6, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    $$(".steps li", wall).forEach((li) => gsap.from(li.children, { x: 60, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 70%", toggleActions: "play none none reverse" } }));
  }

  /* ---------- Pie ---------- */
  if ($(".footer-word")) gsap.from(".footer-word", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".site-footer", start: "top 60%", end: "bottom bottom", scrub: 0.5 } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.addEventListener("sea:alto", () => ScrollTrigger.refresh()); // cambió el alto (pestañas de proyectos, preguntas)
})();
