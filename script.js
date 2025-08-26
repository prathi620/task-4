let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editIndex = -1;

const entryForm = document.getElementById("entryForm");
const descriptionInput = document.getElementById("descriptionInput");
const amountInput = document.getElementById("amountInput");
const typeInput = document.getElementById("typeInput");
const entriesList = document.getElementById("entries");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("netBalance");

entryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const amountVal = parseFloat(amountInput.value);
    if (isNaN(amountVal) || amountVal <= 0) {
        alert("Please enter a valid amount (> 0)");
        return;
    }

    const entry = {
        description: descriptionInput.value.trim() || "(No description)",
        amount: amountVal,
        type: typeInput.value.toLowerCase() // match "income" / "expenses"
    };

    if (editIndex === -1) {
        entries.push(entry);
    } else {
        entries[editIndex] = entry;
        editIndex = -1;
    }

    localStorage.setItem("entries", JSON.stringify(entries));
    renderEntries();
    entryForm.reset();
});

function renderEntries() {
    const filter = document.querySelector('input[name="filter"]:checked').value;
    entriesList.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    entries.forEach((entry, index) => {
        if (filter === "all" || filter === entry.type) {
            const li = document.createElement("li");
            li.className = `entry ${entry.type}`;
            li.innerHTML = `
                <span>${entry.description} - ₹${entry.amount}</span>   
                <div>
                    <button onclick="editEntry(${index})">Edit</button>
                    <button onclick="deleteEntry(${index})">Delete</button>
                </div>
            `;
            entriesList.appendChild(li);
        }

        if (entry.type === "income") totalIncome += entry.amount;
        else totalExpense += entry.amount;
    });

    totalIncomeEl.textContent = totalIncome.toFixed(2);
    totalExpenseEl.textContent = totalExpense.toFixed(2);
    balanceEl.textContent = (totalIncome - totalExpense).toFixed(2);
}

function editEntry(index) {
    const entry = entries[index];
    descriptionInput.value = entry.description;
    amountInput.value = entry.amount;
    typeInput.value = entry.type;
    editIndex = index;
    descriptionInput.focus();
}

function deleteEntry(index) {
    if (!confirm("Delete this entry?")) return;
    entries.splice(index, 1);
    localStorage.setItem("entries", JSON.stringify(entries));
    renderEntries();
}

// Initial paint
renderEntries();
