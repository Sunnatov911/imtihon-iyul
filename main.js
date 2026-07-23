const wrapper = document.getElementById("wrapper");
const search = document.getElementById("search");

let allProducts = [];

async function getProduct() {
    const res = await fetch("https://one0-10-backend.onrender.com/api/products");
    const data = await res.json();

    allProducts = data.products;
    display(allProducts);
}

function display(products) {
    wrapper.innerHTML = "";

    products.forEach((e) => {
        wrapper.innerHTML += `
            <div class="wrap">
                <img src="${e.image}" alt="${e.name}" width="150">
                <h2>${e.name}</h2>
                <p>${e.description}</p>
                <p>${e.category}</p>
                <p>${e.price} so'm</p>
                <p>⭐ ${e.rating}</p>
            </div>
        `;
    });
}

function searchProduct() {
    const value = search.value.toLowerCase();

    const filtered = allProducts.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    display(filtered);
}

getProduct();
