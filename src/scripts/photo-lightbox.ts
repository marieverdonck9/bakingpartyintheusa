const dialog = document.querySelector<HTMLDialogElement>("[data-lightbox]");
const image = document.querySelector<HTMLImageElement>("[data-enlarged]");
const buttons = document.querySelectorAll<HTMLButtonElement>("[data-photo]");

if (dialog && image) {
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const { photo = "", alt = "", width, height } = button.dataset;
      image.removeAttribute("src");
      image.width = Number(width);
      image.height = Number(height);
      image.alt = alt;
      image.src = photo;
      dialog.showModal();
    });
  }
  dialog.addEventListener("click", () => {
    dialog.close();
  });
}
