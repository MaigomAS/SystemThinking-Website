# Systems Leadership · Sitio del programa

- Revisa las bases de despliegue en el README, `vite.config.js` y `vercel.json`. Conserva la carga de recursos bajo `/systemthinking/` y en la raíz del dominio dedicado.
- Comprueba en español e inglés que el enlace de Executive Cohort abre la candidatura correcta y conserva el idioma. Mantén diferenciada la consulta para Industry Cohort.
- Compara fechas, moneda y precios entre las dos traducciones. El importe publicado es informativo. La validación de una orden corresponde al servidor que la procesa.
- Para cambios funcionales ejecuta `npm run i18n:check`, `node --test tests/*.js` y `npm run build`. Si cambias rutas o recursos comprueba también `npm run build -- --base=/` y revisa los enlaces de ambas compilaciones.

## Coordinación · v1.0

- Lee el README y comprueba el código de la rama actual, los cambios locales y las propuestas en curso antes de editar. Conserva el trabajo de otras tareas.
- Al modificar datos o rutas compartidas, identifica qué componentes los consumen. Mantén compatibilidad o documenta la transición, un ejemplo válido y un caso de error. Distingue lo propuesto de lo que ya funciona.
- Usa datos ficticios para las pruebas. Mantén secretos, enlaces personales y datos de usuarios fuera del repositorio, las capturas y los registros de diagnóstico.
- En cambios de interfaz comprueba los idiomas disponibles, el teclado y el diseño móvil. En la entrega indica qué verificaste, qué queda pendiente y cómo revertir el cambio.
