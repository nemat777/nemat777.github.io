// KN preloader: wait for page load, then hide after animation finishes
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // animation total ~2.5s; wait a bit longer to be safe
    setTimeout(function () {
        preloader.classList.add('preloader-done');
    }, 2600);
});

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

(function () {
    // Set this to the real date/time your Jarvis server went "live".
    // Format: YYYY-MM-DDTHH:MM:SS
    var jarvisStartDate = new Date("2024-10-01T00:00:00");

    function updateJarvisUptime() {
        var el = document.getElementById("jarvis-uptime");
        if (!el) return;

        var now = new Date();
        var diffMs = now.getTime() - jarvisStartDate.getTime();
        var days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (Number.isNaN(days) || days < 0) {
            days = 0;
        }

        el.innerHTML = days + "&nbsp;days uptime";
    }

    document.addEventListener("DOMContentLoaded", updateJarvisUptime);
})();

(function () {
    // Set this to when DorinaServer actually went live
    // Format: YYYY-MM-DDTHH:MM:SS
    var dorinaStartDate = new Date("2022-06-01T00:00:00");

    function updateDorinaUptime() {
        var el = document.getElementById("dorina-uptime");
        if (!el) return;

        var now = new Date();
        var diffMs = now.getTime() - dorinaStartDate.getTime();
        var days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (Number.isNaN(days) || days < 0) {
            days = 0;
        }

        el.innerHTML = days + "&nbsp;days uptime";
    }

    document.addEventListener("DOMContentLoaded", updateDorinaUptime);
})();