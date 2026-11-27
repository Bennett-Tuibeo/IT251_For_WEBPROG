// Geo Ledger - Mini Expense Tracker

// the expenses array
let expenses = [
  { id: 1, title: "Bug stew at Jolly's Bee", amount: 99, category: "Food" },
  { id: 2, title: "Stagway ticket to Maggies", amount: 6, category: "Transport" },
  { id: 3, title: "Morning Dew at Seven's Eleventh", amount: 25, category: "Food" },
  { id: 4, title: "Musubi's Petal To Go", amount: 50, category: "Other" },
];

let nextId = 5;

// get the things from the page
const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const filterSelect = document.getElementById("filter");
const errorText = document.getElementById("error");
const list = document.getElementById("expense-list");
const totalText = document.getElementById("total");

// adds up all the amounts
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

// shows everything on the page
function render() {
  const chosen = filterSelect.value;

  // filter by category
  const visible = expenses.filter((expense) => {
    return chosen === "All" || expense.category === chosen;
  });

  // turn each expense into html
  const rows = visible.map((expense) => {
    const { id, title, amount, category } = expense;

    const categoryClass = `category-${category.toLowerCase()}`;

    return `
      <div class="item">
        <div>
          <div>${title}</div>
          <div class="category ${categoryClass}">${category}</div>
        </div>
        <div>
          ${amount}<span class="geo"></span>
          <button class="remove" onclick="deleteExpense(${id})">x</button>
        </div>
      </div>
    `;
  });

  list.innerHTML = rows.join("");

  if (visible.length === 0) {
    list.innerHTML = "<p>No expenses here yet.</p>";
  }

  totalText.textContent = calculateTotal(visible);
}

// removes an expense
function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  render();
}

// when the form is submitted
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "") {
    errorText.textContent = "What did you spend on again?";
    return;
  }

  if (amount <= 0) {
    errorText.textContent = "You're not a magician, how much did it really cost?";
    return;
  }

  // add the new expense
  const newExpense = { id: nextId, title: title, amount: amount, category: category };
  nextId = nextId + 1;
  expenses = [...expenses, newExpense];

  errorText.textContent = "";
  form.reset();
  filterSelect.value = "All";
  render();
});

// when the filter changes
filterSelect.addEventListener("change", () => {
  render();
});

render();