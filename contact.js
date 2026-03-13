
// my own custom cursor design location detected of the actual cursor and moved the custom cursor accordinly 
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";
});
// 1. Scroll Reveal Logic
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'));
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 2. Immediate Form Success Logic
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.submit-btn');
    
    // Switch to success state immediately
    btn.innerHTML = `<span>✓ Application Received!</span>`;
    btn.style.backgroundColor = 'var(--accent)';
    btn.style.pointerEvents = 'none';
    e.target.reset();

    // Revert button appearance after 3 seconds
    setTimeout(() => {
        btn.innerHTML = `<span>Submit Application</span><span class="arrow-circle">→</span>`;
        btn.style.backgroundColor = '';
        btn.style.pointerEvents = 'all';
    }, 3000);
}