# Medios de los proyectos

## tuFoot

El icono y las capturas se obtuvieron el 25 de octubre de 2026 de la ficha oficial de Apple, mediante `https://itunes.apple.com/lookup?id=6783928340&country=us`.

Ficha: <https://apps.apple.com/us/app/tufootapp/id6783928340?l=fr-FR>.

Los archivos `dashboard.webp`, `exercise-editor.webp`, `ai-planning.webp`, `training-session.webp`, `lineup.webp` y `calendar.webp` corresponden a las capturas 1, 4, 6, 7, 8 y 9 de `screenshotUrls`. Se descargaron en un tamaño máximo de 600 × 1300 y se convirtieron a WebP con calidad 87, conservando la interfaz y las proporciones. El idioma original de las capturas es español, también cuando se muestran en el portfolio inglés.

`logo.jpg` procede de `artworkUrl512`. No se han añadido reseñas, descargas, premios, estadísticas de uso ni métricas comerciales tomadas de las tiendas.

Enlace Google Play proporcionado por Iago: <https://play.google.com/store/apps/details?id=com.tufoot>.

## Focum

`public/images/projects/focum/logo.png` es una copia sin alteraciones de `focum-icon-512.png`, facilitado por Iago. El recurso final está incluido en este repositorio y se utiliza como logo y como elemento central de la presentación de marca. No es una captura de la aplicación.

## Mariela ERP y Pampa Alerta

Las portadas se capturaron el 4 de diciembre de 2026 a una resolución de 1440 × 1000, sin iniciar sesión ni modificar datos, y se optimizaron en WebP con calidad 86:

- Mariela ERP: <https://mariela.deangueira.com/bienvenida>. La vista del obrador forma parte de su portada pública y contiene datos ilustrativos, no datos de clientes. El logo SVG se copió del recurso original `panel/pasteleria_panel/public/mariela-mark.svg` del proyecto Mariela.
- Pampa Alerta: <https://pampaalerta.deangueira.com>. La captura conserva la atribución de Leaflet y OpenStreetMap; los avisos corresponden al estado público del mapa en el momento de la captura. No se utilizan sus cifras como métricas del portfolio.

`tests/capture-project-previews.mjs` permite renovar las capturas públicas en `qa-output/project-previews/`. No inicia sesión ni realiza escrituras en las aplicaciones. El contenido funcional y la tecnología se contrastaron con el código y la documentación de los proyectos; Mariela se presenta como una adaptación de ERPNext/Frappe, y Pampa Alerta describe su despliegue actual con Node.js y SQLite.
