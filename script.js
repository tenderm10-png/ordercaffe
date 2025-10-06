// CoffeeMood JavaScript Functionality

// Global variables
let favorites = JSON.parse(localStorage.getItem('coffeeMoodFavorites')) || [];
let bookings = JSON.parse(localStorage.getItem('coffeeMoodBookings')) || [];

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupMobileMenu();
    setupGallery();
    setupMenuFavorites();
    setupBookingForm();
    setupAdminPanel();
    setupSmoothScrolling();
}

// Mobile menu functionality
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Gallery functionality
function setupGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.close');

    if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                if (modal && modalImg && modalCaption) {
                    modal.style.display = 'block';
                    modalImg.src = this.src;
                    modalCaption.innerHTML = this.alt;
                }
            });
        });

        // Close modal functionality
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                modal.style.display = 'none';
            });
        }

        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
}

// Menu favorites functionality
function setupMenuFavorites() {
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    
    favoriteButtons.forEach(button => {
        const itemName = button.getAttribute('data-item');
        
        // Check if item is already favorited
        if (favorites.includes(itemName)) {
            button.classList.add('favorited');
            button.textContent = '❤️ Видалено з улюблених';
        }
        
        button.addEventListener('click', function() {
            toggleFavorite(itemName, button);
        });
    });
    
    // Update favorites display
    updateFavoritesDisplay();
}

function toggleFavorite(itemName, button) {
    const index = favorites.indexOf(itemName);
    
    if (index > -1) {
        // Remove from favorites
        favorites.splice(index, 1);
        button.classList.remove('favorited');
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-right: 4px; vertical-align: middle;">
                <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61Z" fill="#8B4513"/>
            </svg>
            Додати в улюблені
        `;
        showNotification('Видалено з улюблених', 'info');
    } else {
        // Add to favorites
        favorites.push(itemName);
        button.classList.add('favorited');
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-right: 4px; vertical-align: middle;">
                <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61Z" fill="#8B4513"/>
            </svg>
            Видалено з улюблених
        `;
        showNotification('Додано в улюблені', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('coffeeMoodFavorites', JSON.stringify(favorites));
    
    // Update favorites display
    updateFavoritesDisplay();
}

function updateFavoritesDisplay() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    if (!favoritesGrid) return;
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p class="no-favorites">Поки що немає улюблених напоїв</p>';
        return;
    }
    
    // Get menu items data
    const menuItems = document.querySelectorAll('.menu-item');
    const favoritesData = [];
    
    menuItems.forEach(item => {
        const itemName = item.getAttribute('data-item');
        if (favorites.includes(itemName)) {
            const title = item.querySelector('h4').textContent;
            const description = item.querySelector('p').textContent;
            const price = item.querySelector('.menu-price').textContent;
            const image = item.querySelector('img').src;
            
            favoritesData.push({
                name: itemName,
                title: title,
                description: description,
                price: price,
                image: image
            });
        }
    });
    
    // Display favorites
    favoritesGrid.innerHTML = favoritesData.map(item => `
        <div class="menu-item">
            <div class="menu-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="menu-content">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="menu-price">${item.price}</div>
                <button class="btn-favorite favorited" data-item="${item.name}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-right: 4px; vertical-align: middle;">
                        <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61Z" fill="#8B4513"/>
                    </svg>
                    Видалено з улюблених
                </button>
            </div>
        </div>
    `).join('');
    
    // Re-attach event listeners to new buttons
    const newFavoriteButtons = favoritesGrid.querySelectorAll('.btn-favorite');
    newFavoriteButtons.forEach(button => {
        const itemName = button.getAttribute('data-item');
        button.addEventListener('click', function() {
            toggleFavorite(itemName, button);
        });
    });
}

// Booking form functionality
function setupBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmission();
        });
        
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }
}

function handleBookingSubmission() {
    const form = document.getElementById('bookingForm');
    const formData = new FormData(form);
    
    // Create booking object
    const booking = {
        id: Date.now(),
        name: formData.get('name'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        guests: formData.get('guests'),
        notes: formData.get('notes'),
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    // Add to bookings array
    bookings.push(booking);
    
    // Save to localStorage
    localStorage.setItem('coffeeMoodBookings', JSON.stringify(bookings));
    
    // Show success message
    showBookingSuccess();
    
    // Reset form
    form.reset();
}

function showBookingSuccess() {
    const successMessage = document.getElementById('bookingSuccess');
    if (successMessage) {
        successMessage.style.display = 'block';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    }
}

// Admin panel functionality
function setupAdminPanel() {
    // Login functionality
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            handleLogout();
        });
    }
    
    // Refresh functionality
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            updateBookingsTable();
            updateStats();
        });
    }
    
    // Clear completed bookings
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');
    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener('click', function() {
            clearCompletedBookings();
        });
    }
    
    // Check if already logged in
    if (localStorage.getItem('coffeeMoodAdminLoggedIn') === 'true') {
        showAdminPanel();
    }
}

