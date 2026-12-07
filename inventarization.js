const modal = document.getElementById('modal');

document.getElementById('openModal').addEventListener('click', () => {
  modal.hidden = false;
});

document.getElementById('closeModal').addEventListener('click', () => {
  modal.hidden = true;
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modal.hidden = true;
});

document.getElementById('deviceForm').addEventListener('submit', (e) => {
  e.preventDefault();
  modal.hidden = true;
  e.target.reset();
});