// ================= HAIDRY GYM FITNESS CENTER - COMPLETE JAVASCRIPT =================
// Author: Haidry Fitness
// Version: 1.0

// ================= UTILITY FUNCTIONS =================

// Smooth scroll function
function smoothScroll(target) {
    const element = document.getElementById(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Show notification function
function showNotification(message, isError = false) {
    // Remove any existing notifications
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : ''}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isError ? '#f44336' : '#4CAF50'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.5s ease;
        box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        font-family: 'Times New Roman', Times, serif;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add animation styles if not already present
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ================= NAVIGATION & SMOOTH SCROLL =================

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            if (section === 'home') {
                smoothScroll('home');
            } else if (section === 'about') {
                smoothScroll('about');
            } else if (section === 'contact') {
                smoothScroll('home');
                showNotification('📞 Contact us at: +923474719305 | Email: mubashirhussain2461@gmail.com');
            }
        });
    });
}

// ================= REGISTRATION FORM HANDLER =================

function initRegistrationForm() {
    const registrationForm = document.getElementById('registrationForm');
    if (!registrationForm) return;
    
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value;
        const age = document.getElementById('age')?.value;
        const gender = document.getElementById('gender')?.value;
        const location = document.getElementById('location')?.value;
        const phone = document.getElementById('phone')?.value;
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        
        // Validation
        if (!name || !age || !gender || !location || !phone || !email || !password) {
            showNotification('❌ Please fill all fields!', true);
            return;
        }
        
        if (phone.length < 10 || phone.length > 15) {
            showNotification('❌ Please enter valid phone number (10-15 digits)!', true);
            return;
        }
        
        if (password.length < 6) {
            showNotification('❌ Password must be at least 6 characters!', true);
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            showNotification('❌ Please enter valid email address!', true);
            return;
        }
        
        if (age < 12 || age > 100) {
            showNotification('❌ Please enter valid age (12-100)!', true);
            return;
        }
        
        // Save to localStorage
        const user = { 
            name, 
            age, 
            gender, 
            location, 
            phone, 
            email, 
            password,
            registeredDate: new Date().toLocaleString()
        };
        
        localStorage.setItem('gymUser', JSON.stringify(user));
        showNotification(`✅ Account created successfully! Welcome ${name} to Haidry Gym! 🎉`);
        registrationForm.reset();
        
        // Optional: Store registration count
        let regCount = localStorage.getItem('registrationCount') || 0;
        regCount = parseInt(regCount) + 1;
        localStorage.setItem('registrationCount', regCount);
    });
}

// ================= SIGN IN FUNCTIONALITY =================

function initSignIn() {
    const signInBtn = document.getElementById('signInBtn');
    if (!signInBtn) return;
    
    signInBtn.addEventListener('click', () => {
        const email = prompt('✉️ Enter your registered email:');
        if (!email) return;
        
        const password = prompt('🔒 Enter your password:');
        if (!password) return;
        
        const savedUser = JSON.parse(localStorage.getItem('gymUser'));
        
        if (savedUser && savedUser.email === email && savedUser.password === password) {
            showNotification(`✅ Welcome back ${savedUser.name}! Ready to crush your fitness goals? 💪`);
            // Store login session
            sessionStorage.setItem('loggedInUser', JSON.stringify({ name: savedUser.name, email: savedUser.email }));
        } else {
            showNotification('❌ Invalid email or password! Please create an account first.', true);
        }
    });
}

// ================= CONTACT BUTTONS =================

function initContactButtons() {
    const callBtn = document.getElementById('callBtn');
    const emailBtn = document.getElementById('emailBtn');
    
    if (callBtn) {
        callBtn.addEventListener('click', () => {
            showNotification('📞 Connecting you to Haidry Gym support...');
            setTimeout(() => {
                showNotification('📞 Our representative will call you back shortly at your registered number!');
            }, 1000);
        });
    }
    
    if (emailBtn) {
        emailBtn.addEventListener('click', () => {
            window.location.href = 'mailto:mubashirhussain2461@gmail.com?subject=Inquiry about Gym Membership & Fitness';
            showNotification('📧 Email client opened! We will respond within 24 hours.');
        });
    }
}

// ================= FITNESS CALCULATOR (BMI & BMR) =================

