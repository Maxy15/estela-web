# Estela Web ⭐🧠

Web del sistema Estela, un sistema físico para vivir con migraña organizado en cuatro ejes: Reconocer, Compartir, Cuidar y Pertenecer. Está codificado con HTML, CSS y JavaScript sin frameworks ni paso de compilación: los archivos de esta carpeta son los que se publican.

## Ejecutar localmente

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego abre http://localhost:8000 en el navegador. Para detener el servidor, presiona `Ctrl + C` en la terminal.

Usa siempre el servidor: si abres el HTML con doble clic, la página se lee igual, pero la votación no puede leer `data/comunidad.json`.

## Abrir en VS Code

```bash
code .
```

## Próximos pasos

- **Publicar en GitHub Pages** cuando el diseño esté cerrado. En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / (root) → Save**. Queda en https://maxy15.github.io/estela-web/ en uno o dos minutos. No hay que cambiar nada del código: las rutas son relativas y la conexión con Google Sheets funciona igual desde esa dirección. Después de publicar, envía un aporte de prueba y confirma que la fila llega a la hoja.

## Documentación

| Archivo | Qué contiene |
|---|---|
| `CLAUDE.md` | Reglas del proyecto, estructura y cómo probar |
| `PRODUCT.md` | Públicos, propósito, voz y principios |
| `DESIGN.md` | Paleta, tipografía y componentes |
| `docs/contenido.md` | Todos los textos de la web |
| `docs/google-sheets.md` | Cómo conectar el formulario y la votación a Google Sheets |
