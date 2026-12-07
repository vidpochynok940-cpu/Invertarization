const modal = document.getElementById('modal');
const form = document.getElementById('form');

addBtn.addEventListener('click', () => modal.classList.add('open'));

document.getElementById('cancel').addEventListener('click', () => {
  modal.classList.remove('open');
});

// клик по тёмному фону закрывает модалку
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const tr = document.createElement('tr');
  tr.innerHTML = `<td></td><td></td><td>${pencil}</td>`;
  tr.children[0].textContent = form.name.value;
  tr.children[1].textContent = form.qty.value;
  tbody.appendChild(tr);

  form.reset();
  modal.classList.remove('open');
});