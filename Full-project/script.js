
// ================= TODO APP =================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        taskList.innerHTML += 
        `<li>${task} 
        <button onclick="deleteTask(${index})">Delete</button>
        </li>`;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() !== "") {
        tasks.push(input.value);
        input.value = "";
        displayTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

displayTasks();


// ================= PRODUCT LIST =================

let products = [
    {name: "Laptop", category: "electronics", price: 500},
    {name: "Phone", category: "electronics", price: 300},
    {name: "Shirt", category: "clothing", price: 40},
    {name: "Jeans", category: "clothing", price: 60}
];

function displayProducts(list) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <h4>${product.name}</h4>
                <p>Category: ${product.category}</p>
                <p>₹${product.price}</p>
            </div>
        `;
    });
}

function filterProducts() {
    let category = document.getElementById("categoryFilter").value;

    if (category === "all") {
        displayProducts(products);
    } else {
        let filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function sortProducts() {
    let option = document.getElementById("sortOption").value;
    let sorted = [...products];

    if (option === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (option === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
}

displayProducts(products);