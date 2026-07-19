// Hero Button Scroll
document.querySelector('.tap-btn').addEventListener('click', () => {
    window.scrollTo({ 
        top: document.querySelector('.divider-heading').offsetTop, 
        behavior: 'smooth' 
    });
});