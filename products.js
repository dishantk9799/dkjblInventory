let products = document.querySelector('.products');
function printData() {
    let JBLProducts = JSON.parse(localStorage.getItem("jblProducts"));
    let cards = '';
    JBLProducts.forEach((item, index) => {
        cards += `   <div class="product-card">
                <img src=${item.img} alt="JBL">
                <div class="card-content">
                    <h3>${item.productName}</h3>
                    <p class="category">Category: ${item.category}</p>
                    <p class="description">
                        ${item.description}
                    </p>
                    <div class="card-info">
                        <span class="price">₹${item.price}</span>
                        <span class="rating">⭐ ${item.rating}</span>
                    </div>
                    <p class="stock">Stock: <span class="stock-num">${item.stock}</span> Available</p>
                    <div class="card-actions">
                        <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
                        <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
                    </div>
                </div>
            </div>`
    });

    products.innerHTML = cards;
}

printData();


function deleteProduct(index) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    let products = JSON.parse(localStorage.getItem("jblProducts"));
    products.splice(index, 1);
    localStorage.setItem("jblProducts", JSON.stringify(products));
    printData();
}

function editProduct(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "index.html";
}