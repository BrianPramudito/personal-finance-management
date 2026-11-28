
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");

// FORMAT RUPIAH
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);
}

// AMBIL DATA DARI LOCAL STORAGE
let transactions = JSON.parse(
    localStorage.getItem("financeTransactions")
) || [];

// SIMPAN DATA
function saveTransactions() {
    localStorage.setItem(
        "financeTransactions",
        JSON.stringify(transactions)
    );
}

// TAMPILKAN DASHBOARD
function updateDashboard() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    totalIncome.textContent = formatRupiah(income);
    totalExpense.textContent = formatRupiah(expense);
    totalBalance.textContent = formatRupiah(income - expense);
}

// TAMPILKAN RIWAYAT
function displayTransactions() {
    transactionList.innerHTML = "";

    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";

    transactions.forEach(transaction => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = transaction.description;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const typeCell = document.createElement("td");
        typeCell.textContent =
            transaction.type === "income"
                ? "Pemasukan"
                : "Pengeluaran";

        const amountCell = document.createElement("td");
        amountCell.textContent = formatRupiah(transaction.amount);
        amountCell.style.color =
            transaction.type === "income" ? "#16a34a" : "#dc2626";

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            nameCell,
            categoryCell,
            dateCell,
            typeCell,
            amountCell,
            actionCell
        );

        transactionList.appendChild(row);
    });
}

// TAMBAH TRANSAKSI
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description || !Number.isSafeInteger(amount) ||
        amount <= 0 || !type || !category || !date) {
        alert("Mohon isi semua data dengan benar.");
        return;
    }

    const transaction = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();
    updateDashboard();

    transactionForm.reset();

    alert("Transaksi berhasil disimpan!");
});

// HAPUS TRANSAKSI
function deleteTransaction(id) {
    const confirmation = confirm(
        "Apakah kamu yakin ingin menghapus transaksi ini?"
    );

    if (!confirmation) return;

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    displayTransactions();
    updateDashboard();
}

// TAMPILKAN DATA SAAT HALAMAN DIBUKA
displayTransactions();
updateDashboard();
