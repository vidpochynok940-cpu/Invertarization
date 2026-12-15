const API_URL = 'http://127.0.0.1:5000/inventory'; //Адреса Flask-сервера. Винесена в змінну, щоб при зміні адреси правити лише одне місце.

let inventory = [];// Порожній масив. Тут лежить локальна копія списку пристроїв із сервера. Саме з неї renderTable малює таблицю.

const STATUS_LABELS = { //Об'єкт-словник «ключ: значення». Ключі збігаються з value в <option> форми, значення - український текст для користувача.
  scrapped: 'Списаний',
  working: 'Робочий',
  inRepair: 'У ремонті',
};

const tbody = document.getElementById('inventoryBody');
const modal = document.getElementById('modal');
const form = document.getElementById('deviceForm');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
let idToEdit = null;
const deleteModal = document.getElementById('deleteModal');
const deleteText = document.getElementById('deleteText');
let idToDelete = null;

// Захист від XSS: перетворює спецсимволи на безпечний текст
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderTable() {  //малювання таблиці
  tbody.innerHTML = inventory
    .map((item) => {
      const status = STATUS_LABELS[item.writtenOff] ?? item.writtenOff;

      return `
        <tr>
          <td>${item.ID}</td>
          <td>${escapeHtml(item.number)}</td>
          <td>${escapeHtml(item.name)}</td>
          <td>${escapeHtml(status)}</td>
          <td><button class="edit-btn" data-id="${item.ID}">Редагувати</button></td>
          <td><button class="delete-btn" data-id="${item.ID}">Видалити</button></td>
        </tr>
      `;
    })
    .join('');
}

async function loadInventory() {  //loadInventory - завантаження даних із сервера
  try {
    const response = await fetch(API_URL);
    inventory = await response.json();
    renderTable();
  } catch (error) {
    console.error('Помилка завантаження:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadInventory);

function openModal() {
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  form.reset();
}

function openEditModal(id) {
  const item = inventory.find((i) => i.ID === id);
  if (!item) return;

  idToEdit = id;
  editForm.elements.number.value = item.number;
  editForm.elements.name.value = item.name;
  editForm.elements.writtenOff.value = item.writtenOff;
  editModal.hidden = false;
}

function closeEditModal() {
  editModal.hidden = true;
  editForm.reset();
  idToEdit = null;
}

editForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = idToEdit;
  if (id === null) return;

  const updatedData = {
    number: editForm.elements.number.value,
    name: editForm.elements.name.value,
    writtenOff: editForm.elements.writtenOff.value,
  };

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    });

    if (response.ok) {
      const updated = await response.json();
      inventory = inventory.map((item) => (item.ID === id ? updated : item));
      renderTable();
      closeEditModal();
    } else {
      console.error('Не вдалося зберегти, статус:', response.status);
    }
  } catch (error) {
    console.error('Помилка редагування:', error);
  }
});


function openDeleteModal(id) {
  const item = inventory.find((i) => i.ID === id);
  idToDelete = id;
  deleteText.textContent = `Ви впевнені, що хочете видалити "${item.name}" ?`;
  deleteModal.hidden = false;
}

function closeDeleteModal() {
  deleteModal.hidden = true;
  idToDelete = null;
}

async function deleteDevice() {
  const id = idToDelete;
  if (id === null) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

    if (response.ok) {
      inventory = inventory.filter((item) => item.ID !== id);
      renderTable();
    } else {
      console.error('Не вдалося видалити, статус:', response.status);
    }
  } catch (error) {
    console.error('Помилка видалення:', error);
  }

  closeDeleteModal();
}


document.getElementById('openModal').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelButton').addEventListener('click', closeModal);
document.getElementById('closeEditModal').addEventListener('click', closeEditModal);
document.getElementById('cancelEdit').addEventListener('click', closeEditModal);
document.getElementById('confirmDelete').addEventListener('click', deleteDevice);
document.getElementById('cancelDelete').addEventListener('click', closeDeleteModal);


form.addEventListener('submit', async (e) => { //Відправка форми
  e.preventDefault();

  const newItem = {
    number: form.elements.number.value,
    name: form.elements.name.value,
    writtenOff: form.elements.writtenOff.value,
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });

    const created = await response.json();
    inventory.push(created);
    inventory.sort((a, b) => a.ID - b.ID);
    renderTable();
    closeModal();
  } catch (error) {
    console.error('Помилка додавання:', error);
  }
});

// Обробник кліків
tbody.addEventListener('click', (e) => {
  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains('delete-btn')) {
    openDeleteModal(id);
  }

  if (e.target.classList.contains('edit-btn')) {
    openEditModal(id);
  }
});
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


// inventory.map((item) => {})