function initFitnessCalculator() {
    const calcLink = document.getElementById('calcLink');
    const calculatorModal = document.getElementById('calculatorModal');
    const closeModal = document.querySelector('.close-modal');
    
    if (!calcLink || !calculatorModal) return;
    
    // Open modal
    calcLink.addEventListener('click', (e) => {
        e.preventDefault();
        calculatorModal.style.display = 'flex';
    });
    
    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            calculatorModal.style.display = 'none';
        });
    }
    
    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === calculatorModal) {
            calculatorModal.style.display = 'none';
        }
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // BMI Calculator
    const calculateBMI = document.getElementById('calculateBMI');
    if (calculateBMI) {
        calculateBMI.addEventListener('click', () => {
            const weight = parseFloat(document.getElementById('weight')?.value);
            const height = parseFloat(document.getElementById('height')?.value);
            const calcResult = document.getElementById('calcResult');
            
            if (weight && height && weight > 0 && height > 0) {
                const bmi = weight / ((height/100) ** 2);
                let category = '';
                let advice = '';
                
                if (bmi < 18.5) {
                    category = 'Underweight';
                    advice = '🥗 Consider a balanced diet with more protein and healthy carbs!';
                } else if (bmi < 25) {
                    category = 'Normal weight';
                    advice = '💪 Great job! Maintain with regular exercise and healthy eating!';
                } else if (bmi < 30) {
                    category = 'Overweight';
                    advice = '🏃 Start with cardio and strength training 3-4 times a week!';
                } else {
                    category = 'Obese';
                    advice = '🌟 Join our personalized training program for best results!';
                }
                
                calcResult.innerHTML = `
                    <strong>Your BMI: ${bmi.toFixed(2)}</strong><br>
                    Category: ${category}<br>
                    📋 ${advice}<br>
                    🎯 Ideal weight range: ${(18.5 * (height/100)**2).toFixed(1)} - ${(24.9 * (height/100)**2).toFixed(1)} kg
                `;
                showNotification(`BMI Calculated: ${bmi.toFixed(2)} - ${category}`);
            } else {
                calcResult.innerHTML = '❌ Please enter valid weight and height (positive numbers)!';
                showNotification('❌ Please enter valid weight and height!', true);
            }
        });
    }
    
    // BMR Calculator
    const calculateBMR = document.getElementById('calculateBMR');
    if (calculateBMR) {
        calculateBMR.addEventListener('click', () => {
            const weight = parseFloat(document.getElementById('weight')?.value);
            const height = parseFloat(document.getElementById('height')?.value);
            const age = parseFloat(document.getElementById('calcAge')?.value);
            const calcResult = document.getElementById('calcResult');
            
            if (weight && height && age && weight > 0 && height > 0 && age > 0) {
                // Mifflin-St Jeor Equation for men (default)
                const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
                const bmrWomen = 10 * weight + 6.25 * height - 5 * age - 161;
                
                calcResult.innerHTML = `
                    <strong>Your BMR: ${bmr.toFixed(0)} calories/day (Male estimate)</strong><br>
                    <strong>Women BMR: ${bmrWomen.toFixed(0)} calories/day (Female estimate)</strong><br>
                    📊 This is your daily maintenance calories at rest!<br>
                    🏋️ Active lifestyle needs: ${(bmr * 1.55).toFixed(0)} - ${(bmr * 1.725).toFixed(0)} calories/day
                `;
                showNotification(`BMR Calculated: ${bmr.toFixed(0)} calories/day`);
            } else {
                calcResult.innerHTML = '❌ Please enter valid weight, height and age!';
                showNotification('❌ Please enter all values correctly!', true);
            }
        });
    }
}

// ================= SHOPPING CART SYSTEM =================

let cart = [];

