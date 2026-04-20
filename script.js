// GradLink Hub JavaScript

// Navigation function
function goTo(page) {
    window.location.href = page;
}

// Job filtering
function filterJobs() {
    const searchInput = document.getElementById('search').value.toLowerCase();
    const locationInput = document.getElementById('location').value.toLowerCase();
    const jobs = document.querySelectorAll('#jobs .card');

    jobs.forEach(job => {
        const title = job.getAttribute('data-title').toLowerCase();
        const location = job.getAttribute('data-location').toLowerCase();
        const matchesSearch = title.includes(searchInput);
        const matchesLocation = location.includes(locationInput);

        if (matchesSearch && matchesLocation) {
            job.style.display = 'block';
        } else {
            job.style.display = 'none';
        }
    });
}

// Apply for job
function applyJob(jobTitle) {
    alert(`Application submitted for ${jobTitle}!`);
    // In a real app, this would send data to server
}

// Enroll in course
function enroll(course) {
    alert(`Enrolled in ${course}!`);
    // In a real app, this would send data to server
}

// Login function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        alert('Login successful!');
        window.location.href = 'dashboard.html';
    } else {
        alert('Please enter email and password.');
    }
}

// Load dashboard (placeholder)
function loadDashboard() {
    // In a real app, load user data
    console.log('Dashboard loaded');
}

// Show message (for pro_html.html)
function showMessage() {
    alert('Welcome to GradLink Hub!');
}

// Homepage slideshow
const slides = [
    'https://images.pexels.com/photos/4145194/pexels-photo-4145194.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
];
let currentSlideIndex = 0;

function showSlide(index) {
    const slideImage = document.getElementById('heroSlide');
    if (!slideImage) return;
    currentSlideIndex = (index + slides.length) % slides.length;
    slideImage.src = slides[currentSlideIndex];
}

function nextSlide() {
    showSlide(currentSlideIndex + 1);
}

function prevSlide() {
    showSlide(currentSlideIndex - 1);
}

function initSlideshow() {
    if (document.getElementById('heroSlide')) {
        showSlide(0);
        setInterval(nextSlide, 5000);
    }
}

// Terms Modal
function showTermsModal() {
    const modal = document.getElementById('termsModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function acceptTerms() {
    const modal = document.getElementById('termsModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initSlideshow();
    showTermsModal();
});