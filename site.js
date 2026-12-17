const galleryLinks = [...document.querySelectorAll('.gallery-grid a')];
const dialog = document.querySelector('.lightbox');
const photo = dialog.querySelector('img');
const caption = dialog.querySelector('figcaption');
const photoCount = dialog.querySelector('.photo-count');
let current = 0;
let opener;

function showPhoto(index) {
  current = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[current];
  photo.src = link.href;
  photo.alt = link.querySelector('img').alt;
  caption.textContent = link.lastElementChild.firstChild.textContent.trim();
  photoCount.textContent = `${current + 1} de ${galleryLinks.length}`;
}

for (const [index, link] of galleryLinks.entries()) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(index);
    dialog.showModal();
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelector('.previous').addEventListener('click', () => showPhoto(current - 1));
dialog.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));

const service = document.querySelector('#service');
const brief = document.querySelector('#brief-text');
const copyButton = document.querySelector('.copy');
const status = document.querySelector('.copy-status');
const topics = {
  casco: 'la pintura de un casco',
  moto: 'la pintura de una moto o pieza',
  mural: 'un mural con aerografía',
};
let template = brief.value;

service.closest('.brief-controls').hidden = false;
copyButton.hidden = false;
service.addEventListener('change', () => {
  const nextTemplate = `Hola, Monkey Motos. Quiero consultar por ${topics[service.value]}. Mi idea es…`;
  if (brief.value === template) brief.value = nextTemplate;
  template = nextTemplate;
  status.textContent = '';
});
copyButton.addEventListener('click', async () => {
  if (!brief.value.trim()) {
    status.textContent = 'Escribí tu consulta antes de copiarla.';
    brief.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(brief.value);
    status.textContent = 'Consulta copiada.';
  } catch {
    brief.select();
    status.textContent = 'El texto quedó seleccionado. Podés copiarlo manualmente.';
  }
});
