// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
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

// Instagram Gallery - Sample Images (fallback)
const galleryGrid = document.getElementById('galleryGrid');

// Sample decoration images for demonstration
const sampleImages = [
    {
        url: 'wedding.jpeg',
        caption: 'Wedding Decoration - लग्न सजावट',
        date: '2026-02-01'
    },
    {
        url: 'birthday.jpeg',
        caption: 'Birthday Party Setup - वाढदिवस सजावट',
        date: '2026-01-28'
    },
    {
        url: 'engagement.jpeg',
        caption: 'Engagement Ceremony - साखरपुडा सोहळा',
        date: '2026-01-25'
    },
    {
        url: 'reception.jpeg',
        caption: 'Reception Decor - रिसेप्शन सजावट',
        date: '2026-01-20'
    },
    {
        url: 'floral.jpeg',
        caption: 'Floral Arrangements - फुलांची सजावट',
        date: '2026-01-15'
    },
    {
        url: 'stage.jpeg',
        caption: 'Stage Decoration - स्टेज सजावट',
        date: '2026-01-10'
    }
];

// Function to load gallery images
function loadGallery() {
    galleryGrid.innerHTML = '';
    
    sampleImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item fade-in';
        galleryItem.style.animationDelay = `${index * 0.1}s`;
        
        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.caption}" loading="lazy">
            <div class="gallery-overlay">
                <p style="color: white; font-weight: 500;">${image.caption}</p>
                <p style="color: var(--gold); font-size: 0.9rem;">${image.date}</p>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => {
            openModal(image.url, image.caption, image.date);
        });
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Modal functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.modal-close');

function openModal(imgSrc, caption, date) {
    modal.style.display = 'block';
    modalImg.src = imgSrc;
    modalCaption.innerHTML = `
        <h3 style="margin-bottom: 10px;">${caption}</h3>
        <p style="color: var(--gold);">${date}</p>
        <a href="https://www.instagram.com/decor_wale_rahata" target="_blank" 
           style="color: white; text-decoration: none; margin-top: 10px; display: inline-block;">
            View on Instagram →
        </a>
    `;
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Load gallery on page load
window.addEventListener('DOMContentLoaded', () => {
    loadGallery();
});

// WhatsApp floating button (optional enhancement)
const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/919834771209';
whatsappBtn.target = '_blank';
whatsappBtn.className = 'whatsapp-float';
whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
whatsappBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    background: #25D366;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
    z-index: 999;
    transition: all 0.3s ease;
    text-decoration: none;
`;

whatsappBtn.addEventListener('mouseenter', () => {
    whatsappBtn.style.transform = 'scale(1.1)';
    whatsappBtn.style.boxShadow = '0 6px 25px rgba(37, 211, 102, 0.6)';
});

whatsappBtn.addEventListener('mouseleave', () => {
    whatsappBtn.style.transform = 'scale(1)';
    whatsappBtn.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.4)';
});

document.body.appendChild(whatsappBtn);

console.log('Decorwale Rahata website loaded successfully! 🪅');
