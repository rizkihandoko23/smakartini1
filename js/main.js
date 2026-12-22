// Konfigurasi utama website. Ganti URL ini dengan alamat E-Learning resmi sekolah.
const ELEARNING_URL = "https://smakartini1jkt.scola.id/auth/login";

document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    // Buka dan tutup navigasi pada perangkat mobile.
    if (menuButton && nav) {
        menuButton.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", (event) => {
            const clickedOutsideNav =
                !nav.contains(event.target) && !menuButton.contains(event.target);

            if (clickedOutsideNav) {
                nav.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Arahkan seluruh tautan E-Learning ke alamat eksternal yang dikonfigurasi.
    document.querySelectorAll(".elearning-link").forEach((link) => {
        link.href = ELEARNING_URL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });

    // Tandai halaman yang sedang dibuka pada navbar.
    const activePage = document.body.dataset.active;

    document.querySelectorAll(".main-nav a[data-page]").forEach((link) => {
        if (link.dataset.page === activePage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Tahun pada footer diperbarui secara otomatis.
    const yearElement = document.querySelector("[data-year]");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Progress halaman dan tombol kembali ke atas.
    const progressBar = document.querySelector(".scroll-progress");
    const backToTopButton = document.querySelector(".back-top");

    const updateScrollState = () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercentage = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        if (progressBar) {
            progressBar.style.width = `${scrollPercentage}%`;
        }

        if (backToTopButton) {
            backToTopButton.classList.toggle("visible", window.scrollY > 500);
        }
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    if (backToTopButton) {
        backToTopButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Animasi reveal mengikuti preferensi gerakan pengguna.
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    }

    // Statistik tetap berupa placeholder sampai data resmi sekolah dimasukkan.
    document.querySelectorAll("[data-count]").forEach((element) => {
        element.textContent = "—";
    });

    // Hilangkan layar pemuatan setelah halaman selesai dimuat.
    const pageLoader = document.querySelector(".page-loader");

    if (pageLoader) {
        const hideLoader = () => pageLoader.classList.add("done");

        if (document.readyState === "complete") {
            window.setTimeout(hideLoader, 120);
        } else {
            window.addEventListener("load", () => {
                window.setTimeout(hideLoader, 120);
            }, { once: true });
        }

        window.setTimeout(hideLoader, 1200);
    }
});

/* HERO AUTOMATIC SLIDESHOW */
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".hero-slide");

    if (slides.length > 1) {
        let currentSlide = 0;

        setInterval(function () {

            slides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % slides.length;

            slides[currentSlide].classList.add("active");

        }, 5000); // Berganti setiap 5 detik

    }

});