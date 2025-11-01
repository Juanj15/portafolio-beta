# Portafolio - Entrega

Proyecto: Portafolio web personal preparado para publicación.

Estructura:

```
portafolio/
├── index.html
├── projects.html
├── css/styles.css
├── js/scripts.js
├── img/ (imágenes de ejemplo)
└── lib/ (opcional: colocar aquí Bootstrap/jQuery/FontAwesome localmente)
```

Cómo probar localmente

1) Abrir `index.html` y `projects.html` en un navegador moderno (no requiere servidor)

2) Recomendado: usar Live Server (VSCode) o un pequeño servidor HTTP:

```powershell
# desde la carpeta portafolio
python -m http.server 8000
# luego abrir http://localhost:8000
```

Bibliotecas

Las páginas usan CDNs para Bootstrap, jQuery y FontAwesome. Si prefieres tener las librerías localmente, descarga los assets y colócalos en la carpeta `lib/` y actualiza los enlaces en los HTML.

Publicación

GitHub Pages (opción rápida):

1) Crear repositorio y subir el contenido de la carpeta `portafolio` (puedes subir como raíz del repo o en una carpeta). 
2) En Settings > Pages seleccionar la rama `main` y la carpeta `/(root)` si tu sitio es raíz, o `/portafolio` si subiste la carpeta.

Netlify (opción simple):

1) Crear cuenta en Netlify y vincular tu repositorio GitHub.
2) Configurar el directorio de publicación: si el sitio está en la raíz del repo deja `/.` o si está dentro de `portafolio` pon `portafolio`.

Notas

- Los videos en `projects.html` están embebidos desde YouTube. Botones abren un modal y el video se detiene al cerrar.
- Personaliza textos, imágenes y enlaces con tu información real.
