const USER_NAME = "Ariq";
const USER_USERNAME = "riku_tetsuya_7Ml3";

const STORAGE_KEY = "expense-tracker-transactions";

/** @type {Array<{id:number, title:string, amount:number, date:string, type:string}>} */
let transactions = [];

function loadTransactions() {
  const raw = localStorage.getItem(STORAGE_KEY);
  transactions = raw ? JSON.parse(raw) : [];
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatRupiah(number) {
  return "Rp" + Number(number).toLocaleString("id-ID");
}

function setGreeting() {
  const greetingEl = document.querySelector(".tracker-header__greeting");
  greetingEl.textContent = `${USER_NAME} (${USER_USERNAME})`;
}

function createTransactionElement(transaction) {
  const container = document.createElement("div");
  container.setAttribute("data-testid", "transactionItem");
  container.classList.add("transaction-card");
  container.dataset.id = transaction.id;

  const title = document.createElement("h3");
  title.setAttribute("data-testid", "transactionItemTitle");
  title.textContent = transaction.title;

  const amount = document.createElement("p");
  amount.setAttribute("data-testid", "transactionItemAmount");
  amount.textContent = `Nominal: ${formatRupiah(transaction.amount)}`;

  const date = document.createElement("p");
  date.setAttribute("data-testid", "transactionItemDate");
  date.textContent = `Tanggal: ${transaction.date}`;

  const type = document.createElement("p");
  type.setAttribute("data-testid", "transactionItemType");
  type.textContent = `Tipe: ${transaction.type === "income" ? "Pemasukan" : "Pengeluaran"}`;

  const actions = document.createElement("div");
  actions.classList.add("transaction-card__actions");

  const editButton = document.createElement("button");
  editButton.setAttribute("data-testid", "transactionItemEditButton");
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () => startEdit(transaction.id));

  const editTypeButton = document.createElement("button");
  editTypeButton.setAttribute("data-testid", "transactionItemEditTypeButton");
  editTypeButton.type = "button";
  editTypeButton.textContent = "Ubah Tipe";
  editTypeButton.addEventListener("click", () => toggleType(transaction.id));

  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("data-testid", "transactionItemDeleteButton");
  deleteButton.type = "button";
  deleteButton.textContent = "Hapus";
  deleteButton.addEventListener("click", () => deleteTransaction(transaction.id));

  actions.append(editButton, editTypeButton, deleteButton);
  container.append(title, amount, date, type, actions);

  return container;
}

function renderTransactions(keyword = "") {
  const incomeList = document.getElementById("incomeList");
  const expenseList = document.getElementById("expenseList");

  while (incomeList.firstChild) incomeList.removeChild(incomeList.firstChild);
  while (expenseList.firstChild) expenseList.removeChild(expenseList.firstChild);

  const search = keyword.trim().toLowerCase();
  const filtered = search
    ? transactions.filter((t) => t.title.toLowerCase().includes(search))
    : transactions;

  filtered.forEach((t) => {
    const el = createTransactionElement(t);
    if (t.type === "income") {
      incomeList.appendChild(el);
    } else {
      expenseList.appendChild(el);
    }
  });

  updateDashboard();
}

function updateDashboard() {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalBalance = totalIncome - totalExpense;

  document.getElementById("totalIncome").textContent = formatRupiah(totalIncome);
  document.getElementById("totalExpense").textContent = formatRupiah(totalExpense);

  const balanceEl = document.getElementById("totalBalance");
  balanceEl.textContent = formatRupiah(totalBalance);

  // Ubah warna jika saldo negatif
  if (totalBalance < 0) {
    balanceEl.style.color = "crimson";
  } else {
    balanceEl.style.color = "var(--color-text)";
  }
}

function notifyDataChanged() {
  saveTransactions();
  document.dispatchEvent(new CustomEvent("transactions-updated"));
}

document.addEventListener("transactions-updated", () => {
  const searchInput = document.getElementById("searchInput");
  renderTransactions(searchInput.value);
});

function toggleType(id) {
  const transaction = transactions.find((t) => t.id === id);
  if (!transaction) return;
  transaction.type = transaction.type === "income" ? "expense" : "income";
  notifyDataChanged();
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  notifyDataChanged();
}

function startEdit(id) {
  const transaction = transactions.find((t) => t.id === id);
  if (!transaction) return;

  document.getElementById("transactionId").value = transaction.id;
  document.getElementById("title").value = transaction.title;
  document.getElementById("amount").value = transaction.amount;
  document.getElementById("date").value = transaction.date;
  document.getElementById("type").value = transaction.type;
  document.getElementById("submitButton").textContent = "Simpan Perubahan";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  document.getElementById("transactionForm").reset();
  document.getElementById("transactionId").value = "";
  document.getElementById("submitButton").textContent = "Catat Sekarang";
}

function handleSubmit(event) {
  event.preventDefault();

  const idField = document.getElementById("transactionId").value;
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const date = document.getElementById("date").value;
  const type = document.getElementById("type").value;

  if (!title || !amount || amount < 1) {
    alert("Judul transaksi tidak boleh kosong dan nominal minimal Rp1.");
    return;
  }

  if (idField) {
    const transaction = transactions.find((t) => String(t.id) === idField);
    if (transaction) {
      transaction.title = title;
      transaction.amount = amount;
      transaction.date = date;
      transaction.type = type;
    }
  } else {
    transactions.push({
      id: +new Date(),
      title,
      amount,
      date,
      type,
    });
  }

  notifyDataChanged();
  resetForm();
}

document.getElementById("transactionForm").addEventListener("submit", handleSubmit);
document.getElementById("searchInput").addEventListener("input", (e) => {
  renderTransactions(e.target.value);
});

loadTransactions();
setGreeting();
renderTransactions();