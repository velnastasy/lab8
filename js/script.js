const page = location.pathname.split('/').pop() || 'index.html';
const links = document.querySelectorAll('nav a');

for (let i = 0; i < links.length; i++) {
    if (links[i].getAttribute('href') === page) {
        links[i].classList.add('active');
    }
}