function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('loginError');
    
    if (username === 'admin' && password === '1234') {
        localStorage.setItem('coffeeMoodAdminLoggedIn', 'true');
        showAdminPanel();
    } else {
        if (errorMessage) {
            errorMessage.style.display = 'block';
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 3000);
        }
    }
}

function handleLogout() {
    localStorage.removeItem('coffeeMoodAdminLoggedIn');
    showLoginForm();
}

function showAdminPanel() {
    const loginSection = document.getElementById('loginSection');
    const adminPanel = document.getElementById('adminPanel');
    
    if (loginSection) loginSection.style.display = 'none';
    if (adminPanel) adminPanel.style.display = 'block';
    
    updateBookingsTable();
    updateStats();
}

function showLoginForm() {
    const loginSection = document.getElementById('loginSection');
    const adminPanel = document.getElementById('adminPanel');
    
    if (loginSection) loginSection.style.display = 'block';
    if (adminPanel) adminPanel.style.display = 'none';
}

function updateBookingsTable() {
    const tableBody = document.getElementById('bookingsTableBody');
    const noBookings = document.getElementById('noBookings');
    
    if (!tableBody) return;
    
    // Load bookings from localStorage
    bookings = JSON.parse(localStorage.getItem('coffeeMoodBookings')) || [];
    
    if (bookings.length === 0) {
        tableBody.innerHTML = '';
        if (noBookings) noBookings.style.display = 'block';
        return;
    }
    
    if (noBookings) noBookings.style.display = 'none';
    
    // Sort bookings by date (newest first)
    const sortedBookings = bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    tableBody.innerHTML = sortedBookings.map(booking => `
        <tr>
            <td>#${booking.id}</td>
            <td>${booking.name}</td>
            <td>${booking.phone}</td>
            <td>${formatDate(booking.date)}</td>
            <td>${booking.time}</td>
            <td>${booking.guests}</td>
            <td>
                <span class="status-badge status-${booking.status}">
                    ${booking.status === 'pending' ? 'Очікує' : 'Виконано'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    ${booking.status === 'pending' ? 
                        `<button class="btn btn-small btn-primary" onclick="markAsCompleted(${booking.id})">Виконано</button>` : 
                        `<button class="btn btn-small btn-secondary" onclick="markAsPending(${booking.id})">Повернути</button>`
                    }
                    <button class="btn btn-small btn-outline" onclick="deleteBooking(${booking.id})">Видалити</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updateStats() {
    const totalBookings = document.getElementById('totalBookings');
    const pendingBookings = document.getElementById('pendingBookings');
    const completedBookings = document.getElementById('completedBookings');
    
    if (totalBookings) totalBookings.textContent = bookings.length;
    if (pendingBookings) pendingBookings.textContent = bookings.filter(b => b.status === 'pending').length;
    if (completedBookings) completedBookings.textContent = bookings.filter(b => b.status === 'completed').length;
}

function markAsCompleted(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'completed';
        localStorage.setItem('coffeeMoodBookings', JSON.stringify(bookings));
        updateBookingsTable();
        updateStats();
        showNotification('Бронювання позначено як виконане', 'success');
    }
}

function markAsPending(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'pending';
        localStorage.setItem('coffeeMoodBookings', JSON.stringify(bookings));
        updateBookingsTable();
        updateStats();
        showNotification('Бронювання повернуто в очікування', 'info');
    }
}

function deleteBooking(bookingId) {
    if (confirm('Ви впевнені, що хочете видалити це бронювання?')) {
        bookings = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('coffeeMoodBookings', JSON.stringify(bookings));
        updateBookingsTable();
        updateStats();
        showNotification('Бронювання видалено', 'info');
    }
}

function clearCompletedBookings() {
    if (confirm('Ви впевнені, що хочете видалити всі виконані бронювання?')) {
        bookings = bookings.filter(b => b.status !== 'completed');
        localStorage.setItem('coffeeMoodBookings', JSON.stringify(bookings));
        updateBookingsTable();
        updateStats();
        showNotification('Виконані бронювання видалено', 'info');
    }
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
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
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">
                ${type === 'success' ? 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="white"/><path d="M9 12L11 14L15 10" stroke="#4CAF50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : 
                    type === 'error' ? 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="white"/><path d="M15 9L9 15M9 9L15 15" stroke="#F44336" stroke-width="2" stroke-linecap="round"/></svg>' : 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="white"/><path d="M12 16V12M12 8H12.01" stroke="#2196F3" stroke-width="2" stroke-linecap="round"/></svg>'
                }
            </span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-family: 'Poppins', sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animation on scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    document.querySelectorAll('.advantage-card, .menu-item, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function() {
    setupScrollAnimations();
});

// Add loading states to buttons
function addLoadingState(button, text = 'Завантаження...') {
    const originalText = button.textContent;
    button.textContent = text;
    button.disabled = true;
    
    return function removeLoadingState() {
        button.textContent = originalText;
        button.disabled = false;
    };
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return re.test(phone);
}

// Export functions for global access
window.markAsCompleted = markAsCompleted;
window.markAsPending = markAsPending;
window.deleteBooking = deleteBooking;
