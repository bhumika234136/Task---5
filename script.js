// Smooth scrolling already handled by CSS scroll-behavior
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Message Sent! We'll get back to you soon.");
});