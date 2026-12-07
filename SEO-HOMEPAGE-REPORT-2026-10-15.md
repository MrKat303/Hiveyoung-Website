# Auditoría SEO de la página principal de HiveYoung

**URL auditada:** https://www.hiveyoung.org/  
**Fecha:** 15 de octubre de 2026  
**Alcance:** exclusivamente la página principal (`/`). No se auditaron en profundidad las demás rutas.

## Resumen ejecutivo

La portada tiene una base SEO sana: responde correctamente por HTTPS, es indexable, tiene canonical, metadatos sociales completos, un solo H1, jerarquía de encabezados coherente y datos estructurados de tipo `Organization`. Además, la URL aparece en resultados de búsqueda y su contenido puede ser rastreado.

El mayor potencial de mejora está en tres frentes:

1. El H1 actual es atractivo para conversión, pero no explica con claridad qué es HiveYoung ni incorpora la intención principal de búsqueda.
2. La portada tiene poco contenido descriptivo (aproximadamente 180 palabras dentro de `main`) y buena parte de su texto más relevante usa `data-nosnippet`, lo que limita el material que Google puede seleccionar para los snippets.
3. La página depende ampliamente de componentes cliente y carga aproximadamente **828 KB de JavaScript sin comprimir** en el build de producción, incluyendo GSAP y Framer Motion. Esto crea riesgo para LCP e INP, especialmente en móviles.

**Estado general:** bueno, con mejoras de impacto alto disponibles. No se detectó ningún bloqueo crítico de indexación.

## Resultado por área

| Área | Estado | Diagnóstico |
|---|---|---|
| Rastreo e indexación | Bueno | 200, HTTPS, `index, follow`, canonical, robots y sitemap correctos |
| Metadatos | Muy bueno | Title y description bien dimensionados; Open Graph y Twitter completos |
| Contenido e intención | Mejorable | H1 genérico y contenido principal breve |
| Snippets | Mejorable | `data-nosnippet` cubre la mayor parte del contenido semántico relevante |
| Datos estructurados | Bueno | `Organization` presente y renderizado; se puede enriquecer |
| Enlazado interno | Bueno | Enlaces claros hacia Somos, Historia, Equipo, Únete y Contacto |
| Imágenes | Bueno con oportunidades | Alt descriptivo en fotos; ilustraciones decorativas bien vacías; recursos pesados y carrusel sobredimensionable |
| Rendimiento | Riesgo medio-alto | Mucho JavaScript de cliente y dos motores de animación |
| Confianza / E-E-A-T | Mejorable | Faltan pruebas de impacto visibles y los textos legales no son enlaces reales |

## Hallazgos técnicos

### 1. Indexación y canonicalización correctas

**Impacto:** alto, positivo  
**Evidencia:**

- La portada devuelve `200 OK` en `https://www.hiveyoung.org/`.
- Declara `robots: index, follow` y directivas amplias para Googlebot.
- Incluye canonical autorreferente a `https://www.hiveyoung.org`.
- `robots.txt`, `sitemap.xml` y `sitemap-images.xml` responden `200` e incluyen la portada.
- HTTP y el dominio sin `www` redirigen mediante 308 hacia la versión canónica.
- La portada aparece en una búsqueda `site:` y también fue localizada para consultas temáticas sobre ecosistema y liderazgo juvenil.

**Recomendación:** mantener esta configuración. Como mejora menor, hacer que `http://hiveyoung.org/` redirija directamente a `https://www.hiveyoung.org/` en un solo salto; actualmente pasa primero por `https://hiveyoung.org/`.

### 2. Metadatos principales bien optimizados

**Impacto:** alto, positivo  
**Evidencia:**

- Title: `HiveYoung | Principal articulador del ecosistema juvenil` (**56 caracteres**).
- Meta description: **152 caracteres**, con propuesta, territorio y acción.
- Open Graph y Twitter Card incluyen título, descripción e imagen de 1200×630.
- `lang="es"` y `og:locale="es_CL"` son coherentes con el público principal.

**Recomendación:** conservar title y description actuales. Medir su CTR en Search Console antes de reescribirlos. La etiqueta `meta keywords` no aporta posicionamiento en Google y puede eliminarse para simplificar, aunque no causa un perjuicio directo.

### 3. El H1 no comunica con suficiente precisión la temática

