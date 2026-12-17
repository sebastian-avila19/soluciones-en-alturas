"""Genera las cinco páginas de servicio usando el encabezado, los íconos y el pie de index.html.
Uso: python tools/build-servicios.py   (ejecutar tras cambiar index.html o los textos de este archivo)"""
import json
import re
from html import escape
from urllib.parse import quote

BASE = 'https://sebastian-avila19.github.io/soluciones-en-alturas/'

SERVICIOS = [
    dict(
        archivo='lavado-de-fachadas.html', nombre='Lavado de fachadas', corto='lavado', temas=['lavado'], foto='pag-lavado', medidas=(898, 740),
        alt='Edificio con fachada curva de vidrio que refleja el cielo',
        titulo='Lavado de fachadas en Bogotá',
        h1='Lavado de fachadas con descenso por cuerdas',
        lead='Retiramos polvo, hollín y manchas de vidrios, ladrillo y revestimientos mediante descenso por cuerdas, con personal certificado.',
        senales=['La fachada se ve opaca o con manchas de lluvia', 'Los vidrios altos no se alcanzan desde adentro', 'Se acerca una asamblea, una entrega o una visita importante', 'Se requiere lavar antes de pintar o reparar'],
        incluye=['Inspección previa del estado de la superficie', 'Lavado y retiro de residuos', 'Señalización de la zona de trabajo', 'Verificación final con el cliente'],
        faq=[('¿Cuánto tarda un lavado de fachada?', 'Depende de la altura, el área y el estado de la superficie. Con fotos o una visita indicamos un tiempo estimado en la propuesta.'), ('¿Hay que cerrar la entrada del edificio?', 'Normalmente no se cierra por completo. Demarcamos la zona y coordinamos horarios con la administración.'), ('¿Se puede trabajar fuera del horario comercial?', 'Sí. Los horarios se acuerdan con la administración y se incluyen en la propuesta.')],
        cta='Solicite la evaluación de su fachada'),
    dict(
        archivo='pintura-de-fachadas.html', nombre='Pintura y mantenimiento de fachadas', corto='pintura', temas=['pintura'], foto='pag-pintura', medidas=(950, 760),
        alt='Operario en plataforma elevadora frente a un muro exterior de gran tamaño',
        titulo='Pintura y mantenimiento de fachadas en Bogotá',
        h1='Pintura y mantenimiento de fachadas',
        lead='Revisamos la superficie, sellamos y hacemos reparaciones menores antes de pintar, para un acabado duradero.',
        senales=['La pintura se descascara o perdió el color', 'Aparecen fisuras o humedad en los muros', 'El edificio necesita renovar su imagen', 'Hay muros altos sin acceso para andamio'],
        incluye=['Diagnóstico y preparación de la superficie', 'Reparaciones menores y sellado', 'Aplicación de pintura y remates', 'Revisión final con el cliente'],
        faq=[('¿Conviene lavar la fachada antes de pintar?', 'Sí. La pintura se adhiere mejor sobre una superficie limpia. En la propuesta indicamos qué preparación requiere la fachada.'), ('¿Qué incluye la cotización?', 'El alcance del trabajo, materiales o insumos, personal, equipos de seguridad, tiempos estimados y valor.'), ('¿Trabajan solo con descenso por cuerdas?', 'Realizamos el trabajo con descenso por cuerdas o con maquinaria, como plataformas elevadoras, según el acceso que tenga el muro.')],
        cta='Solicite el diagnóstico de su fachada'),
    dict(
        archivo='limpieza-de-cupulas.html', nombre='Limpieza de cúpulas', corto='cúpulas', temas=['cupulas'], foto='pag-cupulas', medidas=(870, 690),
        alt='Claraboya de vidrio de un centro comercial vista desde el interior',
        titulo='Limpieza de cúpulas, claraboyas y cubiertas en Bogotá',
        h1='Limpieza de cúpulas, claraboyas y cubiertas',
        lead='Limpiamos cúpulas, claraboyas y cubiertas de difícil acceso, e informamos el estado en que se encuentran.',
        senales=['El interior se ve más oscuro que antes', 'Hay suciedad acumulada en vidrios o tejas', 'Nadie ha revisado la cubierta en mucho tiempo', 'El acceso es difícil o inseguro para el personal propio'],
        incluye=['Limpieza de la superficie', 'Revisión visual del estado', 'Recomendaciones de mantenimiento', 'Descenso por cuerdas con arnés y puntos de anclaje verificados'],
        faq=[('¿También limpian cubiertas metálicas?', 'Sí. Lavamos cubiertas y tejas, además de cúpulas y claraboyas de vidrio.'), ('¿Se requiere visita técnica?', 'En la mayoría de los casos sí, para evaluar accesos y puntos de anclaje. Con fotos podemos dar una primera orientación.'), ('¿El lugar puede seguir funcionando?', 'Demarcamos la zona que queda debajo del trabajo y coordinamos horarios para reducir molestias.')],
        cta='Solicite la evaluación de su cúpula o cubierta'),
    dict(
        archivo='decoracion-navidena.html', nombre='Decoración navideña y corporativa', corto='navidad', temas=['multiplaza', 'buenavista', 'puerto-principe', 'salitre', 'plaza-central', 'viva', 'costa-rica', 'otros', 'recientes', 'figuras'], foto='pag-navidad', medidas=(1270, 1060),
        alt='Árbol navideño y medallones luminosos suspendidos en el atrio de un centro comercial',
        titulo='Decoración navideña para centros comerciales y empresas en Bogotá',
        h1='Decoración navideña de gran formato',
        lead='Diseñamos, instalamos y desmontamos árboles gigantes, iluminación de fachadas y escenografía para centros comerciales, edificios y empresas.',
        senales=['Centros comerciales y plazas', 'Edificios corporativos y residenciales', 'Locales y fachadas comerciales', 'Eventos y salones empresariales'],
        senales_titulo='Para quién es',
        incluye=['Diseño y propuesta de la decoración', 'Montaje en altura', 'Mantenimiento durante la temporada', 'Desmontaje al finalizar'],
        clientes='Hacemos montajes navideños para empresas como <strong>La Meca S.A.S.</strong> y <strong>Dream S.A.S.</strong>, y también en contratos propios.',
        faq=[('¿Con cuánta anticipación se debe contratar?', 'Recomendamos contactarnos con varios meses de anticipación para diseñar, producir e instalar en los plazos previstos.'), ('¿Se encargan del desmontaje?', 'Sí. El desmontaje al finalizar la temporada hace parte del servicio.'), ('¿Decoran eventos que no son de Navidad?', 'Sí. También ambientamos eventos corporativos con iluminación y estructuras decorativas.')],
        cta='Planifique la decoración de su próxima temporada'),
    dict(
        archivo='paneles-solares-y-electricidad.html', nombre='Mantenimiento eléctrico e instalación de sistemas fotovoltaicos', corto='energía', temas=['electrico'], foto='pag-energia', medidas=(1000, 833),
        alt='Operario con casco y arnés fijando rieles para paneles solares sobre una cubierta',
        titulo='Instalación de paneles solares y mantenimiento eléctrico en Bogotá',
        h1='Mantenimiento eléctrico y sistemas fotovoltaicos',
        lead='Instalamos paneles solares sobre cubiertas y realizamos mantenimiento de tableros eléctricos e iluminación, con personal certificado para trabajo en alturas.',
        senales=['Quiere instalar paneles solares en la cubierta', 'El tablero eléctrico requiere revisión o mantenimiento', 'Hay luminarias o conexiones en zonas altas de difícil acceso', 'Se necesita iluminación para una fachada o un evento'],
        incluye=['Evaluación de la cubierta y de los accesos', 'Fijación de rieles y montaje de paneles', 'Conexión y mediciones eléctricas', 'Trabajo en tableros, protecciones y control de iluminación'],
        incluye_titulo='Qué hacemos',
        faq=[('¿Instalan paneles sobre cubiertas de teja?', 'Sí. Fijamos los rieles a la cubierta y sobre ellos montamos los paneles. En las fotos de esta página puede ver el proceso.'), ('¿Qué información necesitan para cotizar?', 'La ubicación del inmueble, fotos de la cubierta y del tablero eléctrico y una descripción de lo que necesita.'), ('¿Se requiere visita técnica?', 'En la mayoría de los casos sí, para medir y evaluar accesos, cubierta y puntos de anclaje. Con fotos podemos dar una primera orientación.')],
        cta='Solicite la evaluación de su proyecto eléctrico o solar'),
]


