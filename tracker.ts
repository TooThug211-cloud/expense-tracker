// 1. Create Transaction Interface
interface Transaction {
    id: number;
    name: string;
    amount: number;
    type: "income" | "expense";
}

// 2. Connect HTML Elements
const Form = document.querySelector("#TransactionForm") as HTMLFormElement;

const TotalBalance = document.querySelector("#totalbalance") as HTMLParagraphElement;

const TotalincomeDisplay = document.querySelector("#totalincome") as HTMLElement;

const TotalexpensesDisplay = document.querySelector("#totalexpenses") as HTMLElement;

const TransactionName = document.querySelector("#transactionname") as HTMLInputElement;

const TransactionAmount = document.querySelector("#transactionamount") as HTMLInputElement;

const TransactionType = document.querySelector("#transactiontype") as HTMLSelectElement;

const TransactionList = document.querySelector("#transactionlist") as HTMLDivElement;


// 3. Create Empty Transactions Array
let transactions: Transaction[] = [];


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
Form.addEventListener("submit", (event: SubmitEvent) => {

    event.preventDefault();


    // Create Transaction Object
    const transaction: Transaction = {

        id: Date.now(),

        name: TransactionName.value,

        amount: Number(TransactionAmount.value),

        type: TransactionType.value as "income" | "expense"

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

    const target = event.target as HTMLElement;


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









