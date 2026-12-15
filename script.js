
// Select elements to animate

const elements = document.querySelectorAll(
    '.hero-text, .hero-image, .about, .portfolio, .contact'
);

// Add animation class

elements.forEach((element, index) => {

    element.style.opacity = '0';

    element.style.transform = 'translateY(25px)';

    setTimeout(() => {

        element.style.transition = 'all 0.8s ease';

        element.style.opacity = '1';

        element.style.transform = 'translateY(0)';

    }, 200 * index);

});
