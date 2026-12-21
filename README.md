# Portafolio de Junal Chowdhury Gomez

Sitio estático en React y Vite. Ejecuta `pnpm install` y `pnpm dev`. Verificación: `pnpm exec tsc --noEmit && pnpm build`.

## Añadir un proyecto

1. Añade un objeto `Project` a `src/projects.ts`. Elige un `slug` único y estable: su ficha queda en `/#proyecto/tu-slug`.
2. Completa `status`, `featured` y `date` (`AAAA-MM-DD`, o `null` hasta confirmar la fecha). Incluye una cifra medida, su entorno y método, limitaciones, instrucciones y enlaces reales. Para la arquitectura, pega el código Mermaid (sin las comillas del bloque Markdown) en `diagram.source` y redacta una descripción en `diagram.summary`.
3. Comprueba el arranque desde un clon limpio y confirma el resultado del CI en la rama principal. Marca cada campo de `checks` solo cuando tengas evidencia. La compilación y las pruebas desde una copia limpia en CI son evidencia de compilación y pruebas, no sustituyen una prueba manual del inicio rápido. `status: 'Documentado'` y todos los checks en `true` habilitan la ficha y la tarjeta. Actualiza los checks si cambia la evidencia; el sitio no consulta CI en tiempo real.
4. Para un borrador privado, conserva las notas fuera de `src/projects.ts` y del repositorio público. Los objetos que no pasan el filtro no tienen ficha ni tarjeta, pero pueden aparecer en el JavaScript compilado.
5. La portada muestra hasta cuatro destacados. Si hay más proyectos publicados, aparece el catálogo; sus filtros por tecnología se habilitan al superar los seis publicados. El área de habilidades enlaza cada tecnología al primer proyecto publicado que la usa.

El enlace `/#proyecto/tu-slug/arquitectura` lleva directamente al diagrama. Los diagramas se renderizan en la ficha, con ajuste al área visible, ampliación, desplazamiento y acceso al código fuente. Puedes añadir subgrafos, bifurcaciones o ciclos en Mermaid sin editar la interfaz.

## CV y publicación

- Coloca el PDF de una página `CV_Junal_Chowdhury_Gomez.pdf` en `public/`. Los enlaces aparecen si el servidor devuelve el archivo con `Content-Type: application/pdf`.
- Para publicar en GitHub Pages bajo `/ptf-prueba/`, genera `dist/` con `pnpm build --base=/ptf-prueba/`. `og:image` y `twitter:image` ya apuntan a `portafolio-preview.png` con una URL absoluta. Si cambia el dominio o la ruta, actualiza las URLs de `index.html`. La imagen se guarda fuera de Git LFS para que Pages sirva el PNG y no su puntero.
- Confirma fechas, idiomas y disponibilidad antes de publicar. El sitio no presupone niveles de idioma ni una fecha que no hayas indicado.
