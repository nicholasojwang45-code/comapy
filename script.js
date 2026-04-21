// 1. Smooth Floating Animation (Jump up and down slowly)
function initFloating() {
    const images = document.querySelectorAll('.floating-img, .card img');
    let angle = 0;
    
    function animate() {
        const yOffset = Math.sin(angle) * 15; // Move by 15 pixels
        images.forEach(img => {
            img.style.transform = `translateY(${yOffset}px)`;
        });
        angle += 0.03;
        requestAnimationFrame(animate);
    }
    animate();
}

// 2. Bottom Wobble Animation
function initWobble() {
    const canvas = document.getElementById('wobble-footer');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let offset = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = 120;
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.beginPath();
        ctx.moveTo(0, height);
        
        for (let x = 0; x <= width; x++) {
            const y = Math.sin(x * 0.01 + offset) * 15 + (height / 2);
            ctx.lineTo(x, y);
        }
        
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = '#00FF42';
        ctx.globalAlpha = 0.4;
        ctx.fill();
        
        offset += 0.05;
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
}

document.addEventListener('DOMContentLoaded', () => {
    initFloating();
    initWobble();
});