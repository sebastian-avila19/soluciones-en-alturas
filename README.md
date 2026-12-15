# S.E.A. · Soluciones en Alturas

Landing page responsive para Soluciones en Alturas, construida con HTML, CSS y JavaScript vanilla para mantenerla rápida, accesible y fácil de desplegar en cualquier hosting estático.

## Vista local

Desde la raíz del proyecto:

```bash
python -m http.server 4173
```

Después abre <http://localhost:4173>.

## Estructura

- `index.html`: contenido semántico, navegación y secciones de la landing.
- `styles.css`: identidad visual, layout responsive y estados de accesibilidad.
- `script.js`: menú móvil, galerías, formulario y carga del movimiento.
- `assets/logo.png`: logo oficial de S.E.A.
- `assets/trabajos/`: fotografías de operaciones y trabajos en alturas tomadas de la página temporal de la empresa.
- `assets/proyectos/`: imágenes aportadas para mostrar infraestructura, fachadas, iluminación y trabajos en altura.

## Versión empresarial: cómo probar y qué completar

**Probar en local:** `python -m http.server 4173` y abrir http://127.0.0.1:4173/

**Datos pendientes del titular:** razón social exacta en `tools/plantillas/legal-*.html` (con revisión legal) · URL de Formspree en `data-endpoint` del formulario (opcional; vacío = WhatsApp o correo del cliente) · ID de GA4 (`GA4_ID` en `script.js`, opcional).

**Secciones por activar:** casos de estudio, cifras, testimonios y documentos PDF se retiraron del HTML público porque solo tenían textos de relleno. La plantilla está en el commit `b154d7c`; recuperarla cuando haya datos reales.

**Dominio propio:** reemplazar la dirección actual en `index.html`, `robots.txt` y `BASE` de `tools/build-servicios.py`; luego ejecutar ese script.

- `tools/inline-css.py`: tras editar `styles.css` ejecutar `python tools/inline-css.py` para regenerar el CSS en línea de `index.html` (mejora LCP).
- `tools/build-servicios.py`: genera las cuatro páginas de servicio y `sitemap.xml` con el encabezado y el pie de `index.html`. Los textos se editan en ese archivo; ejecutarlo tras cambiar `index.html`. No editar esas páginas a mano.
- Diseño: bermellón (`--sun`), verde pino (`--ink`), menta (`--fog`) y amarillo de taxi (`--taxi`), tomados de la foto de portada. Una sola familia tipográfica, Archivo variable (licencia OFL). Todo está en `styles.css`.
- Movimiento: `movimiento.js` con GSAP 3.15.1, ScrollTrigger y SplitText, alojados en `assets/vendor/` (licencia: https://gsap.com/standard-license; conservar los encabezados). `script.js` los carga solo si la página tiene la clase `gs`, que no se pone con poca memoria, ahorro de datos, movimiento reducido o pantallas muy bajas. Sin GSAP la página queda completa y quieta.
- Portada: `assets/sitio/calle.webp` (avenida vacía), `v-*.webp` (carros recortados) y `cornisa.webp` (operario y muro). `calle` y `cornisa` deben conservar el mismo encuadre. El pintor de "Cómo trabajamos" es `pintor.webp`.
- Privacidad: no se publican rostros de operarios ni de visitantes. Revisar cada foto nueva antes de subirla.
- Legal: los textos están en `tools/plantillas/legal-*.html` y `tools/build-servicios.py` genera `privacidad`, `terminos`, `cookies` y `devoluciones`. Al cambiarlos, actualizar la fecha y `LEGAL_VERSION` en `script.js`. Cada solicitud lleva la fecha y la hora en que se marcó cada casilla: hay que conservar esos mensajes. Falta la razón social exacta.
- Galería: una sección por carpeta de trabajo, sin mezclar fotos entre ellas. Las fotos están en `assets/trabajos/<foto>.webp` (y `-m.webp`, la pequeña); secciones, orden y textos, en `tools/galeria.json`. Tras cambiarlos, ejecutar `python tools/build-servicios.py`. Cantidades que cierran la cuadrícula: 5, 9, 13, 17 o 21. Ningún rostro reconocible.
- `2aa69c941b5c2c5bc10c0a452d5f6dc3.txt`: clave de IndexNow, para avisar a Bing y otros buscadores cuando cambia el sitio. No borrar.
- `google117331112bfb335e.html`: prueba de propiedad para Google Search Console. No borrar.
