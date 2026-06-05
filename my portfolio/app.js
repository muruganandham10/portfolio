// Copied from index.js to support GitHub Pages renamed asset.
// If you later change index.js, copy changes here as well.

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScrolling();
    initProjectFiltering();
    initProjectModal();
    initNavbarScroll();
    initContactForm();
});

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header')) {
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
    });
}

/* ============================================
   SMOOTH SCROLLING
   ============================================ */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   PROJECT FILTERING
   ============================================ */
function initProjectFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter and animate cards
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const shouldShow = filterValue === 'all' || category === filterValue;

                if (shouldShow) {
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ============================================
   PROJECT MODAL
   ============================================ */
function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');

    const projectData = {
        1: {
            title: 'Real-Time Intrusion Detection System',
            category: 'Machine Learning & Network Security',
            description: 'An advanced network security system that uses machine learning algorithms to detect and classify network intrusions in real-time.',
            technologies: ['Python', 'Machine Learning', 'TensorFlow', 'Scapy', 'NumPy', 'Pandas'],
            features: [
                'Real-time packet capture and analysis',
                'ML-based anomaly detection',
                'Network traffic classification',
                'Alert generation and logging',
                'Interactive dashboard for monitoring'
            ],
            challenges: 'Building an accurate model that can detect zero-day attacks while maintaining low false-positive rates.',
            outcome: 'Achieved 94% accuracy in detecting intrusion patterns with minimal false positives.',
            projectLink: 'https://github.com/muruganandham10/Intrusion-Detection-System-using-Machine-Learning-for-Real-Time-network/tree/main/ml%20alert'
        },
        2: {
            title: 'Student Management System',
            projectLink: 'https://github.com/muruganandham10/Student-Management-RestAPI/tree/master/StudentDetails',
            category: 'Backend Development',
            description: 'A comprehensive backend system for managing inventory, sales transactions, and customer relationships in a laptop retail environment.',
            technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'Postman', 'Maven'],
            features: [
                'Complete student record management (Create, Read, Update, Delete)',
                'RESTful API endpoints for seamless data manipulation',
                'MySQL database integration using Spring Data JPA',
                'Server-side data validation for incoming API requests',
                'Centralized exception handling for structured error responses'
            ],
            challenges: 'Designing an efficient database schema using Spring Data JPA to handle complex many-to-many relationships between students, courses, and attendance records without causing performance bottlenecks.',
            outcome: 'Successfully developed a scalable, well-documented REST API capable of handling complex relational queries efficiently, protected by strict server-side validation and secure error handling.'
        },
        3: {
            title: 'Employee Management System',
            projectLink: 'https://github.com/muruganandham10/Employee-Details-Management-REST-API9/tree/master/EmployeeDetails',
            category: 'Backend Development',
            description: 'A robust employee management backend handling CRUD operations, attendance tracking, roles and permissions, built with Java and Spring Boot backed by MySQL.',
            technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'Postman', 'Maven'],
            features: [
                'Employee CRUD and profile management',
                'Attendance and leave tracking',
                'Role-based access control',
                'RESTful APIs for integration',
                'Database migrations and backups'
            ],
            challenges: 'Ensuring data consistency and transactional integrity across multiple services.',
            outcome: 'Scalable service with clear API contracts suitable for integration with HR tools.'
        },
        4: {
            title: 'Bank Application',
            projectLink: 'https://github.com/muruganandham10/Bank-Application/tree/main/banking-app',
            category: 'Backend Development',
            description: 'Core banking application prototype for account management, transfers and transaction history built using Java, Spring Boot and H2 in-memory database for rapid testing and demos.',
            technologies: ['Java', 'Spring Boot', 'H2', 'REST API', 'Spring Data'],
            features: [
                'Account creation and management',
                'Fund transfers with validation',
                'Transaction history and statements',
                'Simple authentication and authorization',
                'In-memory H2 database for quick demos'
            ],
            challenges: 'Simulating transactional behaviors and ensuring ACID properties in demo environment.',
            outcome: 'A reliable prototype demonstrating core banking workflows and API endpoints.'
        }
    };

    // Ensure every project has a projectLink placeholder
    Object.keys(projectData).forEach(id => {
        if (!projectData[id].projectLink) projectData[id].projectLink = `PASTE_PROJECT_LINK_HERE_${id}`;
    });

    viewProjectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const project = projectData[projectId];

            const modalBody = `
                <h2 style="margin-bottom: 10px;">${project.title}</h2>
                <p style="color: #14b8a6; font-weight: 600; margin-bottom: 20px;">${project.category}</p>
                
                <h3 style="font-size: 1.1rem; margin-top: 20px; margin-bottom: 10px;">Overview</h3>
                <p style="color: #4b5563; line-height: 1.6;">${project.description}</p>

                <h3 style="font-size: 1.1rem; margin-top: 20px; margin-bottom: 10px;">Technologies Used</h3>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;">
                    ${project.technologies.map(tech => `<span style="padding: 6px 12px; background: #ccfbf1; color: #0d9488; border-radius: 15px; font-size: 0.85rem; font-weight: 600;">${tech}</span>`).join('')}
                </div>

                <h3 style="font-size: 1.1rem; margin-top: 20px; margin-bottom: 10px;">Key Features</h3>
                <ul style="margin-left: 20px; line-height: 1.8; color: #4b5563;">
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>

                <h3 style="font-size: 1.1rem; margin-top: 20px; margin-bottom: 10px;">Challenges & Solutions</h3>
                <p style="color: #4b5563; line-height: 1.6; margin-bottom: 10px;"><strong>Challenge:</strong> ${project.challenges}</p>
                <p style="color: #4b5563; line-height: 1.6;"><strong>Outcome:</strong> ${project.outcome}</p>

                <h3 style="font-size: 1.1rem; margin-top: 20px; margin-bottom: 10px;">Project Link</h3>
                <p style="color: #4b5563; line-height: 1.6; margin-bottom: 10px;">
                    Paste your GitHub/Project URL here:
                    <br/>
                    <a href="${project.projectLink}" target="_blank" rel="noopener" style="color: #0d9488; font-weight: 700;">
                        ${project.projectLink}
                    </a>
                </p>
            `;

            document.getElementById('modalBody').innerHTML = modalBody;
            modal.classList.add('active');
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.classList.remove('active');
        }
    });
}

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
function initNavbarScroll() {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
        }
    });
}

/* ============================================
   CONTACT FORM HANDLER
   ============================================ */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        const recipient = 'muruganandhamlakshmanan223@gmail.com';
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`);

        const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
        const mailtoAnchor = document.createElement('a');

        mailtoAnchor.href = mailtoLink;
        mailtoAnchor.style.display = 'none';
        document.body.appendChild(mailtoAnchor);
        mailtoAnchor.click();
        document.body.removeChild(mailtoAnchor);

        setTimeout(() => contactForm.reset(), 500);
    });
}

/* ============================================
   UTILITY: Add animation classes
   ============================================ */
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.skill-group, .project-card');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
        }
    });
});

