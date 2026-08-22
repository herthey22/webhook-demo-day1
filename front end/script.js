// This script is linked from stock.html only.
// It safely does nothing if the stock elements aren't on the page.

const mockStockData = [
    { name: "Carton of Indomie", inStock: true, quantity: 42 },
    { name: "Carton of Sugar", inStock: false, quantity: 0 },
    { name: "Bag of Rice", inStock: true, quantity: 7 },
];

const statusEl = document.getElementById("status");
const stockListEl = document.getElementById("stockList");
const refreshBtn = document.getElementById("refreshBtn");

if (statusEl && stockListEl && refreshBtn) {

    /* function loadStock() {
         statusEl.textContent = "Loading...";
         stockListEl.innerHTML = "";
 
         setTimeout(() => {
             statusEl.textContent = "Last updated: " + new Date().toLocaleTimeString();
             renderStock(mockStockData);
         }, 400);
     }*/

    function loadStock() {
        statusEl.textContent = "Loading...";
        stockListEl.innerHTML = "";

        fetch('http://localhost:3000/stock')
            .then(res => res.json())
            .then(data => {
                statusEl.textContent = "Last updated: " + new Date().toLocaleTimeString();
                renderStock(data);
            })
            .catch(err => {
                statusEl.textContent = "Error loading stock — is the server running?";
                console.error(err);
            });
    }

    function renderStock(items) {
        stockListEl.innerHTML = "";

        items.forEach(item => {
            const row = document.createElement("div");
            row.className = "item";

            const statusClass = item.inStock ? "in-stock" : "out-of-stock";
            const statusText = item.inStock ? `In stock · ${item.quantity}` : "Out of stock";

            row.innerHTML = `
                <span class="item-name">${item.name}</span>
                <span class="badge ${statusClass}">${statusText}</span>
            `;

            stockListEl.appendChild(row);
        });
    }

    refreshBtn.addEventListener("click", loadStock);
    loadStock();
}
