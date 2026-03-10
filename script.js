/* ══════════════════════════════════════════════════════
   CodeGuru — JavaScript
   ══════════════════════════════════════════════════════ */

/* ── Custom Cursor ── */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
});

(function trail() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(trail);
})();

document.querySelectorAll('a, button, .faq-q').forEach((el) => {
    el.addEventListener('mouseenter', () => {
        dot.style.transform = 'translate(-50%,-50%) scale(2)';
        ring.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        dot.style.transform = 'translate(-50%,-50%) scale(1)';
        ring.style.transform = 'translate(-50%,-50%) scale(1)';
    });
});

/* ── Scroll Reveal (IntersectionObserver) ── */
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                entry.target.style.transitionDelay = (i * 0.06) + 's';
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* ── FAQ Accordion ── */
function toggleFAQ(q) {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach((f) => {
        f.classList.remove('open');
        f.querySelector('.faq-a').style.maxHeight = null;
    });

    // Open clicked (if it wasn't already open)
    if (!wasOpen) {
        item.classList.add('open');
        item.querySelector('.faq-a').style.maxHeight =
            item.querySelector('.faq-a').scrollHeight + 'px';
    }
}

/* ── Booking Modal ── */
function openModal(name, tech) {
    document.getElementById('modalTitle').textContent = name;
    document.getElementById('modalTech').textContent = tech;
    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
}

// Close on backdrop click
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

/* ── Nav Active Highlight on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
