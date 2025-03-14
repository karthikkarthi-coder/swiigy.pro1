let stock_products = [
    {
        id: 1,
        name: "html",
        image: "Briyani1.img",
        price: 1000,
        rating: 5,
    },
     {
        id: 2,
        name: "csss",
        image: "Briyani2.img",
        price: 2000,
        rating: 6,
    },
    {
        id: 3,
        name: "jsjs",
        image: "Briyani3.img",
        price: 3000,
        rating: 2,
    },
    {
        id: 4,
        name: "reat",
        image: "Briyani4.img",
        price: 4000,
        rating: 3,
    },
    {
        id: 5,
        name: "boot",
        image: "Briyani5.img",
        price: 5000,
        rating: 4,
    },
];

const productSection = document.getElementById("productpage");
const cartcount = document.querySelector(".cart-count");
const modalDiv = document.getElementById("mymodal");
const tbody = document.getElementById("tbody");



let carItems = [];

function loadstockProducts() {
    let output = "";

    stock_products.forEach((product) => {
        output += `
            <div>
            <div id="combo">
                <img class="come img_fluid" src="${product.image}" alt="" width:"20%">
                <div class="ofe">
                    <h2>${product.name}</h2>
                    <span>$${product.price}</span>
                    <i class="fa-solid fa-star" style="color: #63E6BE;">${product.rating}</i>
                    <h4>Some description for ${product.name} (Adjust as needed)</h4>
                    </div>
                </div>
                <div id="combo">
                <button class=" btn btnProduct data" data-id="${product.id}">
                ADD TO CART
                </button>
                </div>
            </div>

        `;
    });

    // Now assign the output to the productSection after loop

    productSection.innerHTML = output;
    //add product button code

    const productBtns = document.querySelectorAll(".btnProduct");
    productBtns.forEach((btn) => {
        btn.addEventListener("click",addToCart);
    });



}

// Call the function to load products into the page
loadstockProducts();

function addToCart(){
    this.disabled = true;
    this.innerHTML = `ADDED TO CART`;
    const pid = this.dataset.id;
    const product_details = stock_products.filter((product)=> product.id ==
pid)[0];
const  product = {
    ...product_details,
    quantity:1,
    amount:product_details.price,
};
carItems.push(product);
// console.log(carItems);
cartcount.textContent = carItems.length;
updateTotal();
}

modalDiv.addEventListener("shown.bs.modal", ()=>{
    let output = ``;
    carItems.forEach((product) => {
        output +=`
        <tr>
        <td>
        
        <img class="come img-fluid" src="${product.image}" alt=""  width="100px">


        </td>
        <td>${product.name}</td>
        <td>${product.price.toFixed(2)}</td>
        <td><input  class='from-control  txtQty'   style='width:80px'  type='number' value='${product.quantity}' min=1   data-id='${product.id}'></td>
        <td>${product.amount.toFixed(2)}</td>
        <td><button class="btn btn-danger btn-sm  btnDelete" data-id='${product.id}'><i class="fa-solid fa-trash"></i></button></td>
        </tr>
        `;
    });
    tbody.innerHTML = output;

    const removeBtns = document.querySelectorAll(".btnDelete");
    removeBtns.forEach((btn) => {
        btn.addEventListener("click", removeFromCart);
    });

    const txtQtys = document.querySelectorAll(".txtQty");
    txtQtys.forEach((txt) => {
    txt.addEventListener("change" , updateQty);
});

});

function removeFromCart(){
    const id = this.dataset.id;
    const tr = this.closest("tr");
    carItems = carItems.filter((product) => product.id !=id);
    tr.remove();
    updateTotal();

}

function updateQty(){
    const id = this.dataset.id;
    const newQty = this.value;
    const amountTd = this.parentElement.nextElementSibling;
    const productIndex = carItems.findIndex((product) =>product.id == id);
    carItems[productIndex].quantity = newQty;
    carItems[productIndex].amount = newQty * carItems[productIndex].price;
    amountTd.textContent = (newQty * carItems[productIndex].price).toFixed(2);
    updateTotal();
}

modalDiv.addEventListener("hide.bs.modal", ()=>{
cartcount.textContent = carItems.length;

//check products button
const productBtns = document.querySelectorAll(".btnProduct");


productBtns.forEach((btn) => {
    const pid = btn.dataset.id;
    if(! isIdpresent(pid)){
        btn.disabled = false;
    }
});

});

function updateTotal (){
    let totalAmount = 0;
    carItems.forEach((product) => {
        totalAmount +=  product.amount;
    });
    const totalTd = document.querySelector(".total");
    totalTd.textContent = `Total RS : ${totalAmount.toFixed(2)}`;
}


const  isIdpresent = (id) => {
    for(const product of carItems){
        if(product.id ==id){
            return true;
        }
    }
    return false;
};
