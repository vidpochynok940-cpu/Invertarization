const inventory = [];


document.addEventListener('DOMContentLoaded', () => {
  fetch('http://127.0.0.1:5000/inventory')
    .then(response => response.json())
    .then(data => {
      console.log('Devices:', data);
      inventory.push(data);
    });
});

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
   // console.log('Додаємо:', number, name, writtenOff);
  //}

  closeModal();
  //console.log('Форма відправлена', { number, name, writtenOff });
  //http://127.0.0.1:5000/
  // fetch('http://127.0.0.1:5000/', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json'
  //   },
  //   body: JSON.stringify({ number, name, writtenOff })
  // });  
  //url: 'http://127.0.0.1:5000/'...
});

// inventory.map((item) => {})