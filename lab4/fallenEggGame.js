
document.addEventListener('DOMContentLoaded', function() {
    const section = document.querySelector('.fallen-egg-game');
    if (!section) return;

    // Create game area
    const gameArea = document.createElement('div');
    gameArea.style.position = 'relative';
    gameArea.style.width = '400px';
    gameArea.style.height = '500px';
    gameArea.style.margin = '40px auto';
    gameArea.style.background = '#f7f7f7';
    gameArea.style.border = '2px solid #ccc';
    gameArea.style.overflow = 'hidden';
    section.appendChild(gameArea);

    // Basket image
    const basket = document.createElement('img');
    basket.src = 'Basket.png';
    basket.alt = 'Basket';
    basket.style.position = 'absolute';
    basket.style.bottom = '20px';
    basket.style.left = '160px';
    basket.style.width = '80px';
    basket.style.height = '40px';
    basket.style.transition = 'left 0.1s';
    basket.style.zIndex = '3';
    gameArea.appendChild(basket);

    // Move basket with mouse
    gameArea.addEventListener('mousemove', function(e) {
        const rect = gameArea.getBoundingClientRect();
        let x = e.clientX - rect.left - basket.offsetWidth / 2;
        x = Math.max(0, Math.min(x, gameArea.offsetWidth - basket.offsetWidth));
        basket.style.left = x + 'px';
    });

    function dropEgg() {
        const egg = document.createElement('img');
        egg.src = 'egg.png';
        egg.alt = 'Egg';
        egg.style.position = 'absolute';
        egg.style.top = '0px';
        egg.style.left = Math.floor(Math.random() * (gameArea.offsetWidth - 40)) + 'px';
        egg.style.width = '40px';
        egg.style.height = '50px';
        egg.style.zIndex = '2';
        gameArea.appendChild(egg);

        let top = 0;
        let falling = true;
        let broken = false;
        const fallSpeed = 3 + Math.random() * 2;

        function animate() {
            if (!falling) return;
            top += fallSpeed;
            egg.style.top = top + 'px';
            // Check for basket catch
            const eggRect = egg.getBoundingClientRect();
            const basketRect = basket.getBoundingClientRect();
            if (
                eggRect.bottom >= basketRect.top &&
                eggRect.left < basketRect.right &&
                eggRect.right > basketRect.left &&
                eggRect.bottom <= basketRect.bottom + 10
            ) {
                falling = false;
                egg.remove();
                setTimeout(dropEgg, 700);
                return;
            }
            // Hit ground
            if (top + egg.offsetHeight >= gameArea.offsetHeight - 10 && !broken) {
                falling = false;
                broken = true;
                egg.src = 'broken-egg.jpeg';
                egg.style.height = '40px';
                egg.style.width = '50px';
                egg.style.transform = 'rotate(20deg) scaleY(0.7)';
                setTimeout(() => {
                    egg.remove();
                    dropEgg();
                }, 700);
                return;
            }
            requestAnimationFrame(animate);
        }
        animate();
    }
    dropEgg();
});
