/* ================================================== */
/* TUTORFIND ENHANCED - COMPREHENSIVE FEATURES */
/* ================================================== */

// Dark Mode Management
class DarkModeManager {
    constructor() {
        this.isDarkMode = localStorage.getItem('tutorfind-darkmode') === 'true';
        this.init();
    }

    init() {
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) {
            toggle.addEventListener('click', () => this.toggle());
            if (this.isDarkMode) this.enable();
        }
    }

    toggle() {
        if (this.isDarkMode) {
            this.disable();
        } else {
            this.enable();
        }
    }

    enable() {
        document.body.classList.add('dark-mode');
        this.isDarkMode = true;
        localStorage.setItem('tutorfind-darkmode', 'true');
        this.updateToggleIcon(true);
    }

    disable() {
        document.body.classList.remove('dark-mode');
        this.isDarkMode = false;
        localStorage.setItem('tutorfind-darkmode', 'false');
        this.updateToggleIcon(false);
    }

    updateToggleIcon(isDark) {
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) {
            toggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        }
    }
}

// Notification/Toast System
class NotificationManager {
    static show(message, type = 'success', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <i class="fa-solid fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideInUp 0.4s ease-out reverse';
            setTimeout(() => toast.remove(), 400);
        }, duration);
    }
}

// Ripple Effect Generator
function addRippleEffect(element) {
    if (!element) return;
    
    element.addEventListener('click', function(event) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

// Favorites Management
class FavoritesManager {
    constructor() {
        this.favorites = JSON.parse(localStorage.getItem('tutorfind-favorites') || '[]');
    }

    add(classId) {
        if (!this.favorites.includes(classId)) {
            this.favorites.push(classId);
            this.save();
            return true;
        }
        return false;
    }

    remove(classId) {
        this.favorites = this.favorites.filter(id => id !== classId);
        this.save();
    }

    has(classId) {
        return this.favorites.includes(classId);
    }

    save() {
        localStorage.setItem('tutorfind-favorites', JSON.stringify(this.favorites));
    }

    getAll() {
        return this.favorites;
    }
}

// Rating System
class RatingManager {
    constructor() {
        this.ratings = JSON.parse(localStorage.getItem('tutorfind-ratings') || '{}');
    }

    addRating(classId, rating, review = '') {
        if (!this.ratings[classId]) {
            this.ratings[classId] = [];
        }
        this.ratings[classId].push({ rating, review, date: new Date().toISOString() });
        this.save();
    }

    getAverageRating(classId) {
        if (!this.ratings[classId] || this.ratings[classId].length === 0) return 0;
        const sum = this.ratings[classId].reduce((acc, r) => acc + r.rating, 0);
        return (sum / this.ratings[classId].length).toFixed(1);
    }

    getRatings(classId) {
        return this.ratings[classId] || [];
    }

    save() {
        localStorage.setItem('tutorfind-ratings', JSON.stringify(this.ratings));
    }
}

// Form Validation
class FormValidator {
    static validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    static validatePassword(password) {
        return password.length >= 6;
    }

    static validatePhoneNumber(phone) {
        const regex = /^[0-9]{10}$/;
        return regex.test(phone.replace(/\D/g, ''));
    }

    static showError(input, message) {
        input.classList.add('error');
        const feedback = document.createElement('div');
        feedback.className = 'input-feedback error';
        feedback.textContent = message;
        input.parentElement.appendChild(feedback);
    }

    static showSuccess(input) {
        input.classList.remove('error');
        input.classList.add('success');
    }
}

// Confetti Animation
function triggerConfetti() {
    const colors = ['#ac4ed5', '#6c63ff', '#00b4d8', '#27ae60', '#f39c12'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animation = `confettiFall ${2 + Math.random() * 1}s ease-in forwards`;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// Lazy Load Images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
}

// Main Application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Managers
    const darkModeManager = new DarkModeManager();
    const favoritesManager = new FavoritesManager();
    const ratingManager = new RatingManager();

    const searchBtn = document.querySelector('.search-btn');
    const searchCentre = document.querySelector('.search-centre');
    const searchLocation = document.querySelector('.search-location');
    const resultsSection = document.getElementById('searchResults');
    const resultsContainer = document.getElementById('resultsContainer');
    const noResults = document.getElementById('noResults');
    const filterBtn = document.querySelector('.filter-btn');
    const filterMenu = document.getElementById('filterMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const userTools = document.getElementById('userTools');
    const userGreeting = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginPageButton = document.getElementById('loginPageButton')?.parentElement;
    const homeAccountPanel = document.getElementById('homeAccountPanel');
    const accountHeader = document.getElementById('accountHeader');
    const accountDescription = document.getElementById('accountDescription');
    const accountButtons = document.getElementById('accountButtons');
    const classList = document.getElementById('classList');

    // Enhanced Classes Data with Ratings and Reviews
    const centres = [
        {
            id: 'vedic-classes',
            name: 'Vedic Classes',
            description: 'Traditional Vedic tuition and spiritual learning for students of all ages.',
            price: 5000,
            location: 'any',
            type: 'online',
            tags: ['vedic', 'vedic classes', 'vedic tuition', 'spiritual'],
            url: '../projectclasses/template1/index.html',
            teachers: 5,
            students: 2400,
            reviews: 450
        },
        {
            id: 'excel-coaching',
            name: 'Excel Coaching Classes',
            description: 'Specializing in Engineering and Medical entrance exams. Experienced faculty and proven results.',
            price: 8000,
            location: 'Mumbai',
            type: 'offline',
            tags: ['engineering', 'medical', 'exam', 'coaching'],
            url: '#',
            teachers: 12,
            students: 5600,
            reviews: 890
        },
        {
            id: 'scholars-academy',
            name: 'Scholars Academy',
            description: 'Expert guidance for CBSE and ICSE board examinations for classes 8th to 12th.',
            price: 6500,
            location: 'Delhi',
            type: 'hybrid',
            tags: ['cbse', 'icse', 'board', 'exam'],
            url: '#',
            teachers: 8,
            students: 3200,
            reviews: 620
        },
        {
            id: 'concept-clear',
            name: 'Concept Clear Tutors',
            description: 'Personalized one-on-one and small group tuitions for all subjects. Building strong foundations.',
            price: 4000,
            location: 'Bangalore',
            type: 'online',
            tags: ['personalized', 'tuition', 'small-group', 'foundation'],
            url: '#',
            teachers: 20,
            students: 1800,
            reviews: 340
        }
    ];

    // Filter State
    let currentFilters = {
        classType: [],
        priceRange: 10000,
        minRating: 0
    };

    // Normalize String
    function normalize(text) {
        return (text || '').trim().toLowerCase();
    }

    // Get Current User
    function getCurrentUser() {
        const raw = localStorage.getItem('tutorfindUser');
        return raw ? JSON.parse(raw) : null;
    }

    // Render Results with Enhanced Cards
    function renderResults(items) {
        resultsContainer.innerHTML = '';
        if (items.length === 0) {
            noResults.classList.remove('hidden');
            return;
        }

        noResults.classList.add('hidden');
        items.forEach((item, index) => {
            const isFavorited = favoritesManager.has(item.id);
            const avgRating = ratingManager.getAverageRating(item.id);
            const card = document.createElement('div');
            card.className = 'result-card stagger-item';
            card.style.animationDelay = (index * 0.1) + 's';
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                    <div>
                        <h3>${item.name}</h3>
                        <div class="star-rating" style="margin: 8px 0;">
                            ${[...Array(5)].map((_, i) => `<span class="star ${i < Math.floor(avgRating) ? 'active' : ''}">${i < avgRating ? '★' : '☆'}</span>`).join('')}
                            <span style="margin-left: 8px; color: #666;">${avgRating}/5 (${ratingManager.getRatings(item.id).length})</span>
                        </div>
                    </div>
                    <button class="heart-icon ${isFavorited ? 'favorited' : ''}" data-class-id="${item.id}">
                        <i class="fa-${isFavorited ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>
                <p>${item.description}</p>
                <div style="display: flex; gap: 12px; margin: 12px 0; flex-wrap: wrap;">
                    <span class="badge"><i class="fa-solid fa-tag"></i> ₹${item.price}/month</span>
                    <span class="badge"><i class="fa-solid fa-map-pin"></i> ${item.location}</span>
                    <span class="badge"><i class="fa-solid fa-video"></i> ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
                </div>
                <div style="display: flex; gap: 12px; margin: 12px 0; font-size: 13px; color: #666;">
                    <span><i class="fa-solid fa-user"></i> ${item.teachers} Teachers</span>
                    <span><i class="fa-solid fa-users"></i> ${item.students} Students</span>
                    <span><i class="fa-solid fa-comment"></i> ${item.reviews} Reviews</span>
                </div>
                <div style="display: flex; gap: 10px; margin-top: 16px;">
                    <button class="banner-btn" data-class-id="${item.id}">View Details</button>
                    <button class="banner-link" data-class-id="${item.id}">Quick Enroll</button>
                </div>
            `;
            resultsContainer.appendChild(card);

            // Add ripple effect to buttons
            card.querySelectorAll('button').forEach(btn => {
                addRippleEffect(btn);
                btn.addEventListener('click', function() {
                    if (this.classList.contains('heart-icon')) {
                        const classId = this.dataset.classId;
                        if (favoritesManager.has(classId)) {
                            favoritesManager.remove(classId);
                            this.classList.remove('favorited');
                            NotificationManager.show('Removed from favorites', 'error');
                        } else {
                            favoritesManager.add(classId);
                            this.classList.add('favorited');
                            NotificationManager.show('Added to favorites!', 'success');
                        }
                    }
                });
            });

            // View Details Click
            card.querySelector('.banner-btn')?.addEventListener('click', function() {
                const classId = this.dataset.classId;
                const classData = items.find(c => c.id === classId);
                showClassDetails(classData);
            });

            // Quick Enroll Click
            card.querySelector('.banner-link')?.addEventListener('click', function() {
                const classId = this.dataset.classId;
                showQuickEnrollModal(classId);
            });
        });
    }

    // Show Class Details Modal
    function showClassDetails(classData) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content stagger-item" style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 32px;
                border-radius: 20px;
                max-width: 500px;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                z-index: 10000;
            ">
                <button onclick="this.parentElement.parentElement.remove()" style="
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                "><i class="fa-solid fa-xmark"></i></button>
                <h2>${classData.name}</h2>
                <p>${classData.description}</p>
                <div style="margin: 20px 0; padding: 16px; background: #f5f5f5; border-radius: 12px;">
                    <div style="margin-bottom: 12px;"><strong>Price:</strong> ₹${classData.price}/month</div>
                    <div style="margin-bottom: 12px;"><strong>Type:</strong> ${classData.type.charAt(0).toUpperCase() + classData.type.slice(1)}</div>
                    <div style="margin-bottom: 12px;"><strong>Location:</strong> ${classData.location}</div>
                    <div><strong>Average Rating:</strong> ${ratingManager.getAverageRating(classData.id)}/5</div>
                </div>
                <button class="banner-btn" onclick="showQuickEnrollModal('${classData.id}'); this.parentElement.parentElement.remove();" style="width: 100%; margin-top: 16px; padding: 14px;">Enroll Now</button>
            </div>
            <div onclick="this.remove()" style="
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.5);
                z-index: 9999;
            "></div>
        `;
        document.body.appendChild(modal);
    }

    // Quick Enroll Modal
    function showQuickEnrollModal(classId) {
        const classData = centres.find(c => c.id === classId);
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 32px;
                border-radius: 20px;
                max-width: 450px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                z-index: 10000;
            ">
                <button onclick="this.parentElement.parentElement.remove()" style="
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                "><i class="fa-solid fa-xmark"></i></button>
                <h2>Enroll in ${classData.name}</h2>
                <form onsubmit="return enrollClass('${classId}', event)">
                    <div class="input-group">
                        <label>Full Name</label>
                        <input type="text" required placeholder="Your full name">
                    </div>
                    <div class="input-group">
                        <label>Email</label>
                        <input type="email" required placeholder="your@email.com">
                    </div>
                    <div class="input-group">
                        <label>Phone Number</label>
                        <input type="tel" required placeholder="Your phone number">
                    </div>
                    <button type="submit" class="banner-btn" style="width: 100%; margin-top: 16px; padding: 14px;">Complete Enrollment</button>
                </form>
            </div>
            <div onclick="this.remove()" style="
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.5);
                z-index: 9999;
            "></div>
        `;
        document.body.appendChild(modal);
    }

    // Enroll Class
    window.enrollClass = function(classId, event) {
        event.preventDefault();
        triggerConfetti();
        NotificationManager.show(`Successfully enrolled in class! 🎉`, 'success', 5000);
        setTimeout(() => {
            document.querySelector('.modal-content').parentElement.remove();
        }, 1000);
        return false;
    };

    // Show Class Details Modal
    window.showClassDetails = showClassDetails;
    window.showQuickEnrollModal = showQuickEnrollModal;

    // Filter Dropdown Toggle
    if (filterBtn && filterMenu) {
        filterBtn.addEventListener('click', () => {
            filterMenu.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.filter-dropdown')) {
                filterMenu.classList.remove('active');
            }
        });
    }

    // Mobile Menu Handlers
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay?.classList.remove('hidden');
        });
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenuOverlay?.classList.add('hidden');
        });
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', (event) => {
            if (event.target === mobileMenuOverlay) {
                mobileMenuOverlay.classList.add('hidden');
            }
        });
    }

    // Search Functionality
    function runSearch() {
        const query = normalize(searchCentre.value);
        const location = normalize(searchLocation.value);
        const matches = centres.filter(item => {
            const matchesQuery = query === '' || item.tags.some(tag => tag.includes(query));
            const matchesLocation = location === '' || item.location.toLowerCase().includes(location) || item.location === 'any';
            return matchesQuery && matchesLocation;
        });

        resultsSection.classList.remove('hidden');
        renderResults(matches);
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', (event) => {
            event.preventDefault();
            runSearch();
        });
    }

    if (searchCentre) {
        searchCentre.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                runSearch();
            }
        });
    }

    // User Functions
    function getStudentApplications() {
        return JSON.parse(localStorage.getItem('tutorfindStudentApplications') || '[]');
    }

    function renderStudentClasses() {
        const applications = getStudentApplications();
        if (applications.length === 0) {
            classList.classList.add('hidden');
            return;
        }
        classList.classList.remove('hidden');
        classList.innerHTML = '<h3>Your Enrolled Classes</h3>' + applications.map(application => `
            <div class="class-card stagger-item">
                <h4>${application}</h4>
                <p>Status: Active</p>
            </div>`).join('');
    }

    function renderAccountSection(user) {
        if (!user) return;
        userGreeting.textContent = `Hi, ${user.name}`;
        accountHeader.textContent = user.type === 'student' ? 'Welcome back, student!' : user.type === 'centre' ? 'Welcome back, teacher!' : 'Welcome back, admin!';
        accountDescription.textContent = user.type === 'student'
            ? 'Browse classes, apply in one click, and keep your learning on the home page.'
            : user.type === 'centre'
            ? 'Add classes, share your centre, and manage your offerings from here.'
            : 'Use the home page to view site activity and manage the platform.';

        accountButtons.innerHTML = '';
        
        // Browse Classes button
        const browseBtn = document.createElement('a');
        browseBtn.href = '../projectclasses/template1/index.html';
        browseBtn.className = 'banner-btn';
        browseBtn.textContent = 'Browse Classes';
        accountButtons.appendChild(browseBtn);

        // Dashboard button based on user type
        const dashboardBtn = document.createElement('a');
        dashboardBtn.className = 'banner-link';
        if (user.type === 'student') {
            dashboardBtn.href = '06_student_profile.html';
            dashboardBtn.textContent = 'Student Dashboard';
        } else if (user.type === 'centre') {
            dashboardBtn.href = '05_centre_dashboard.html';
            dashboardBtn.textContent = 'Centre Dashboard';
        } else if (user.type === 'admin') {
            dashboardBtn.href = 'admin_dashboard.html';
            dashboardBtn.textContent = 'Admin Dashboard';
        }
        accountButtons.appendChild(dashboardBtn);

        if (user.type === 'student') {
            renderStudentClasses();
        }
    }

    function updateLoginState() {
        const user = getCurrentUser();
        if (user) {
            // Hide login button
            if (loginPageButton) {
                loginPageButton.classList.add('hidden');
            }
            userTools.classList.remove('hidden');
            userTools.style.display = 'flex';
            homeAccountPanel.classList.remove('hidden');
            renderAccountSection(user);
        } else {
            // Show login button
            if (loginPageButton) {
                loginPageButton.classList.remove('hidden');
            }
            userTools.classList.add('hidden');
            userTools.style.display = 'none';
            homeAccountPanel.classList.add('hidden');
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('tutorfindUser');
            window.location.href = '01_index.html';
        });
    }

    // Initialize
    updateLoginState();
    setupLazyLoading();

    // Add ripple to all buttons
    document.querySelectorAll('button, .std, .search-btn, .login-btn').forEach(btn => {
        addRippleEffect(btn);
    });
});
