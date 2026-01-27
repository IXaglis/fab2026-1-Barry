// Toggle homework weeks
function toggleWeek(weekNumber) {
    const weekElement = document.getElementById('week' + weekNumber);
    const homeworkItem = weekElement.parentElement.parentElement;
    
    homeworkItem.classList.toggle('expanded');
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize all homework items as collapsed (optional: can be expanded by default)
document.addEventListener('DOMContentLoaded', function () {
    // You can add initialization code here
    
    // Add animation to project card on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe project card
    const projectCard = document.querySelector('.project-card');
    if (projectCard) {
        projectCard.style.opacity = '0';
        projectCard.style.transform = 'translateY(30px)';
        projectCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(projectCard);
    }

    // Observe skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(30px)';
        category.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(category);
    });
});

// Optional: Auto-expand current week or recent weeks
function expandRecentWeeks() {
    const currentDate = new Date();
    const currentWeek = Math.ceil((currentDate - new Date(2026, 0, 1)) / (7 * 24 * 60 * 60 * 1000));
    
    // Expand the current week and a few previous weeks
    for (let i = Math.max(1, currentWeek - 1); i <= Math.min(20, currentWeek + 1); i++) {
        const weekElement = document.getElementById('week' + i);
        if (weekElement) {
            const homeworkItem = weekElement.parentElement.parentElement;
            homeworkItem.classList.add('expanded');
        }
    }
}

// Uncomment below to auto-expand recent weeks
// expandRecentWeeks();