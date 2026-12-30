document.getElementById('contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const data = {
        name: form.name.value,
        email: form.email.value,
        message: form.message.value
    };

    // URL dello script Google (vedi sezione 2)
    const endpoint = 'YOUR_GOOGLE_SCRIPT_URL';

    try {
        const resp = await fetch(endpoint, {
            method: 'POST',
            mode: 'no-cors', // Google Apps Script accetta CORS con "no-cors"
            body: JSON.stringify(data)
        });
        alert('Messaggio inviato! Ti risponderemo a breve.');
        form.reset();
    } catch (err) {
        alert('Errore nell\'invio. Riprova più tardi.');
    }
});
