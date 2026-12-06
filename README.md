# Estela: web

Web del sistema Estela, un sistema físico para vivir con migraña organizado en cuatro ejes: Reconocer, Compartir, Cuidar y Pertenecer.

HTML, CSS y JavaScript sin frameworks ni paso de compilación: los archivos de esta carpeta son los que se publican.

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

## Documentación

| Archivo | Qué contiene |
|---|---|
| `CLAUDE.md` | Reglas del proyecto, estructura y cómo probar |
| `PRODUCT.md` | Públicos, propósito, voz y principios |
| `DESIGN.md` | Paleta, tipografía y componentes |
| `docs/contenido.md` | Todos los textos de la web |
| `docs/google-sheets.md` | Cómo conectar el formulario y la votación a Google Sheets |
