# Práctica 5 — Álbum de fotos (JavaScript + eventos)

## Estructura del proyecto
```
foto_album_practica5/
├── foto.html
├── styles/
│   └── foto.css
├── js/
│   ├── foto-list.js
│   └── foto.js
└── images/   ← coloca aquí tus fotografías
```

## Pasos para ejecutar
1. Coloca tus imágenes dentro de `images/` y **edita** `js/foto-list.js` reemplazando los `src` por los nombres reales (por ejemplo `images/montana.jpg`).
2. Abre `foto.html` con tu navegador (doble click o arrastra el archivo a una ventana del navegador).
3. Haz clic en cualquier miniatura para abrir el **modal**. Clic fuera de la imagen o `Esc` para cerrar.

## Puntos cubiertos según la práctica
- Dos vistas en el mismo HTML: `#album-view` (miniaturas) y `#modal-view` (foto grande, overlay), esta última **oculta por defecto** con `display: none`.
- Hoja de estilos `styles/foto.css` enlazada desde el HTML.
- Scripts `js/foto-list.js` (datos) y `js/foto.js` (lógica de eventos) enlazados desde el HTML.
- Poblado dinámico del álbum iterando `PHOTO_LIST` y creando `<img>` para cada miniatura.
- Evento de clic: se crea una **nueva** `<img>` con el mismo `src`, se inyecta en `#modal-view` y se **muestra**.
- Se desactiva el scroll del `body` con la clase `.no-scroll { overflow: hidden; }` y, adicionalmente,
  se fija la posición vertical del modal con `modalView.style.top = window.pageYOffset + 'px';`.
- Cierre del modal por clic en el overlay o presionando `Esc`, revirtiendo los cambios y limpiando el contenido (`innerHTML = ''`).

## Extras opcionales agregados
- Diseño responsivo con **CSS Grid** para las miniaturas.
- Imágenes con `loading="lazy"` y `decoding="async"` para rendimiento.
- Soporte básico de teclado (abrir con `Enter` o `Espacio`; cerrar con `Esc`).
- Accesibilidad mínima con `role="dialog"` y `aria-modal="true"`.