def leer(ruta):
    return open(ruta, encoding='utf-8', newline='').read().replace('\r\n', '\n')


def extraer(patron, texto):
    return re.search(patron, texto, re.S).group(0)


def a_inicio(html):
    """Los enlaces #seccion del encabezado y el pie deben volver a la página principal."""
    return re.sub(r'href="#(?!i-)([\w-]+)"', lambda m: 'href="index.html"' if m[1] == 'inicio' else f'href="index.html#{m[1]}"', html)


index = leer('index.html')
sprite = extraer(r'<svg width="0" height="0".*?</svg>(?=\s*<a class="skip-link")', index)
topbar = extraer(r'<header class="site-header".*?(?=<main)', index)
footer = extraer(r'<footer class="site-footer">.*?</footer>', index)
flotante = extraer(r'<a\s+class="wa-float".*?</a>', index)
barra = extraer(r'<nav class="action-bar".*?</nav>', index)
GALERIA = {t['id']: t for t in json.loads(leer('tools/galeria.json'))}


# Datos de la galería de la portada
with open('galeria.js', 'w', encoding='utf-8', newline='\r\n') as salida:
    salida.write('// Generado por tools/build-servicios.py a partir de tools/galeria.json\nwindow.SEA_GALERIA=' + json.dumps(
        [dict(id=t['id'], resumen=t['resumen'], nota=t.get('nota', ''), fotos=[[f['f'], f['t'], f['w'], f['h'], f['m']] for f in t['fotos']]) for t in GALERIA.values() if t['grupo']],
        ensure_ascii=False, separators=(',', ':')) + ';\n')


