(() => {
    // Fade sections in as they scroll into view
    const items = document.querySelectorAll(".cs-reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        items.forEach((el) => io.observe(el));
    } else {
        items.forEach((el) => el.classList.add("in"));
    }

    // Highlight the current section in the sidebar
    const links = [...document.querySelectorAll(".cs-toc a")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const onScroll = () => {
        let current = sections[0];
        sections.forEach((s) => { if (s.getBoundingClientRect().top < 140) current = s; });
        links.forEach((a) => a.classList.toggle("active", !!current && a.getAttribute("href") === "#" + current.id));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Live stats strip (only on pages that have one)
    const live = document.getElementById("cs-live");
    if (!live) return;
    fetch("../data/dorina.json", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((s) => {
            const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), s);
            live.querySelectorAll("[data-stat]").forEach((el) => {
                const v = get(el.dataset.stat);
                if (v != null) el.textContent = typeof v === "number" ? v.toLocaleString() : v;
            });
            const hrs = Math.round((Date.now() - new Date(s.updated)) / 3600000);
            const when = hrs < 1 ? "under an hour" : hrs < 48 ? `${hrs}h` : `${Math.round(hrs / 24)}d`;
            const note = document.getElementById("cs-live-note");
            note.textContent = `Live from DorinaServer · updated ${when} ago`;
            note.classList.add("on");
        })
        .catch(() => { /* keep the snapshot numbers */ });
})();