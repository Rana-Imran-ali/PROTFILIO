document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. DYNAMIC DATA
       ========================================= */
    const projects = [
        {
            title: "Personal Blog",
            desc: "A minimalist blog designed for readability, featuring distinct typography and a dark mode toggle.",
            tags: ["HTML", "CSS", "JS"],
            gradient: "p1"
        },
        {
            title: "E-Commerce Platform",
            desc: "A fully responsive shopping interface with product grids, filtering, and a dynamic cart system.",
            tags: ["React", "Node", "API"],
            gradient: "p2"
        },
        {
            title: "Portfolio Showcase",
            desc: "The website you are looking at right now. Designed to showcase skills and identity effectively.",
            tags: ["Design", "Animation"],
            gradient: "p3"
        }
    ];

    const notifications = [
        {
            title: "Project Update",
            message: "The backend integration for the E-Commerce site is 80% complete.",
            time: "2 hours ago"
        },
        {
            title: "Design Review",
            message: "New mockups for the landing page are ready for your review.",
            time: "Yesterday"
        },
        {
            title: "Maintenance",
            message: "Server maintenance scheduled for this weekend. No downtime expected.",
            time: "2 days ago"
        }
    ];

    /* =========================================
       2. RENDER FUNCTIONS
       ========================================= */
    const projectsContainer = document.getElementById('projects-container');
    const notificationList = document.getElementById('notification-list');

    // Render Projects
    if (projectsContainer) {
        projects.forEach(project => {
            const tagsHtml = project.tags.map(tag => `<span>${tag}</span>`).join('');
            const card = document.createElement('article');
            card.className = 'project-card';
            card.innerHTML = `
                <div class="project-image">
                    <div class="img-placeholder ${project.gradient}"></div>
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p>${project.desc}</p>
                    <div class="tags">${tagsHtml}</div>
                    <a href="#" class="btn-link">View Demo <ion-icon name="arrow-forward-outline"></ion-icon></a>
                </div>
            `;
            projectsContainer.appendChild(card);
        });
    }

    // Render Notifications (Mock)
    function renderNotifications() {
        if (!notificationList) return;
        notificationList.innerHTML = '';
        notifications.forEach(notif => {
            const li = document.createElement('li');
            li.className = 'notification-item';
            li.innerHTML = `
                <div class="notif-icon"><ion-icon name="information-circle"></ion-icon></div>
                <div class="notif-content">
                    <h4>${notif.title}</h4>
                    <p>${notif.message}</p>
                    <span class="notif-time">${notif.time}</span>
                </div>
            `;
            notificationList.appendChild(li);
        });
    }


    /* =========================================
       3. NAVIGATION & UI EVENTS
       ========================================= */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        });
    });

    // Active Link Highlighter & Fade Animations
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                const id = entry.target.getAttribute('id');
                if (id) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, { threshold: 0.25, rootMargin: "-100px 0px -50px 0px" });

    sections.forEach(section => {
        section.classList.add('fade-section');
        observer.observe(section);
    });


    /* =========================================
       4. AUTHENTICATION & MODALS
       ========================================= */
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const closeModals = document.querySelectorAll('.close-modal');
    const loginForm = document.getElementById('login-form');
    const userProfileBtn = document.getElementById('user-profile-btn');
    const dashboardModal = document.getElementById('dashboard-modal');
    const logoutBtn = document.getElementById('logout-btn');

    // Open Login Modal
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginModal.classList.remove('hidden');
        });
    }

    // Close Modals
    closeModals.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').classList.add('hidden');
        });
    });

    // Close on click outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.add('hidden');
        }
    });

    // Handle Login Submit
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            // MOCK AUTHENTICATION
            if (email === 'client@example.com' && password === 'password') {
                // Success
                loginModal.classList.add('hidden');
                loginBtn.classList.add('hidden');
                userProfileBtn.classList.remove('hidden');
                alert('Login Successful! Welcome back.');
            } else {
                alert('Invalid credentials. Try client@example.com / password');
            }
        });
    }

    // Open Dashboard
    if (userProfileBtn) {
        userProfileBtn.addEventListener('click', () => {
            renderNotifications(); // Refresh notifications
            dashboardModal.classList.remove('hidden');
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            userProfileBtn.classList.add('hidden');
            loginBtn.classList.remove('hidden');
            dashboardModal.classList.add('hidden');
            alert('Logged out successfully.');
        });
    }
});
