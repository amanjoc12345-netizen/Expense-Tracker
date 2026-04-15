const balance = document.getElementById("balance");
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

let transactions = [];

// ADD DOM
function addTransactionDom(transaction){
    const sign = transaction.amount < 0 ? "-" : "+";

    const item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between align-items-center";

    item.innerHTML = `
      ${transaction.text}
      <span class="${transaction.amount < 0 ? 'text-danger' : 'text-success'}">
        ${sign}Rs.${Math.abs(transaction.amount)}
      </span>
      <button class="btn btn-sm btn-danger" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

// UPDATE VALUES
function updateValues(){
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

    const expense = (
        amounts
        .filter(item => item < 0)
        .reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerText = `Rs.${total}`;
    money_plus.innerText = `+Rs.${income}`;
    money_minus.innerText = `-Rs.${expense}`;
}

// REMOVE
function removeTransaction(id){
    transactions = transactions.filter(t => t.id !== id);
    init();
}

// ADD
function addTransaction(e){
    e.preventDefault();

    if(text.value === "" || amount.value === ""){
        alert("Enter all fields");
        return;
    }

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: type.value === "income"
            ? +amount.value
            : -Math.abs(amount.value)
    };

    transactions.push(transaction);

    init();

    text.value = "";
    amount.value = "";
}

// INIT
function init(){
    list.innerHTML = "";
    transactions.forEach(addTransactionDom);
    updateValues();
}

// EVENT
form.addEventListener("submit", addTransaction);

init();