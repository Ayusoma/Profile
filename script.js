document.addEventListener('DOMContentLoaded', () => {
    // Fade-in animation cho các section
    const sections = document.querySelectorAll('.fade-in-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Ngắt observer để tăng hiệu suất
            }
        });
    }, { 
        threshold: 0.1, 
        rootMargin: '0px 0px -10% 0px' 
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Xử lý nút cuộn lên đầu
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});