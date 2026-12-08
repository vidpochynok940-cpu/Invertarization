const modal = document.getElementById('modal');
const form = document.getElementById('deviceForm');

function openModal() {
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  form.reset();
}

document.getElementById('openModal').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelButton').addEventListener('click', closeModal);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const number = form.elements.number.value;
  const name = form.elements.name.value;
  const writtenOff = form.elements.writtenOff.value;

  // if (choice === 'add') {
  //   console.log('Додаємо:', number, name, writtenOff);
  // }

  closeModal();
  console.log('Форма відправлена', { number, name, writtenOff });
});