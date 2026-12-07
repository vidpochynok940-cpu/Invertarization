const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');

openBtn.addEventListener('click', () => {
  modal.hidden = false;
});

closeBtn.addEventListener('click', () => {
  modal.hidden = true;
});