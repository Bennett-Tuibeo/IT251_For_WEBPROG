// Geo Ledger - Mini Expense Tracker

// the expenses array
let expenses = [
  { id: 1, title: "Bug stew at Dirtmouth", amount: 85, category: "Food" },
  { id: 2, title: "Stagway ticket", amount: 140, category: "Transport" },
  { id: 3, title: "Map from Cornifer", amount: 40, category: "Other" },
  { id: 4, title: "Lumafly Lantern", amount: 1800, category: "Other" },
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

// classic function: adds up all the amounts
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

// classic function: shows everything on the page
function render() {
  const chosen = filterSelect.value;

  // filter by category
  const visible = expenses.filter((expense) => {
    return chosen === "All" || expense.category === chosen;
  });

  // turn each expense into html
  const rows = visible.map((expense) => {
    const { id, title, amount, category } = expense;

    return `
      <div class="item">
        <div>
          <div>${title}</div>
          <div class="category">${category}</div>
        </div>
        <div>
          ${amount}<span class="coin"></span>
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

// classic function: removes an expense
function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  render();
}

// when the form is submitted (arrow function)
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "") {
    errorText.textContent = "Please enter a title.";
    return;
  }

  if (amount <= 0) {
    errorText.textContent = "Amount must be greater than 0.";
    return;
  }

  // add the new expense with spread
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