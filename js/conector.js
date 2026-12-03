async function cargarComponente(id, archivo) {
    try {
        const respuesta = await fetch(archivo);

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar: " + archivo);
        }

        const contenido = await respuesta.text();
        document.getElementById(id).innerHTML = contenido;

    } catch (error) {
        console.error(error);
    }
}

async function iniciarPagina() {
    await Promise.all([
        cargarComponente("header", "componentes/header.html"),
        cargarComponente("main", "componentes/main.html"),
        cargarComponente("footer", "componentes/footer.html")
    ]);

    iniciarTienda();
}

function iniciarTienda() {
    const searchInput = document.getElementById("search-input");
    const productCards = document.querySelectorAll(".product-card");
    const emptySearch = document.getElementById("empty-search");

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const clearCart = document.getElementById("clear-cart");

    let cart = [];

    const money = amount =>
        amount.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
            maximumFractionDigits: 0
        });

    searchInput.addEventListener("input", () => {
        const search = searchInput.value.toLowerCase();
        let visible = 0;

        productCards.forEach(card => {
            const name = card.dataset.name.toLowerCase();
            const matches = name.includes(search);

            card.hidden = !matches;

            if (matches) visible++;
        });

        emptySearch.hidden = visible !== 0;
    });

    document.querySelectorAll(".add-button").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".product-card");

            cart.push({
                name: card.dataset.name,
                price: Number(button.dataset.price)
            });

            actualizarCarrito();
        });
    });

    function actualizarCarrito() {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML =
                '<p class="empty-cart">Tu carrito está vacío.</p>';
        }

        cart.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "cart-row";

            const name = document.createElement("span");
            name.textContent = item.name;

            const price = document.createElement("strong");
            price.textContent = money(item.price);

            const remove = document.createElement("button");
            remove.textContent = "Eliminar";
            remove.className = "remove-button";

            remove.addEventListener("click", () => {
                cart.splice(index, 1);
                actualizarCarrito();
            });

            row.append(name, price, remove);
            cartItems.appendChild(row);
        });

        const total = cart.reduce((sum, item) => sum + item.price, 0);

        cartCount.textContent = cart.length;
        cartTotal.textContent = money(total);
    }

    clearCart.addEventListener("click", () => {
        cart = [];
        actualizarCarrito();
    });
}

iniciarPagina();