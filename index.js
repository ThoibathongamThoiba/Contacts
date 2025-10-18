 const addBtn = document.getElementById('addBtn');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const contactList = document.getElementById('contactList');
const searchInput = document.getElementById('search');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function renderContacts(list = contacts) {
  contactList.innerHTML = '';
  list.forEach((contact, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="contact-info">
        <span class="contact-name">${contact.name}</span>
        <span class="contact-phone"><a href="tel:${contact.phone}">${contact.phone}</a></span>
      </div>
      <button class="delete-btn" onclick="deleteContact(${index})">Delete</button>
    `;
    contactList.appendChild(li);
  });
}

function addContact() {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) {
    alert("Please enter both name and phone number!");
    return;
  }

  const newContact = { name, phone };
  contacts.push(newContact);
  localStorage.setItem('contacts', JSON.stringify(contacts));
  
  nameInput.value = '';
  phoneInput.value = '';
  renderContacts();
}

function deleteContact(index) {
  contacts.splice(index, 1);
  localStorage.setItem('contacts', JSON.stringify(contacts));
  renderContacts();
}

function searchContacts() {
  const term = searchInput.value.toLowerCase();
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(term) || c.phone.includes(term)
  );
  renderContacts(filtered);
}

addBtn.addEventListener('click', addContact);
searchInput.addEventListener('input', searchContacts);


renderContacts();