def nota_html(t):
    return f'<p class="obra-nota">{t["nota"]}</p>' if t.get('nota') else ''


def muro_html(t):
    items = []
    for i, f in enumerate(t['fotos']):
        base = f'assets/trabajos/{f["f"]}'
        sizes = '(min-width:921px) 25vw, 50vw' if i else '(min-width:921px) 50vw, 100vw'
        items.append(f'<li><div class="media-frame"><img src="{base}-m.webp" srcset="{base}-m.webp {f["m"]}w, {base}.webp {f["w"]}w" sizes="{sizes}" data-full="{base}.webp" alt="{escape(f["t"])}" width="{f["w"]}" height="{f["h"]}" loading="lazy" decoding="async" /></div></li>')
    mas = f'\n<div class="project-more"><button type="button" class="button button-line" data-ver-mas>Ver las {len(items)} fotos</button></div>' if len(items) > 9 else ''
    return '<ul class="muro" data-zoom>\n' + '\n'.join(items) + '\n</ul>' + mas


def fotos_html(s):
    temas = [GALERIA[i] for i in s['temas']]
    if len(temas) == 1:
        return f'<section id="proyectos" class="block" aria-labelledby="fotos-titulo">\n<div class="wrap"><h2 id="fotos-titulo">Proyectos</h2></div>\n<div class="galeria galeria-sola">{muro_html(temas[0])}</div>\n</section>'
    indice = ''.join(f'<a class="filter-chip" href="#{t["id"]}">{t["nombre"]}</a>' for t in temas)
    partes = '\n'.join(f'<div class="galeria" id="{t["id"]}">\n<div class="wrap galeria-titulo"><h3>{t["nombre"]}</h3><p>{t["resumen"]}</p>{nota_html(t)}</div>\n{muro_html(t)}</div>' for t in temas)
    return f'<section id="navidad" class="block" aria-labelledby="fotos-titulo">\n<div class="wrap"><h2 id="fotos-titulo">Proyectos</h2>\n<nav class="project-filters" aria-label="Temas de fotos">{indice}</nav></div>\n{partes}\n</section>'


