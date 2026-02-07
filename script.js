// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Logo click to refresh page
const logo = document.getElementById('logo');
if (logo) {
    logo.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create refresh animation
        const refreshOverlay = document.createElement('div');
        refreshOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0A174E 0%, #1A237E 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        `;
        
        refreshOverlay.innerHTML = `
            <div class="logo-animation" style="width: 80px; height: 80px; margin-bottom: 20px;">
                <div class="logo-particle" style="background: #F5D042;"></div>
                <div class="logo-particle" style="background: #F5D042;"></div>
                <div class="logo-particle" style="background: #F5D042;"></div>
                <div class="logo-particle" style="background: #F5D042;"></div>
            </div>
            <h2 style="color: #F5D042; font-family: 'Inter', sans-serif;">Refreshing Stackly...</h2>
        `;
        
        document.body.appendChild(refreshOverlay);
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particle-rotate {
                0%, 100% { transform: rotate(0deg) translateX(30px); }
                50% { transform: rotate(180deg) translateX(30px); }
            }
            .logo-particle {
                position: absolute;
                width: 15px;
                height: 15px;
                border-radius: 50%;
                animation: particle-rotate 2s infinite ease-in-out;
            }
            .logo-particle:nth-child(1) {
                top: 0;
                left: 32.5px;
                animation-delay: 0s;
            }
            .logo-particle:nth-child(2) {
                top: 32.5px;
                right: 0;
                animation-delay: 0.5s;
            }
            .logo-particle:nth-child(3) {
                bottom: 0;
                left: 32.5px;
                animation-delay: 1s;
            }
            .logo-particle:nth-child(4) {
                top: 32.5px;
                left: 0;
                animation-delay: 1.5s;
            }
        `;
        document.head.appendChild(style);
        
        // Refresh after animation
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    });
}

// Function to navigate to 404 page with transition
function navigateTo404() {
    // Create transition effect
    const transitionOverlay = document.createElement('div');
    transitionOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0A174E 0%, #B80C09 100%);
        z-index: 9998;
        transform: translateX(100%);
        animation: slideIn 0.5s ease forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(transitionOverlay);
    
    setTimeout(() => {
        window.location.href = '404.html';
    }, 500);
}

// Learn More button
const learnMoreBtn = document.getElementById('learnMoreBtn');
if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        navigateTo404();
    });
}

// All buttons that should go to 404 page
const buttonsTo404 = [
    'signInBtn', 'getStartedBtn', 'contactSalesBtn',
    'featuresLink', 'pricingLink', 'aboutLink', 'contactLink',
    'productFeatures', 'productPricing', 'productApi', 'productIntegrations',
    'companyAbout', 'companyCareers', 'companyBlog', 'companyPress',
    'resourceHelp', 'resourceContact', 'resourceStatus', 'resourceSecurity'
];

buttonsTo404.forEach(buttonId => {
    const button = document.getElementById(buttonId);
    if (button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo404();
        });
    }
});

// Mobile menu
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        // Create mobile menu
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 23, 78, 0.98);
            backdrop-filter: blur(20px);
            z-index: 2000;
            display: flex;
            flex-direction: column;
            padding: 40px;
            transform: translateX(-100%);
            animation: slideInRight 0.3s ease forwards;
        `;
        
        mobileMenu.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
                <div class="logo">
                    <div class="logo-icon">
                        <i class="fas fa-crown"></i>
                    </div>
                    <span>STACKLY<span class="logo-accent">PAY</span></span>
                </div>
                <div class="mobile-menu-close" style="font-size: 24px; color: #F5D042; cursor: pointer;">
                    <i class="fas fa-times"></i>
                </div>
            </div>
            <div class="mobile-menu-links" style="display: flex; flex-direction: column; gap: 20px;">
                <a href="#" class="nav-link active" style="color: #F5D042;"><i class="fas fa-home"></i> Home</a>
                <a href="#" class="nav-link"><i class="fas fa-star"></i> Features</a>
                <a href="#" class="nav-link"><i class="fas fa-tag"></i> Pricing</a>
                <a href="#" class="nav-link"><i class="fas fa-info-circle"></i> About</a>
                <a href="#" class="nav-link"><i class="fas fa-envelope"></i> Contact</a>
            </div>
            <div class="mobile-menu-buttons" style="margin-top: 40px; display: flex; flex-direction: column; gap: 15px;">
                <button class="btn btn-ghost" id="mobileSignIn">
                    <i class="fas fa-sign-in-alt"></i> Sign In
                </button>
                <button class="btn btn-primary" id="mobileGetStarted">
                    <i class="fas fa-rocket"></i> Get Started
                </button>
            </div>
        `;
        
        document.body.appendChild(mobileMenu);
        document.body.style.overflow = 'hidden';
        
        // Add animation style
        const menuStyle = document.createElement('style');
        menuStyle.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(-100%); }
                to { transform: translateX(0); }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); }
                to { transform: translateX(-100%); }
            }
        `;
        document.head.appendChild(menuStyle);
        
        // Close button
        const closeBtn = mobileMenu.querySelector('.mobile-menu-close');
        closeBtn.addEventListener('click', function() {
            mobileMenu.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => {
                document.body.removeChild(mobileMenu);
                document.body.style.overflow = 'auto';
            }, 300);
        });
        
        // Add 404 navigation to mobile buttons
        const mobileSignIn = mobileMenu.querySelector('#mobileSignIn');
        const mobileGetStarted = mobileMenu.querySelector('#mobileGetStarted');
        const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
        
        if (mobileSignIn) mobileSignIn.addEventListener('click', navigateTo404);
        if (mobileGetStarted) mobileGetStarted.addEventListener('click', navigateTo404);
        
        mobileLinks.forEach(link => {
            if (!link.classList.contains('active')) {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    navigateTo404();
                });
            }
        });
    });
}

// Animate elements on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Add hover effects to all buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});