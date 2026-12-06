// Masthead & footer dates
(function() {
    var d = new Date();
    var issueEl = document.getElementById('issue-date');
    var footerEl = document.getElementById('footer-date');
    if (issueEl) {
        issueEl.textContent = d.toLocaleDateString('en-GB', {
            year: 'numeric', month: 'short', day: 'numeric'
        }).toUpperCase();
    }
    if (footerEl) {
        footerEl.textContent = d.toLocaleDateString('en-GB', {
            year: 'numeric', month: 'long'
        });
    }
})();

// Scroll-triggered section reveal
(function() {
    var sections = document.querySelectorAll('.section');
    if (!('IntersectionObserver' in window)) {
        sections.forEach(function(s) { s.classList.add('is-visible'); });
        return;
    }
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    sections.forEach(function(s) { observer.observe(s); });
})();
