document.addEventListener("DOMContentLoaded", function () {
    // Đổi ảnh chính khi bấm thumbnail
    const thumbs = document.querySelectorAll(".detail-thumb");
    const mainImage = document.getElementById("mainImage");

    thumbs.forEach(thumb => {
        thumb.addEventListener("click", function () {
            thumbs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
            const img = this.querySelector("img");
            if (img && mainImage) {
                mainImage.src = img.src;
            }
        });
    });

    // Số lượng
    const minus = document.getElementById("qtyMinus");
    const plus = document.getElementById("qtyPlus");
    const qtyInput = document.getElementById("qtyValue");

    if (minus && plus && qtyInput) {
        minus.addEventListener("click", () => {
            let v = parseInt(qtyInput.value) || 1;
            if (v > 1) qtyInput.value = v - 1;
        });
        plus.addEventListener("click", () => {
            let v = parseInt(qtyInput.value) || 1;
            if (v < 99) qtyInput.value = v + 1;
        });
    }
});