def clientes_html(s):
    return f'<section class="clients" aria-label="Para quién trabajamos"><p class="wrap">{s["clientes"]}</p></section>\n' if 'clientes' in s else ''


for s in SERVICIOS:
    n = s['nombre']
    cotizar = f'index.html?servicio={quote(n)}#contacto-formulario'
    mensaje = f'Hola S.E.A., quiero cotizar {n.lower()}.'
    wa = f'https://wa.me/573163851310?text={quote(mensaje)}'
    w, h = s['medidas']
    datos = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'Service', 'name': n, 'description': s['lead'], 'areaServed': {'@type': 'City', 'name': 'Bogotá'}, 'provider': {'@type': 'LocalBusiness', 'name': 'Soluciones en Alturas', 'alternateName': 'S.E.A.', 'telephone': '+57 316 385 1310', 'url': BASE}},
        {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': BASE}, {'@type': 'ListItem', 'position': 2, 'name': n, 'item': BASE + s['archivo']}]},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': r}} for q, r in s['faq']]}]}
    lista = lambda xs: '\n'.join(f'<li>{x}</li>' for x in xs)
    html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{s['titulo']} | Soluciones en Alturas</title>
<meta name="description" content="{escape(s['lead'])} Cotice en Bogotá con S.E.A. Soluciones en Alturas." />
<link rel="canonical" href="{BASE}{s['archivo']}" />
<meta name="theme-color" content="#0b2420" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Soluciones en Alturas" />
<meta property="og:locale" content="es_CO" />
<meta property="og:title" content="{s['titulo']} | Soluciones en Alturas" />
<meta property="og:description" content="{escape(s['lead'])}" />
<meta property="og:url" content="{BASE}{s['archivo']}" />
<meta property="og:image" content="{BASE}assets/og-image.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png" />
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png" />
<link rel="manifest" href="manifest.webmanifest" />
<link rel="stylesheet" href="styles.css" />
<script>/* movimiento solo si el equipo lo aguanta */(function(n,d){{if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&!(n.connection&&n.connection.saveData)&&(n.deviceMemory||8)>2&&!matchMedia("(max-height:480px)").matches)d.className+=" gs"}})(navigator,document.documentElement)</script>
<script src="script.js" defer></script>
<script type="application/ld+json">{json.dumps(datos, ensure_ascii=False)}</script>
</head>
<body data-wa-message="{escape(mensaje)}">
{sprite}
<a class="skip-link" href="#contenido">Saltar al contenido</a>
{a_inicio(topbar)}<main id="contenido">
<section class="page-hero">
<div class="page-hero-copy">
<nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a> / {n}</nav>
<h1>{s['h1']}</h1>
<p>{s['lead']}</p>
<div class="actions"><a class="button button-dark" href="{cotizar}">Cotizar este servicio</a><a class="link" href="{wa}" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a></div>
</div>
<img src="assets/sitio/{s['foto']}.webp" alt="{s['alt']}" width="{w}" height="{h}" fetchpriority="high" />
</section>
<section class="block">
<div class="wrap two-col">
<div><h2>{s.get('senales_titulo', 'Cuándo se requiere')}</h2><ul class="rules">
{lista(s['senales'])}
</ul></div>
<div><h2>{s.get('incluye_titulo', 'Qué incluye')}</h2><ul class="rules">
{lista(s['incluye'])}
</ul></div>
</div>
</section>
{clientes_html(s)}{fotos_html(s)}
<section class="process">
<div class="wrap"><h2>Cómo trabajamos</h2>
<ol class="descent">
<li><h3>Solicitud</h3><p>Recibimos la información del inmueble y las fotos disponibles.</p></li>
<li><h3>Evaluación</h3><p>Revisamos accesos, anclajes y estado de la superficie.</p></li>
<li><h3>Propuesta</h3><p>Entregamos por escrito el alcance, los tiempos y el valor.</p></li>
<li><h3>Entrega</h3><p>Trabajamos con la zona señalizada y cerramos con una revisión conjunta.</p></li>
</ol></div>
</section>
<section class="block questions">
<div class="wrap split"><h2>Preguntas frecuentes</h2>
<div class="faq-list" data-faq-list>
{chr(10).join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><p>{r}</p></details>' for i, (q, r) in enumerate(s['faq']))}
</div></div>
</section>
<section class="service-cta">
<div class="wrap"><h2>{s['cta']}</h2><a class="button" href="{cotizar}">Cotizar este servicio</a></div>
</section>
<section class="others">
<div class="wrap"><ul class="other-services" aria-label="Otros servicios">
{chr(10).join(f'<li><a href="{x["archivo"]}">{x["nombre"]}</a></li>' for x in SERVICIOS if x is not s)}
</ul></div>
</section>
</main>
{a_inicio(footer)}
{re.sub(r'href="#contacto-formulario"', f'href="{cotizar}"', re.sub(r'href="https://wa[^"]*"', f'href="{wa}"', barra))}
{re.sub(r'href="https://wa[^"]*"', f'href="{wa}"', flotante)}
</body>
</html>
'''
    open(s['archivo'], 'w', encoding='utf-8', newline='').write(html.replace('\n', '\r\n'))
    print('ok', s['archivo'])

# Páginas legales: el texto se edita en tools/plantillas/legal-*.html
LEGALES = [
    ('privacidad', 'Política de tratamiento de datos personales', 'Cómo tratamos sus datos personales según la Ley 1581 de 2012.'),
    ('terminos', 'Términos y condiciones', 'Condiciones de uso del sitio y de las solicitudes de cotización.'),
    ('cookies', 'Política de cookies', 'Este sitio no usa cookies propias, de publicidad ni de medición.'),
    ('devoluciones', 'Cancelación y devoluciones', 'Derecho de retracto, cancelaciones y devolución de dinero.'),
]
for nombre, titulo, descripcion in LEGALES:
    html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{titulo} | Soluciones en Alturas</title>
<meta name="description" content="{descripcion}" />
<link rel="canonical" href="{BASE}{nombre}.html" />
<meta name="theme-color" content="#0b2420" />
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png" />
<link rel="stylesheet" href="styles.css" />
<script src="script.js" defer></script>
</head>
<body>
{sprite}
<a class="skip-link" href="#contenido">Saltar al contenido</a>
{a_inicio(topbar)}<main id="contenido" class="block">
<article class="wrap legal">
{leer(f'tools/plantillas/legal-{nombre}.html')}</article>
</main>
{a_inicio(footer)}
{a_inicio(barra)}
</body>
</html>
'''
    open(f'{nombre}.html', 'w', encoding='utf-8', newline='').write(html.replace('\n', '\r\n'))
    print('ok', nombre)

# Página de error: GitHub la sirve desde cualquier ruta, por eso lleva <base> y no se indexa.
error = html.replace(f'<title>{titulo} |', '<title>Página no encontrada |').replace(f'<link rel="canonical" href="{BASE}{nombre}.html" />', f'<base href="{BASE}" />\n<meta name="robots" content="noindex" />').replace(descripcion, 'La página que busca no existe o cambió de dirección.')
error = error.replace(leer(f'tools/plantillas/legal-{nombre}.html'), '<h1>No encontramos esa página</h1>\n<p>La dirección no existe o cambió. Desde el inicio puede ver los servicios y pedir una cotización.</p>\n<p><a class="button" href="index.html">Ir al inicio</a></p>\n')
error = error.replace('href="#contenido"', f'href="{BASE}404.html#contenido"')
open('404.html', 'w', encoding='utf-8', newline='').write(error.replace('\n', '\r\n'))

urls = [('', 'monthly', '1.0')] + [(s['archivo'], 'monthly', '0.8') for s in SERVICIOS] + [(f'{l[0]}.html', 'yearly', '0.3') for l in LEGALES]
cuerpo = ''.join(f'  <url>\n    <loc>{BASE}{u}</loc>\n    <changefreq>{c}</changefreq>\n    <priority>{p}</priority>\n  </url>\n' for u, c, p in urls)
open('sitemap.xml', 'w', encoding='utf-8', newline='').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<!-- Generado por tools/build-servicios.py. Al activar el dominio propio, cambiar BASE. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{cuerpo}</urlset>\n'.replace('\n', '\r\n'))