**Impacto:** medio-alto  
**Evidencia:** el único H1 es `Únete a la comunidad que crea el cambio.`. Es persuasivo, pero no menciona liderazgo juvenil, organización juvenil, Chile ni ecosistema juvenil. La palabra clave central aparece en el title y en secciones inferiores, no en el encabezado principal.

**Recomendación:** convertir el H1 en una promesa que mantenga el tono de marca y añada contexto semántico. Ejemplo:

> Conectamos a la comunidad de jóvenes líderes que crea el cambio

El subtítulo puede reforzar: organización juvenil, Chile, Latinoamérica, proyectos e impacto. Evitar forzar una lista de keywords.

### 4. `data-nosnippet` restringe el contenido más valioso

**Impacto:** alto  
**Evidencia:** el atributo aparece en:

- El H2 que define a HiveYoung como organización juvenil.
- El párrafo introductorio de “¿Qué hacemos?”.
- Los tres bloques que describen colaboración, articulación del ecosistema y proyectos de impacto.

Google utiliza principalmente el contenido de la página para construir snippets y `data-nosnippet` impide que el texto marcado se use con ese fin. La implementación actual excluye precisamente las frases con mayor relevancia no-branded.

**Recomendación:** retirar `data-nosnippet` de estos bloques. Mantenerlo solo en contenido que realmente no deba aparecer en resultados, como controles, texto repetitivo o información sensible.

