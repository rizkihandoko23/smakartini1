document.addEventListener("DOMContentLoaded", () => {
    // Formulir masih berupa simulasi frontend dan belum mengirim data ke server.
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            // Gunakan validasi bawaan browser sebelum menampilkan notifikasi.
            if (!form.reportValidity()) {
                return;
            }

            const feedback = form.querySelector(".form-feedback");

            if (feedback) {
                feedback.className = "form-feedback success";

                if (form.dataset.demoForm === "admission") {
                    feedback.textContent =
                        "Terima kasih. Data ini hanya simulasi di browser dan belum tersimpan atau terkirim ke sekolah. Silakan hubungi panitia untuk pendaftaran resmi.";
                } else {
                    feedback.textContent =
                        "Terima kasih. Simulasi formulir berhasil divalidasi. Pesan belum dikirim karena website belum terhubung ke backend.";
                }
            }

            form.reset();
        });
    });
});
