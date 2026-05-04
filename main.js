const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for contacting Meow & Mocha!');
    form.reset();
  });
}