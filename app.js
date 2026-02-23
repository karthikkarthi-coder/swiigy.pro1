const productSection = document.getElementById("productpage");
const cartcount = document.querySelector(".cart-count");
const modalDiv = document.getElementById("mymodal");
const tbody = document.getElementById("tbody");

let carItems = [];

function loadstockProducts() {
    fetch('http://localhost:5000/api/products')  // Fetch products from backend
        .then(response => response.json())     // Parse the JSON response
        .then(products => {
            let output = "";
            products.forEach((product) => {
                output += `
                    <div>
                        <div id="combo">
                            <img class="come img_fluid" src="${product.image}" alt="">
                            <div class="ofe">
                                <h2>${product.name}</h2>
                                <span>$${product.price}</span>
                                <i class="fa-solid fa-star" style="color: #63E6BE;">${product.rating}</i>
                                <h4>Some description for ${product.name} (Adjust as needed)</h4>
                            </div>
                        </div>
                        <div id="combo">
                            <button class="btn btnProduct data" data-id="${product._id}">
                                ADD TO CART
                            </button>
                        </div>
                    </div>
                `;
            });

            productSection.innerHTML = output; // Insert the generated HTML into the page

            // Attach event listeners to the Add to Cart buttons
            const productBtns = document.querySelectorAll(".btnProduct");
            productBtns.forEach((btn) => {
                btn.addEventListener("click", addToCart);
            });
        })
        .catch(err => console.log('Error fetching products:', err));
}

loadstockProducts();

// Add to Cart Functionality
function addToCart() {
    this.disabled = true;
    this.innerHTML = `ADDED TO CART`;
    const pid = this.dataset.id;

    // Find the product details by id
    fetch(`http://localhost:5000/api/products/${pid}`)
        .then(response => response.json())
        .then(productDetails => {
            const product = {
                ...productDetails,
                quantity: 1,
                amount: productDetails.price,
            };

            carItems.push(product);
            cartcount.textContent = carItems.length;
            updateTotal();
        })
        .catch(err => console.log('Error fetching product details:', err));
}

// Update the total cart amount
function updateTotal() {
    let totalAmount = 0;
    carItems.forEach((product) => {
        totalAmount += product.amount;
    });
    const totalTd = document.querySelector(".total");
    totalTd.textContent = `Total RS : ${totalAmount.toFixed(2)}`;
}
