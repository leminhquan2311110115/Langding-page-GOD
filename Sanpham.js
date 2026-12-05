document.addEventListener("DOMContentLoaded", function () {
    const productGrid = document.getElementById("productGrid");
    const productCount = document.getElementById("productCount");
    const mobileProductCount = document.getElementById("mobileProductCount");
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");
    const emptyProduct = document.getElementById("emptyProduct");
    const menuToggle = document.getElementById("menuToggle") || document.getElementById("shopMenuToggle");
    const menu = document.querySelector(".menu") || document.getElementById("shopMenu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", function () {
            menu.classList.toggle("show");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                if (menu.classList.contains("show")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });
    }

    document.querySelectorAll(".menu a, .shop-menu a").forEach(link => {
        link.addEventListener("click", function () {
            if (menu) menu.classList.remove("show");
            if (menuToggle) {
                const icon = menuToggle.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });
    });
    const searchOverlay = document.getElementById("searchOverlay");
    const openSearch = document.getElementById("shopSearchBtn") || document.getElementById("openSearch");
    const closeSearch = document.getElementById("closeSearch");

    if (openSearch && searchOverlay) {
        openSearch.addEventListener("click", function () {
            searchOverlay.classList.add("show");
            setTimeout(() => {
                if (searchInput) searchInput.focus();
            }, 250);
        });
    }

    if (closeSearch && searchOverlay) {
        closeSearch.addEventListener("click", function () {
            searchOverlay.classList.remove("show");
        });
    }

    if (searchOverlay) {
        searchOverlay.addEventListener("click", function (event) {
            if (event.target === searchOverlay) {
                searchOverlay.classList.remove("show");
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && searchOverlay) {
            searchOverlay.classList.remove("show");
        }
    });
    function getProducts() {
        return Array.from(document.querySelectorAll(".shop-card"));
    }

    function formatMoney(number) {
        return new Intl.NumberFormat("vi-VN").format(number) + "đ";
    }
    function filterProducts() {
        if (!searchInput) return;

        const keyword = searchInput.value.trim().toLowerCase();
        const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || "all";
        const selectedPrice = document.querySelector('input[name="price"]:checked')?.value || "all";

        let visible = 0;

        getProducts().forEach(product => {
            const name = (product.dataset.name || "").toLowerCase();
            const category = product.dataset.category;
            const price = Number(product.dataset.price);

            const matchKeyword = name.includes(keyword);
            const matchCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            let matchPrice = true;
            switch (selectedPrice) {
                case "under200":
                    matchPrice = price < 200000;
                    break;
                case "200-500":
                    matchPrice = price >= 200000 && price <= 500000;
                    break;
                case "500-900":
                    matchPrice = price > 500000 && price <= 900000;
                    break;
                case "over900":
                    matchPrice = price > 900000;
                    break;
                default:
                    matchPrice = true;
            }

            const show = matchKeyword && matchCategory && matchPrice;

            if (show) {
                product.style.display = "";
                visible++;
            } else {
                product.style.display = "none";
            }
        });

        if (productCount) productCount.textContent = visible;
        if (mobileProductCount) mobileProductCount.textContent = visible + " sản phẩm";

        if (emptyProduct) {
            if (visible === 0) {
                emptyProduct.classList.add("show");
            } else {
                emptyProduct.classList.remove("show");
            }
        }
    }
    function sortProducts() {
        if (!sortSelect || !productGrid) return;

        const type = sortSelect.value;
        const products = getProducts();

        products.sort(function (a, b) {
            const priceA = Number(a.dataset.price);
            const priceB = Number(b.dataset.price);

            if (type === "price-low") return priceA - priceB;
            if (type === "price-high") return priceB - priceA;
            if (type === "name") {
                return (a.dataset.name || "").localeCompare(b.dataset.name || "", "vi");
            }
            return Number(b.dataset.index) - Number(a.dataset.index);
        });

        products.forEach(product => {
            productGrid.appendChild(product);
        });

        filterProducts();
    }
    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener("change", filterProducts);
    });

    document.querySelectorAll('input[name="price"]').forEach(input => {
        input.addEventListener("change", filterProducts);
    });

    if (sortSelect) {
        sortSelect.addEventListener("change", sortProducts);
    }
    const resetFilter = document.getElementById("resetFilter");
    if (resetFilter) {
        resetFilter.addEventListener("click", function () {
            if (searchInput) searchInput.value = "";
            const allCategory = document.querySelector('input[name="category"][value="all"]');
            if (allCategory) allCategory.checked = true;
            const allPrice = document.querySelector('input[name="price"][value="all"]');
            if (allPrice) allPrice.checked = true;
            if (sortSelect) sortSelect.value = "newest";
            sortProducts();
        });
    }
    const openFilter = document.getElementById("openFilter");
    const closeFilter = document.getElementById("closeFilter");
    const sidebar = document.getElementById("shopSidebar");

    if (openFilter && sidebar) {
        openFilter.addEventListener("click", function () {
            sidebar.classList.add("show");
        });
    }
    if (closeFilter && sidebar) {
        closeFilter.addEventListener("click", function () {
            sidebar.classList.remove("show");
        });
    }
    const toast = document.getElementById("shopToast");
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        const span = toast.querySelector("span");
        if (span) span.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2500);
    }
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const openCart = document.getElementById("shopCartBtn") || document.getElementById("openCart");
    const closeCart = document.getElementById("closeCart");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount") || document.getElementById("shopCartCount");
    const cartTotal = document.getElementById("cartTotal");

    let cart = [];

    function updateCartCount() {
        if (!cartCount) return;
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }

    function closeCartDrawer() {
        if (cartDrawer) cartDrawer.classList.remove("show");
        if (cartOverlay) cartOverlay.classList.remove("show");
    }

    if (openCart) {
        openCart.addEventListener("click", function () {
            if (cartDrawer) cartDrawer.classList.add("show");
            if (cartOverlay) cartOverlay.classList.add("show");
            renderCart();
        });
    }

    if (closeCart) {
        closeCart.addEventListener("click", closeCartDrawer);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener("click", closeCartDrawer);
    }
    document.querySelectorAll(".shop-add-cart").forEach(button => {
        button.addEventListener("click", function () {
            const card = this.closest(".shop-card");
            if (!card) return;

            const name = card.dataset.name;
            const price = Number(card.dataset.price);
            const image = card.querySelector("img")?.getAttribute("src") || "";

            const existing = cart.find(item => item.name === name);

            if (existing) {
                existing.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            updateCartCount();
            showToast(name + " đã được thêm vào giỏ hàng!");

            const original = this.innerHTML;
            this.innerHTML = '<i class="fa-solid fa-check"></i>';
            setTimeout(() => {
                this.innerHTML = original;
            }, 1000);
        });
    });
    function renderCart() {
        if (!cartItems) return;

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="shop-cart-empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <p>Giỏ hàng đang trống</p>
                </div>
            `;
            if (cartTotal) cartTotal.textContent = "0đ";
            return;
        }

        let total = 0;
        cartItems.innerHTML = "";

        cart.forEach(function (item, index) {
            total += item.price * item.quantity;

            const cartItem = document.createElement("div");
            cartItem.className = "shop-cart-item";
            cartItem.innerHTML = `
                <div class="shop-cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="shop-cart-item-info">
                    <h4>${item.name}</h4>
                    <strong>${formatMoney(item.price)}</strong>
                    <span style="display:block;margin-top:5px;color:#777;font-size:10px;">
                        Số lượng: ${item.quantity}
                    </span>
                </div>
                <button class="shop-cart-remove" data-index="${index}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });

        if (cartTotal) cartTotal.textContent = formatMoney(total);

        document.querySelectorAll(".shop-cart-remove").forEach(button => {
            button.addEventListener("click", function () {
                const index = Number(this.dataset.index);
                cart.splice(index, 1);
                updateCartCount();
                renderCart();
            });
        });
    }
    document.querySelectorAll(".shop-heart").forEach(button => {
        button.addEventListener("click", function () {
            this.classList.toggle("active");
            const icon = this.querySelector("i");
            if (!icon) return;

            if (this.classList.contains("active")) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
                showToast("Đã thêm vào danh sách yêu thích!");
            } else {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
            }
        });
    });
});