function initShoppingCart() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('gymCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    const cartModal = document.getElementById('cartModal');
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalDiv = document.getElementById('cartTotal');
    
    // Update cart display function
    function updateCartDisplay() {
        if (!cartItemsDiv) return;
        
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p style="text-align: center;">🛒 Your cart is empty</p><p style="text-align: center; font-size: 12px;">Add some products to get started!</p>';
            if (cartTotalDiv) cartTotalDiv.innerHTML = '';
        } else {
            cartItemsDiv.innerHTML = cart.map((item, index) => `
                <div style="border-bottom: 1px solid #333; padding: 10px; margin: 5px 0;">
                    <strong>${item.product}</strong> - $${item.price} x ${item.quantity}
                    <button class="btn1 remove-item" data-index="${index}" style="margin-left: 10px; padding: 2px 8px; font-size: 11px;">Remove</button>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (cartTotalDiv) {
                cartTotalDiv.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong><br><small>Free shipping on orders over $50!</small>`;
            }
            
            // Add remove functionality
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = parseInt(btn.getAttribute('data-index'));
                    const removedItem = cart[index];
                    cart.splice(index, 1);
                    localStorage.setItem('gymCart', JSON.stringify(cart));
                    updateCartDisplay();
                    showNotification(`❌ Removed ${removedItem.product} from cart`);
                });
            });
        }
    }
    
    // Buy buttons for products
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const product = btn.getAttribute('data-product');
            const price = parseFloat(btn.getAttribute('data-price'));
            
            const existingItem = cart.find(item => item.product === product);
            if (existingItem) {
                existingItem.quantity++;
                showNotification(`🛒 ${product} quantity increased to ${existingItem.quantity}`);
            } else {
                cart.push({ product, price, quantity: 1 });
                showNotification(`✅ ${product} added to cart!`);
            }
            
            localStorage.setItem('gymCart', JSON.stringify(cart));
            
            // Animate button
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
        });
    });
    
    // Create floating cart button
    const viewCartBtn = document.createElement('button');
    viewCartBtn.textContent = '🛒 Cart';
    viewCartBtn.className = 'btn';
    viewCartBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        background-color: #4CAF50;
        font-weight: bold;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    `;
    
    // Update cart count display
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        viewCartBtn.textContent = `🛒 Cart (${totalItems})`;
    }
    
    updateCartCount();
    document.body.appendChild(viewCartBtn);
    
    viewCartBtn.addEventListener('click', () => {
        updateCartDisplay();
        if (cartModal) cartModal.style.display = 'flex';
    });
    
    // Checkout functionality
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('❌ Your cart is empty! Add some products first.', true);
            } else {
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const user = JSON.parse(localStorage.getItem('gymUser'));
                const userName = user ? user.name : 'Valued Customer';
                
                showNotification(`🎉 Thank you ${userName}! Order placed successfully! Total: $${total.toFixed(2)}. You'll receive a confirmation email shortly.`);
                
                // Clear cart
                cart = [];
                localStorage.setItem('gymCart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
                if (cartModal) cartModal.style.display = 'none';
            }
        });
    }
    
    // Clear cart button
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                cart = [];
                localStorage.setItem('gymCart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
                showNotification('🗑️ Cart cleared successfully!');
            } else {
                showNotification('Cart is already empty!', true);
            }
        });
    }
    
    // Close cart modal
    const closeCart = document.getElementById('closeCart');
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            if (cartModal) cartModal.style.display = 'none';
        });
    }
    
    // Update cart count whenever cart changes
    const originalUpdateCartDisplay = updateCartDisplay;
    window.updateCartAndCount = () => {
        originalUpdateCartDisplay();
        updateCartCount();
    };
}

// ================= PAGE LOAD ANIMATION =================

function initPageLoad() {
    // Add fade-in effect to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });
    
    // Add current year to footer if exists
    const footer = document.querySelector('footer');
    if (footer) {
        const yearSpan = document.createElement('p');
        yearSpan.innerHTML = `&copy; ${new Date().getFullYear()} Haidry Gym Fitness Center. All rights reserved.`;
        yearSpan.style.textAlign = 'center';
        yearSpan.style.padding = '20px';
        footer.appendChild(yearSpan);
    }
}

// ================= DISPLAY USER GREETING =================

function displayUserGreeting() {
    const user = JSON.parse(localStorage.getItem('gymUser'));
    const loggedIn = sessionStorage.getItem('loggedInUser');
    
    if (user && !loggedIn) {
        setTimeout(() => {
            showNotification(`💪 Welcome back to Haidry Gym, ${user.name}! Ready to train?`, false);
        }, 1000);
    }
}

// ================= STATISTICS DASHBOARD =================

function displayStats() {
    const regCount = localStorage.getItem('registrationCount') || 0;
    console.log(`📊 Haidry Gym Stats: ${regCount} members registered`);
}

// ================= INITIALIZE EVERYTHING =================

function init() {
    console.log('🏋️ Haidry Gym Website Loaded Successfully!');
    
    initNavigation();
    initRegistrationForm();
    initSignIn();
    initContactButtons();
    initFitnessCalculator();
    initShoppingCart();
    initPageLoad();
    displayUserGreeting();
    displayStats();
}

// Start everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}