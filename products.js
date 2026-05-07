function renderProducts() {
    let html = "";

    products.forEach((product) => {
        const buttonHtml = product.isAvailable && product.qty > 0 
            ? '<button class="add-button" data-name="' + product.name + '" data-price="' + product.price + '">Add</button>'
            : '<button class="add-button disabled" disabled>Sold Out</button>';
        
        html += `
        <div class="product-card">
            <img src="${product.image}" class="product-img">
            <div class="product-name">${product.name}</div>
            <div class="product-price">₱${product.price}</div>
            <div>Stock: ${product.qty}</div>
            ${buttonHtml}
        </div>
        `;
    });

    document.getElementById("product-parent").innerHTML = html;

    document.querySelectorAll(".add-button:not(.disabled)").forEach((button) => {
        button.addEventListener("click", function() {
            addToCart(this.getAttribute("data-name"), parseInt(this.getAttribute("data-price")));
        });
    });
}

renderProducts();