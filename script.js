document.addEventListener('mousemove', (e) => {
    const visual = document.querySelector('.hero-visual');
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

    visual.style.transform = `rotateY(${moveX}deg) rotateX(${-moveY}deg)`;
});