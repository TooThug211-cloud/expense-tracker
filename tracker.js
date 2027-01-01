"use strict";
// 2. Connect HTML Elements
const Form = document.querySelector("#TransactionForm");
const TotalBalance = document.querySelector("#totalbalance");
const TotalincomeDisplay = document.querySelector("#totalincome");
const TotalexpensesDisplay = document.querySelector("#totalexpenses");
const TransactionName = document.querySelector("#transactionname");
const TransactionAmount = document.querySelector("#transactionamount");
const TransactionType = document.querySelector("#transactiontype");
const TransactionList = document.querySelector("#transactionlist");
// 3. Create Empty Transactions Array
let transactions = [];
// 4. Function to Display Transactions
function displayTransaction() {
    TransactionList.innerHTML = transactions.map((transaction) => {
        return `
            <div class="transaction">

                <span>${transaction.name}</span>

                <span>#${transaction.amount}</span>

                <span>${transaction.type}</span>

                <button class="delete-btn" data-id="${transaction.id}">
                    Delete
                </button>

            </div>
        `;
    }).join("");
}
// 5. Function to Calculate Income, Expenses and Balance
function updateSummary() {
    // Calculate Total Income
    const totalincome = transactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);
    // Calculate Total Expenses
    const totalexpenses = transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);
    // Calculate Balance
    const balance = totalincome - totalexpenses;
    // Display Financial Summary
    TotalincomeDisplay.textContent = `Total Income: #${totalincome}`;
    TotalexpensesDisplay.textContent = `Total Expenses: #${totalexpenses}`;
    TotalBalance.textContent = `Total Balance: #${balance}`;
}
// 6. Add Transaction Event Listener
Form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Create Transaction Object
    const transaction = {
        id: Date.now(),
        name: TransactionName.value,
        amount: Number(TransactionAmount.value),
        type: TransactionType.value
    };
    // Add Transaction to Array
    transactions.push(transaction);
    // Update Transaction History
    displayTransaction();
    // Update Financial Summary
    updateSummary();
    // Clear Input Fields
    TransactionName.value = "";
    TransactionAmount.value = "";
    TransactionType.value = "";
});
// 7. Delete Transaction Event Listener
TransactionList.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("delete-btn")) {
        const id = Number(target.dataset.id);
        // Remove Selected Transaction
        transactions = transactions.filter((transaction) => {
            return transaction.id !== id;
        });
        // Update Transaction History
        displayTransaction();
        // Update Financial Summary
        updateSummary();
    }
});
// 8. Display Initial Values
displayTransaction();
updateSummary();
