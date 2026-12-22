document.addEventListener("DOMContentLoaded", () => {
    const galleryItems = [...document.querySelectorAll(".gallery-item")];
    const filterButtons = [...document.querySelectorAll(".filter-btn")];

    // Filter foto berdasarkan kategori.
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((item) => item.classList.remove("active"));
            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            galleryItems.forEach((item) => {
                const shouldHide = selectedCategory !== "all"
                    && item.dataset.category !== selectedCategory;

                item.classList.toggle("is-hidden", shouldHide);
            });
        });
    });

    // Lightbox tidak diinisialisasi jika halaman tidak memiliki galeri.
    const lightbox = document.querySelector(".lightbox");

    if (!lightbox || galleryItems.length === 0) {
        return;
    }

    const lightboxImage = lightbox.querySelector("img");
    const lightboxCount = lightbox.querySelector(".lightbox-count");
    let currentIndex = 0;

    const getVisibleItems = () => galleryItems.filter(
        (item) => !item.classList.contains("is-hidden")
    );

    // Tampilkan foto pada indeks tertentu dalam daftar foto yang terlihat.
    function showImage(index) {
        const visibleItems = getVisibleItems();

        if (visibleItems.length === 0) {
            return;
        }

        currentIndex = (index + visibleItems.length) % visibleItems.length;

        const selectedItem = visibleItems[currentIndex];
        const thumbnail = selectedItem.querySelector("img");

        lightboxImage.src = selectedItem.dataset.full;
        lightboxImage.alt = thumbnail.alt;
        lightboxCount.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    }

    function openLightbox(item) {
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        showImage(getVisibleItems().indexOf(item));
        lightbox.querySelector(".lightbox-close").focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        lightboxImage.src = "";
    }

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => openLightbox(item));
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => {
        showImage(currentIndex - 1);
    });
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Dukungan keyboard: Escape untuk menutup, panah untuk berpindah foto.
    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("open")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        } else if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        }
    });
});