Referencia: [Google Search Central: control de snippets](https://developers.google.com/search/docs/appearance/snippet).

### 5. Contenido principal demasiado breve para cubrir la propuesta completa

**Impacto:** medio-alto  
**Evidencia:** la portada contiene aproximadamente **180 palabras** en `main`. Explica qué hace HiveYoung, pero aporta poca evidencia concreta sobre resultados, alcance, iniciativas, aliados o experiencia.

**Recomendación:** sumar entre 250 y 450 palabras útiles, distribuidas visualmente, sin convertir la portada en un artículo. Priorizar:

- Una explicación clara de para quién es HiveYoung.
- Pruebas de impacto verificables: participantes, organizaciones aliadas, proyectos o regiones alcanzadas.
- Una sección breve de iniciativas actuales, no solo del Congreso 2025.
- Enlaces descriptivos hacia páginas con mayor profundidad.

No se recomienda agregar texto de relleno. Cada bloque debe resolver una pregunta real del usuario.

### 6. Datos estructurados correctos, pero incompletos

**Impacto:** medio  
**Evidencia:** se renderiza JSON-LD `Organization` con nombre, URL, logo, descripción, Instagram, LinkedIn y contacto. La implementación es válida como base.

**Problemas:**

- El correo no es consistente: schema y footer usan `HiveYoung@gmail.com`, mientras que el menú móvil usa `contacto@hiveyoung.com`.
- Faltan propiedades que pueden ayudar a desambiguar la entidad: `@id`, teléfono, dirección o área servida si son datos públicos y estables.
- Solo se declaran dos perfiles en `sameAs`.

**Recomendación:** elegir un correo oficial único y reflejarlo en toda la portada y el schema. Enriquecer `Organization` solo con datos reales y públicos. Añadir `WebSite` con `@id` conectado a la organización puede mejorar el grafo de entidad.

Referencia: [Google Search Central: datos estructurados de Organization](https://developers.google.com/search/docs/appearance/structured-data/organization).

### 7. Riesgo de rendimiento por hidratación y animaciones

**Impacto:** alto en experiencia móvil; medio-alto en SEO  
**Evidencia del build de producción:**

- HTML inicial: aproximadamente **50 KB**.
- JavaScript referenciado por la portada: aproximadamente **828 KB sin comprimir**, en 16 archivos.
- CSS referenciado: aproximadamente **48 KB sin comprimir**.
- La portada, navbar, footer y secciones principales son componentes cliente.
- Se cargan GSAP/ScrollTrigger y Framer Motion en la misma página.
- No se encontró una regla global `prefers-reduced-motion`.

**Recomendación:**

1. Convertir las partes estáticas de `QuienesSomos`, `QueHacemos`, `JoinBanner`, `Footer` y, cuando sea posible, `Navbar` en Server Components.
2. Encapsular solo la lógica animada en pequeños componentes cliente.
3. Evaluar unificar GSAP y Framer Motion o cargar animaciones bajo demanda.
4. Reducir animaciones infinitas y respetar `prefers-reduced-motion`.
5. Medir LCP, INP y CLS en PageSpeed Insights y, sobre todo, en el informe de Core Web Vitals de Search Console.

No se incluye una puntuación Lighthouse: la API de PageSpeed no tuvo cuota disponible durante esta revisión. El peso del build es evidencia de riesgo, no una sustitución de datos de campo.

### 8. Imágenes optimizadas parcialmente

**Impacto:** medio  
**Evidencia:**

- Las fotografías del Congreso tienen textos alternativos descriptivos.
- Las ilustraciones decorativas usan `alt=""` y `aria-hidden`, lo que es correcto.
- Las tres imágenes PNG locales principales pesan aproximadamente 961 KB, 580 KB y 251 KB en origen; Next.js las entrega mediante su optimizador.
- Las imágenes del carrusel usan `fill`, pero no declaran `sizes`. En escritorio se observó una selección de recurso de hasta 1920 px.
- El carrusel cambia automáticamente cada cinco segundos, por lo que durante una visita prolongada puede terminar descargando todas las fotografías.

**Recomendación:**

- Agregar `sizes` realista a las imágenes `fill` del carrusel.
- Convertir los PNG locales a WebP o AVIF conservando transparencia cuando corresponda.
- Precargar solo el recurso que realmente sea candidato a LCP.
- Cargar la siguiente diapositiva anticipadamente, no todas durante el primer ciclo.

### 9. Señales de confianza incompletas

**Impacto:** medio-bajo directo; medio para confianza y conversión  
**Evidencia:** el footer muestra `Términos` y `Privacidad` como texto, no como enlaces. También existe inconsistencia de correo entre distintas partes de la portada.

**Recomendación:** crear y enlazar páginas legales reales, unificar correo y mostrar evidencia verificable de impacto o alianzas. Esto refuerza confianza, especialmente para una organización que invita a jóvenes a registrarse o contactar.

## Lo que ya funciona bien

- URL limpia y canónica.
- HTTPS y HSTS activos.
- Renderizado estático de la portada.
- Title y meta description bien redactados.
- Open Graph y Twitter Card completos.
- Un solo H1 y jerarquía H2/H3 coherente.
- Navegación interna clara.
- Contenido principal disponible en el HTML/DOM, no oculto exclusivamente en canvas.
- Schema `Organization` presente en la página publicada.
- `robots.txt` y sitemaps disponibles.
- La portada es localizable en el índice de búsqueda.

## Plan de acción priorizado

### Prioridad 1 — esta semana

1. Retirar `data-nosnippet` del contenido descriptivo principal.
2. Reescribir el H1 para incluir claramente comunidad/liderazgo/ecosistema juvenil.
3. Unificar el correo oficial en schema, footer, navbar y contacto.
4. Convertir `Términos` y `Privacidad` en enlaces reales.

### Prioridad 2 — próximas dos semanas

1. Reducir la superficie de componentes cliente y el JavaScript inicial.
2. Agregar `sizes` al carrusel y optimizar PNG locales.
3. Incorporar prueba de impacto verificable en la portada.
4. Enriquecer el schema de organización con identificadores y datos consistentes.

### Prioridad 3 — medición continua

1. Revisar en Search Console las consultas, impresiones, CTR y posición exclusiva de `/`.
2. Validar schema con Rich Results Test.
3. Medir Core Web Vitals móviles con datos de campo.
4. Comparar CTR antes y después de cambiar H1/snippets durante al menos 28 días.

## Criterio de éxito

La portada quedaría bien resuelta cuando:

- Google pueda usar libremente sus mejores textos para generar snippets.
- El H1 deje claro en una sola lectura qué es HiveYoung y para quién existe.
- La propuesta se apoye en evidencia concreta de impacto.
- El JavaScript inicial disminuya sustancialmente y los Core Web Vitals móviles aprueben en datos de campo.
- Todos los datos de contacto y entidad sean consistentes.

## Fuentes y evidencia

- [Portada publicada](https://www.hiveyoung.org/)
- [Google Search Central: guía SEO para desarrolladores](https://developers.google.com/search/docs/fundamentals/get-started-developers)
- [Google Search Central: snippets y meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search Central: Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [web.dev: optimización de CLS](https://web.dev/articles/optimize-cls)
- Evidencia del repositorio: `app/(site)/page.tsx`, `app/layout.tsx`, `components/Home/*`, `components/Navbar/Navbar.tsx`, `components/Footer/Footer.tsx`, `app/robots.txt/route.ts` y `app/sitemap.xml/route.ts`.
