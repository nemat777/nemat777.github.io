// Experience tabs: switch panels when clicking sidebar items
(function () {
    const tabs = document.querySelectorAll('.experience-tab');
    const panels = document.querySelectorAll('.experience-panel');

    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-target');
            if (!targetId) return;

            // update tab active state
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // update panel active state
            panels.forEach(panel => {
                if (panel.id === targetId) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });
})();

(function () {
    const light = document.querySelector('.cursor-light');
    if (!light) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    const ease = 0.18;
    let hasMoved = false;

    function onMouseMove(e) {
        targetX = e.clientX;
        targetY = e.clientY;

        if (!hasMoved) {
            hasMoved = true;
            light.style.opacity = '1';
        }
    }
    window.addEventListener('mousemove', onMouseMove);

    function animate() {
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;

        light.style.left = currentX + 'px';
        light.style.top = currentY + 'px';

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('mouseleave', () => {
        light.style.opacity = '0';
        hasMoved = false;
    });

    window.addEventListener('mouseenter', () => {
        // will fade in on first mousemove
    });
})();

