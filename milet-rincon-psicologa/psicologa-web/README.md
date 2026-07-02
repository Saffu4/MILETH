# Milet Rincón — Psicóloga Clínica
Sitio web corporativo completo. HTML5 + CSS3 + JavaScript Vanilla. Sin frameworks.

## Archivos
```
psicologa-web/
├── index.html              Inicio
├── quien-soy.html          Trayectoria y formación
├── servicios.html          Servicios psicológicos
├── agenda.html             Solicitud de cita
├── blog.html               Artículos de bienestar
├── contacto.html           Formulario de contacto
├── donde-encontrarme.html  Ubicación y mapa
├── sitemap.xml
├── robots.txt
└── assets/
    ├── css/
    │   ├── variables.css   ← EDITAR AQUÍ: colores, fuentes, espacios
    │   ├── reset.css
    │   ├── layout.css
    │   ├── components.css
    │   └── pages.css
    ├── js/
    │   ├── main.js
    │   ├── menu.js
    │   ├── animations.js
    │   ├── form.js
    │   └── gallery.js
    ├── images/
    │   ├── psicologa/      fotos de Milet (ver tabla abajo)
    │   ├── servicios/      una imagen por servicio
    │   ├── blog/           imágenes de artículos
    │   ├── galeria/
    │   └── logo/
    └── icons/
        └── favicon.svg
```

## Imágenes requeridas

| Archivo | Página | Tamaño |
|---|---|---|
| `psicologa/foto-hero.jpg` | index.html hero | 800×1066 px |
| `psicologa/foto-profesional.jpg` | quien-soy.html | 600×800 px |
| `psicologa/foto-consulta.jpg` | index.html beneficios | 800×1000 px |
| `servicios/individual.jpg` | servicios.html | 800×600 px |
| `servicios/pareja.jpg` | servicios.html | 800×600 px |
| `servicios/familiar.jpg` | servicios.html | 800×600 px |
| `og-image.jpg` | Redes sociales | 1200×630 px |

## Personalización rápida

**Colores** → `assets/css/variables.css`
```css
--color-primary:       #6B2D5E;  /* Ciruela principal */
--color-primary-mid:   #8B3D7A;  /* Hover */
--color-primary-light: #C89BBE;  /* Acentos */
```

**Datos de contacto** → buscar y reemplazar en todos los HTML:
- `+57 300 123 4567` → tu número
- `hola@miletrincón.com` → tu correo
- `573001234567` en los links de WhatsApp → tu número sin + ni espacios
- `Calle 45 #12-30, Consultorio 302` → tu dirección

**Mapa Google Maps** → `donde-encontrarme.html`:
1. Ve a maps.google.com → busca la dirección
2. Compartir → Insertar un mapa → copia el `<iframe>`
3. Reemplaza el iframe existente en el archivo

## Agregar artículo al blog

Duplica este bloque en `blog.html` dentro de `#blogGrid`:
```html
<article class="card blog-card fade-in" data-cat="CATEGORIA">
  <div class="card__image-placeholder">◈</div>
  <div class="card__body">
    <div class="card__eyebrow">Categoría</div>
    <h2 class="card__title">Título del artículo</h2>
    <p class="card__text">Resumen del artículo.</p>
    <a href="enlace.html" class="btn btn--light btn--sm">Leer artículo</a>
    <div class="card__meta"><span>Fecha</span><span>X min</span></div>
  </div>
</article>
```
Categorías disponibles: `ansiedad` `pareja` `crianza` `autoestima` `mindfulness` `duelo`

## Conectar formularios (Formspree — gratuito)

1. Crea cuenta en https://formspree.io y obtén tu endpoint
2. En `assets/js/form.js`, dentro del `setTimeout` de cada formulario, reemplaza por:
```javascript
const res = await fetch('https://formspree.io/f/TU_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(new FormData(form)))
});
if (res.ok) { /* mostrar éxito */ }
```

## Publicación

Sube todos los archivos al directorio raíz del hosting (`public_html` o `www`).
Asegúrate de que `index.html` quede en la raíz.

---
© 2025 Milet Rincón — Psicóloga Clínica
