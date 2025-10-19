// =============================================
// foto.js — Lógica de la práctica
//   1) Poblar #album-view con <img> de PHOTO_LIST
//   2) Al hacer clic en una miniatura:
//        - Crear otra <img> grande en #modal-view
//        - Mostrar el modal
//        - Fijar modalView.style.top = window.pageYOffset + "px"
//        - Agregar .no-scroll al <body>
//   3) Cerrar modal al hacer clic en el overlay o presionar Esc.
//   4) Al cerrar: vaciar innerHTML del modal y quitar .no-scroll
// =============================================

(function () {
  const albumView = document.getElementById("album-view");
  const modalView = document.getElementById("modal-view");
  const closeBtn  = document.getElementById("close-btn");
  const body      = document.body;

  // Rellena la vista del álbum
  function renderAlbum() {
    if (!Array.isArray(PHOTO_LIST)) return;
    albumView.innerHTML = ""; // limpio por si se vuelve a llamar

    PHOTO_LIST.forEach((p, idx) => {
      const img = document.createElement("img");
      img.className = "thumb";
      img.loading = "lazy";
      img.decoding = "async";
      img.src = p.src;
      img.alt = p.alt || `foto ${idx+1}`;
      img.tabIndex = 0; // accesible con teclado
      img.addEventListener("click", () => openModal(p));
      img.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openModal(p);
        }
      });
      albumView.appendChild(img);
    });
  }

  // Abre el modal con la imagen seleccionada
  function openModal(photo) {
    // crea una nueva <img> para el modal
    const big = document.createElement("img");
    big.src = photo.src;
    big.alt = photo.alt || "fotografía ampliada";

    // limpia y agrega
    modalView.innerHTML = "";
    modalView.appendChild(big);

    // muestra overlay
    modalView.classList.add("is-visible");
    modalView.setAttribute("aria-hidden", "false");

    // bloquea scroll del body
    body.classList.add("no-scroll");

    // “anclar” el modal al alto del scroll actual
    modalView.style.top = window.pageYOffset + "px";

    // cierra al hacer clic en el overlay
    modalView.addEventListener("click", handleOverlayClick);
    // cierra con tecla Escape
    document.addEventListener("keydown", handleEsc, { once: true });
  }

  function handleOverlayClick(e) {
    // evita cerrar si hacen clic directo en la imagen
    if (e.target && e.target.tagName.toLowerCase() === "img") return;
    closeModal();
  }

  function handleEsc(e) {
    if (e.key === "Escape") closeModal();
  }

  function closeModal() {
    modalView.classList.remove("is-visible");
    modalView.setAttribute("aria-hidden", "true");
    // vuelve a habilitar el scroll
    body.classList.remove("no-scroll");
    // limpia la imagen inyectada
    modalView.innerHTML = "";
    // limpia listeners de clic (defensivo)
    modalView.removeEventListener("click", handleOverlayClick);
  }

  // inicializa
  renderAlbum();
})();
