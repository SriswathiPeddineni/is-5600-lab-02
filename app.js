document.addEventListener('DOMContentLoaded', () => {
  // Parse JSON data
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  // Display users when page loads
  generateUserList(userData, stocksData);

  // Buttons
  const saveButton = document.querySelector('#btnSave');
  const deleteButton = document.querySelector('#btnDelete');

  // Save user event
  saveButton.addEventListener('click', (e) => {
    e.preventDefault();
    const id = document.querySelector('#userID').value;
    const user = userData.find(u => u.id == id);
    if (!user) return;

    user.user.firstname = document.querySelector('#firstname').value;
    user.user.lastname = document.querySelector('#lastname').value;
    user.user.address = document.querySelector('#address').value;
    user.user.city = document.querySelector('#city').value;
    user.user.email = document.querySelector('#email').value;

    generateUserList(userData, stocksData);
  });

  // Delete user event
  deleteButton.addEventListener('click', (e) => {
    e.preventDefault();
    const id = document.querySelector('#userID').value;
    const index = userData.findIndex(u => u.id == id);

    if (index !== -1) {
      userData.splice(index, 1);
      generateUserList(userData, stocksData);

      // Clear form + portfolio + stock panel
      document.querySelector('.userEntry').reset();
      document.querySelector('.portfolio-list').innerHTML = `
        <h3>Symbol</h3><h3># Shares</h3><h3>Actions</h3>
      `;
      document.querySelector('#stockName').textContent = '';
      document.querySelector('#stockSector').textContent = '';
      document.querySelector('#stockIndustry').textContent = '';
      document.querySelector('#stockAddress').textContent = '';
      document.querySelector('#logo').src = '';
    }
  });
});

/**
 * Generate the user list
 */
function generateUserList(users, stocks) {
  const userList = document.querySelector('.user-list');
  userList.innerHTML = '';

  users.forEach(({ user, id }) => {
    const li = document.createElement('li');
    li.innerText = `${user.lastname}, ${user.firstname}`;
    li.setAttribute('id', id);
    userList.appendChild(li);
  });

  // Handle user click
  userList.addEventListener('click', (e) => handleUserListClick(e, users, stocks));
}

/**
 * Handle user click — show form + portfolio
 */
function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  const user = users.find((u) => u.id == userId);
  populateForm(user);
  renderPortfolio(user, stocks);
}

/**
 * Fill form with user info
 */
function populateForm(data) {
  const { user, id } = data;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

/**
 * Display user's portfolio
 */
function renderPortfolio(user, stocks) {
  const container = document.querySelector('.portfolio-list');
  container.innerHTML = `
    <h3>Symbol</h3>
    <h3># Shares</h3>
    <h3>Actions</h3>
  `;

  user.portfolio.forEach(({ symbol, owned }) => {
    const row = document.createElement('div');
    row.className = 'portfolio-row';

    row.innerHTML = `
      <p>${symbol}</p>
      <p>${owned}</p>
      <button id="${symbol}">View</button>
    `;
    container.appendChild(row);
  });

  // Click view stock
  container.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      viewStock(e.target.id, stocks);
    }
  });
}

/**
 * Display stock details
 */
function viewStock(symbol, stocks) {
  const stock = stocks.find((s) => s.symbol == symbol);
  if (!stock) return;

  document.querySelector('#stockName').textContent = stock.name;
  document.querySelector('#stockSector').textContent = stock.sector;
  document.querySelector('#stockIndustry').textContent = stock.subIndustry;
  document.querySelector('#stockAddress').textContent = stock.address;
  document.querySelector('#logo').src = `logos/${symbol}.svg`;
}
