export function initformValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        let valid = true;

        // Reset Error Text
        document.getElementById('nameError').innerText = '';
        document.getElementById('emailError').innerText = '';
        document.getElementById('messageError').innerText = '';

        if (name === '') {
            document.getElementById('nameError').innerText = 'Nama wajib diisi.';
            valid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            document.getElementById('emailError').innerText = 'Email wajib diisi.';
            valid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById('emailError').innerText = 'Format email salah.';
            valid = false;
        }

        if (message === '') {
            document.getElementById('messageError').innerText = 'Pesan tidak boleh kosong.';
            valid = false;
        }

        if (valid) {
            const successAlert = document.getElementById('formSuccess');
            successAlert.style.display = 'block';
            form.reset();

            setTimeout(() => {
                successAlert.style.display = 'none';
            }, 4000);
        }
    });
}