document.addEventListener("DOMContentLoaded", () => {
    const navBar = document.querySelector(".container.nav, .header");
    if (navBar) {
        const updateNavScroll = () => {
            const isProductPage =
                window.location.pathname.includes("Sanpham") ||
                window.location.pathname.includes("Danhsachsp") ||
                window.location.pathname.includes("products");

            if (isProductPage || window.scrollY > 50) {
                navBar.classList.add("is-scrolled");
            } else {
                navBar.classList.remove("is-scrolled");
            }
        };

        updateNavScroll();
        window.addEventListener("scroll", updateNavScroll, { passive: true });
    }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

const modal = document.getElementById("storyModal");
const openStoryBtns = document.querySelectorAll('a[href="#story"]');
const closeModalBtn = document.querySelector(".close-btn");

function openModal() {
    if (!modal) return;
    modal.classList.add("active");
    document.body.classList.add("modal-open");
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

openStoryBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal();
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

const revealElements = document.querySelectorAll(
    ".product-card, .food-card, .feature, .process-item"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "all .7s ease";
    observer.observe(element);
});

document.addEventListener("DOMContentLoaded", () => {
    const openOrderBtns = document.querySelectorAll(
        "#openOrderPopup, .js-open-order-popup, a[href='https://gaoongdien.com.vn/san-pham']"
    );
    const closeOrderBtn = document.getElementById("closeOrderPopup");
    const popup = document.getElementById("orderPopup");

    if (popup && popup.parentElement !== document.body) {
        document.body.appendChild(popup);
    }

    const openPopup = (e) => {
        if (!popup) return;
        if (e) e.preventDefault();
        popup.classList.add("is-open");
        popup.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closePopup = () => {
        if (!popup) return;
        popup.classList.remove("is-open");
        popup.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    openOrderBtns.forEach((btn) => {
        btn.addEventListener("click", openPopup);
    });

    if (closeOrderBtn) {
        closeOrderBtn.addEventListener("click", closePopup);
    }

    if (popup) {
        popup.addEventListener("click", (e) => {
            if (e.target === popup) {
                closePopup();
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popup && popup.classList.contains("is-open")) {
            closePopup();
        }
    });

    const form = (popup && popup.querySelector("#quickOrderForm")) || document.getElementById("quickOrderForm");
    const feedback = (popup && popup.querySelector("#orderFeedback")) || document.getElementById("orderFeedback");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = (form.querySelector("#customerName") || form.querySelector('[name="Họ và tên"]'))?.value.trim() || "";
            const phone = (form.querySelector("#customerPhone") || form.querySelector('[name="Số điện thoại nhận hàng"]'))?.value.trim() || "";
            const address = (form.querySelector("#customerAddress") || form.querySelector('[name="Địa chỉ giao hàng"]'))?.value.trim() || "";
            const pkg = (form.querySelector("#packageSelect") || form.querySelector('[name="Chọn gói"]'))?.value.trim() || "";
            const submitBtn = form.querySelector('button[type="submit"]');

            if (!name || !phone || !address || !pkg) {
                if (feedback) {
                    feedback.style.color = "#b91c1c";
                    feedback.textContent = "Vui lòng điền đầy đủ thông tin và chọn quy cách gói.";
                }
                return;
            }

            if (submitBtn) submitBtn.disabled = true;
            if (feedback) {
                feedback.style.color = "#3f7325";
                feedback.textContent = "Đang gửi yêu cầu đặt hàng...";
            }

            try {
                if (typeof emailjs === "undefined") {
                    throw new Error("Chưa tải được thư viện EmailJS");
                }

                await emailjs.send("service_ujwfsqb", "template_4x7ox5n", {
                    customer_name: name,
                    customer_phone: phone,
                    customer_address: address,
                    package_name: pkg
                });

                if (feedback) {
                    feedback.style.color = "#285019";
                    feedback.textContent = `Đã gửi yêu cầu của ${name} (${pkg}). MISUN GROUP sẽ liên hệ qua số ${phone} để xác nhận.`;
                }
                form.reset();
            } catch (err) {
                console.error("EmailJS error:", err);
                if (feedback) {
                    feedback.style.color = "#b91c1c";
                    feedback.textContent = "Không thể gửi yêu cầu lúc này, vui lòng thử lại hoặc gọi hotline 1900 388 875.";
                }
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.querySelector(
        ".mobile-menu-toggle, .hamburger, .menu-toggle, .nav-toggle, [data-menu-toggle], #menuToggle"
    );
    const navMenu = document.querySelector(
        ".mobile-nav-drawer, .container.nav .menu, .menu, .nav-menu"
    );

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        navMenu.classList.toggle("is-open");
        navMenu.classList.toggle("active");
        navMenu.classList.toggle("show");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("is-open", "active", "show");
        });
    });

    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
            navMenu.classList.remove("is-open", "active", "show");
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (!menuToggle || !menu) return;

    menuToggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        menu.classList.toggle("active");
    });
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });
    document.addEventListener("click", (e) => {
        if (!menu.contains(e.target) && !menuToggle.contains(e.target)) {
            menu.classList.remove("active");
        }
    });
});