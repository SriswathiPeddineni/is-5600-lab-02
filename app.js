document.addEventListener('DOMContentLoaded', () => {
  // Parse the JSON data
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  // Generate user list on the sidebar
  generateUserList(userData, stocksData);

  // Get form and button elements
  const saveButton = document.querySelector('#saveButton');
  const deleteButton = document.querySelector('#deleteButton');

  // Register the event listener on the save button
  saveButton.addEventListener('click', (e) => {
    e.preventDefault();
    const id = document.querySelector('#userID').value;

    const user = userData.find((u) => u.id == id);
    if (user) {
      user.user.firstname = document.querySelector('#firstname').value;
      user.user.lastname = document.querySelector('#lastname').value;
      user.user.address = document.querySelector('#address').value;
      user.user.city = document.querySelector('#city').value;
      user.user.email = document.querySelector('#email').value;

      generateUserList(userData, stocksData);
    }
  });

  // Register delete event
  deleteButton.addEventListener('click', (e) => {
    e.preventDefault();
    const userId = document.querySelector('#userID').value;

    const index = userData.findIndex((u) => u.id == userId);
    if (index !== -1) {
      userData.splice(index, 1);
      generateUserList(userData, stocksData);
      document.querySelector('#userForm').reset();
      document.querySelector('.portfolio-list').innerHTML = '';
    }
  });
});

/* Generate User List */
function generateUserList(users, stocks) {
  const userList = document.querySelector('.user-list');
  userList.innerHTML = '';

  users.map(({ user, id }) => {
    const li = document.createElement('li');
    li.innerText = `${user.lastname}, ${user.firstname}`;
    li.setAttribute('id', id);
    userList.appendChild(li);
  });

  // ✅ Avoid multiple event listeners
  userList.onclick = (event) => handleUserListClick(event, users, stocks);
}

/* Handle user click */
function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  const user = users.find((u) => u.id == userId);
  populateForm(user);
  renderPortfolio(user, stocks);
}

/* Fill form */
function populateForm(data) {
  const { user, id } = data;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

/* Portfolio Display */
function renderPortfolio(user, stocks) {
  const { portfolio } = user;
  const portfolioDetails = document.querySelector('.portfolio-list');
  portfolioDetails.innerHTML = '';

  portfolio.map(({ symbol, owned }) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <p><strong>Symbol:</strong> ${symbol}</p>
      <p><strong>Shares:</strong> ${owned}</p>
      <button id="${symbol}">View</button>
      <hr>
    `;
    portfolioDetails.appendChild(div);
  });

  portfolioDetails.onclick = (event) => {
    if (event.target.tagName === 'BUTTON') {
      viewStock(event.target.id, stocks);
    }
  };
}

/* View stock details */
function viewStock(symbol, stocks) {
  const stock = stocks.find((s) => s.symbol == symbol);
  if (stock) {
    document.querySelector('#stockName').textContent = stock.name;
    document.querySelector('#stockSector').textContent = stock.sector;
    document.querySelector('#stockIndustry').textContent = stock.subIndustry;
    document.querySelector('#stockAddress').textContent = stock.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
  }
}
