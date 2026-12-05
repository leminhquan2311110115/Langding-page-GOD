(() => {
    const header = document.querySelector(".header");
    const navEl = document.querySelector(".container.nav, .header");
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.querySelector(".menu");

    function updateHeader() {
        const isProductPage =
            window.location.pathname.includes("Sanpham") ||
            window.location.pathname.includes("Danhsachsp") ||
            window.location.pathname.includes("products");

        const shouldBeScrolled = isProductPage || window.scrollY > 50;

        if (header) {
            header.classList.toggle("scrolled", shouldBeScrolled);
        }

        if (navEl) {
            navEl.classList.toggle("is-scrolled", shouldBeScrolled);
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", () => {
            menu.classList.toggle("show");
        });

        document.querySelectorAll(".menu a").forEach((link) => {
            link.addEventListener("click", () => {
                menu.classList.remove("show");
            });
        });
    }
})();