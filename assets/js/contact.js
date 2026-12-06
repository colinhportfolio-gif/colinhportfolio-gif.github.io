// Sends the contact form to Formspree without leaving the page.
// If JavaScript is off, the form still works as a normal form post.
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error();
        form.reset();
        status.textContent = 'Thanks! Your message was sent.';
        status.classList.remove('error-box');
    } catch (e) {
        status.textContent = 'Sorry, something went wrong. Please try again, or use the email link below.';
        status.classList.add('error-box');
    }
    status.hidden = false;
    button.disabled = false;
    button.textContent = 'Send Message';
});
