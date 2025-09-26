// Minimal interactivity for demo

// Contact form handler
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const summary = [
          `First Name: ${data.firstName || ''}`,
          `Last Name: ${data.lastName || ''}`,
          `Email: ${data.email || ''}`,
          `Message: ${data.message || ''}`
        ].join('\n');
        alert('Thanks! Your message was captured:\n\n' + summary);
        form.reset();
      });
    }
  
    // Fake AI tool action
    document.querySelectorAll('[data-action="ai"]').forEach(btn => {
      btn.addEventListener('click', () => {
        alert('AI Tool demo — imagine a smart music‑production assistant here!');
      });
    });
  });