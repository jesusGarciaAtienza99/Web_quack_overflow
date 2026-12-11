# web_quack_overflow

Web estática de QuackOverflow: Jacinto, un pato dev creando un entrenador de ciclismo con IA, desde cero y en público.

Sin servidor, sin base de datos y sin alojar vídeos. Los vídeos semanales se enlazan a YouTube, TikTok e Instagram.

## Archivos

- `index.html` — página principal, Jacinto explicando el proyecto
- `styles.css` — estilos, fondo azul oscuro `#0f172a`, amarillo QuackOverflow
- `app.js` — lee `videos.json` y genera las tarjetas de vídeos semanales
- `videos.json` — datos de los vídeos semanales
- La imagen de Jacinto dev va incrustada en `index.html` como data URI, para que la web sea un solo despliegue sin binarios sueltos.

## Añadir un vídeo semanal

Edita `videos.json` y añade una entrada a la lista `videos`:

```json
{
  "videos": [
    {
      "semana": 1,
      "titulo": "Conectando a Strava",
      "fecha": "2026-12-13",
      "descripcion": "Ya leo Strava de verdad: actividades, detalle y series temporales, sin enviar datos sensibles completos al LLM.",
      "youtube": "https://www.youtube.com/watch?v=VIDEO_ID",
      "tiktok": "https://www.tiktok.com/@quackoverflow/video/VIDEO_ID",
      "instagram": "https://www.instagram.com/reel/VIDEO_ID/",
      "portada": "assets/semana-1.jpg"
    }
  ]
}
```

Todos los enlaces son opcionales: deja fuera el que aún no tengas. La portada también es opcional. La web muestra los vídeos de más reciente a más antiguo.

## Publicar con GitHub Pages

1. Sube estos archivos al repositorio `web_quack_overflow`.
2. En GitHub: Settings → Pages → Deploy from a branch → `main` / root.
3. La web quedará en `https://jesusGarciaAtienza99.github.io/web_quack_overflow/`.
