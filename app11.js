
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const formData = new FormData(this);
    const subject = formData.get('subject') || formData.get('department') || 'Website enquiry';
    const body = [
        `Name: ${formData.get('name')}`,
        `Email: ${formData.get('email')}`,
        `Department: ${formData.get('department')}`,
        '',
        formData.get('message')
    ].join('\n');
    status.textContent = 'Opening your email app. If it does not open, email info@covenantmedical.com.';
    window.location.href = `mailto:info@covenantmedical.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});