document.addEventListener('DOMContentLoaded', () => {
    
    // Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close Mobile Menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').classList.remove('fa-times');
            menuBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Form Submission Prevention (just for Demo, users can configure backend later)
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalHTML = btn.innerHTML;
            
            btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
            btn.style.backgroundColor = "#10b981"; // Green success color
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalHTML;
                btn.style.backgroundColor = "";
            }, 3000);
        });
    }

    // Modal Logic
    const orderModal = document.getElementById('orderModal');
    const closeBtn = document.querySelector('.close-modal');
    const orderBtns = document.querySelectorAll('.order-btn');
    const confirmOrderBtn = document.getElementById('confirmOrderBtn');
    
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyInput = document.getElementById('productQuantity');
    
    const modalProductName = document.getElementById('modalProductName');
    const modalUnitPrice = document.getElementById('modalUnitPrice');
    const modalTotalPrice = document.getElementById('modalTotalPrice');

    let currentPrice = 0;
    let currentQty = 1;

    function formatCurrency(amount) {
        return '₨ ' + amount.toLocaleString('en-PK');
    }

    function updateTotal() {
        const total = currentPrice * currentQty;
        modalTotalPrice.textContent = formatCurrency(total);
    }

    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));
            
            currentPrice = price;
            currentQty = 1;
            qtyInput.value = currentQty;
            
            modalProductName.textContent = name;
            modalUnitPrice.textContent = formatCurrency(price);
            updateTotal();
            
            orderModal.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });

    qtyPlus.addEventListener('click', () => {
        if(currentQty < 99) {
            currentQty++;
            qtyInput.value = currentQty;
            updateTotal();
        }
    });

    qtyMinus.addEventListener('click', () => {
        if (currentQty > 1) {
            currentQty--;
            qtyInput.value = currentQty;
            updateTotal();
        }
    });

    confirmOrderBtn.addEventListener('click', () => {
        const originalHTML = confirmOrderBtn.innerHTML;
        confirmOrderBtn.innerHTML = 'Order Confirmed! <i class="fas fa-check"></i>';
        confirmOrderBtn.style.backgroundColor = "#10b981";
        
        setTimeout(() => {
            orderModal.classList.remove('active');
            setTimeout(() => {
                confirmOrderBtn.innerHTML = originalHTML;
                confirmOrderBtn.style.backgroundColor = "";
            }, 300);
        }, 2000);
    });

});
