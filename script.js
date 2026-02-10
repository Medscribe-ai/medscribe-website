// Contact form handling
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            contactForm.reset();
            formSuccess.style.display = 'block';
            submitBtn.textContent = 'Sent!';
            setTimeout(() => {
                formSuccess.style.display = 'none';
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
            }, 5000);
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        submitBtn.textContent = 'Failed - Try Again';
        submitBtn.disabled = false;
        setTimeout(() => {
            submitBtn.textContent = 'Send Message';
        }, 3000);
    }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
