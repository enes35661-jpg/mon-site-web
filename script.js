<script>
    const heroContent = document.querySelector('.hero-content');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY) {
            // Scroll vers le bas
            heroContent.classList.add('hidden');
        } else {
            // Scroll vers le haut
            heroContent.classList.remove('hidden');
        }

        lastScrollY = window.scrollY;
    });
</script>
