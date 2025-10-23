// Gestion du panier
class Cart {
    constructor() {
        this.items = [];
        this.init();
    }

    init() {
        this.updateCartDisplay();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Boutons "Ajouter au panier"
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const product = {
                    id: e.target.dataset.id,
                    name: e.target.dataset.name,
                    price: parseFloat(e.target.dataset.price),
                    image: e.target.dataset.image,
                    quantity: 1
                };
                this.addItem(product);
            });
        });

        // Icône du panier
        document.getElementById('cartIcon').addEventListener('click', () => {
            this.openCart();
        });

        // Fermer le panier
        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        // Overlay
        document.getElementById('overlay').addEventListener('click', () => {
            this.closeCart();
        });

        // Bouton WhatsApp
        document.getElementById('whatsappBtn').addEventListener('click', () => {
            this.sendWhatsAppOrder();
        });

        // Menu Hamburger
        document.getElementById('hamburger').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMobileMenu();
        });

        // Fermer le menu mobile en cliquant sur un lien
        document.querySelectorAll('.nav-mobile .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Fermer le menu mobile en cliquant à l'extérieur
        document.addEventListener('click', (e) => {
            const mobileMenu = document.getElementById('navMobile');
            const hamburger = document.getElementById('hamburger');
            
            if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push(product);
        }
        
        this.saveCart();
        this.updateCartDisplay();
        this.showAddToCartAnimation();
        
        // Ouvrir le panier automatiquement sur mobile
        if (window.innerWidth <= 768) {
            this.openCart();
        }
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
    }

    updateQuantity(productId, change) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartDisplay() {
        const cartCount = document.querySelector('.cart-count');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        // Mettre à jour le compteur
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

        // Mettre à jour les articles du panier
        cartItems.innerHTML = '';
        
        if (this.items.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Votre panier est vide</p>';
        } else {
            this.items.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${item.price}$</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                `;
                cartItems.appendChild(cartItemElement);
            });

            // Ajouter les événements pour les nouveaux boutons
            cartItems.querySelectorAll('.quantity-btn.minus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.updateQuantity(e.target.dataset.id, -1);
                });
            });

            cartItems.querySelectorAll('.quantity-btn.plus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.updateQuantity(e.target.dataset.id, 1);
                });
            });

            cartItems.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.removeItem(e.target.dataset.id);
                });
            });
        }

        // Mettre à jour le total
        const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }

    openCart() {
        document.getElementById('cartSidebar').classList.add('active');
        document.getElementById('overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeCart() {
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    toggleMobileMenu() {
        const mobileMenu = document.getElementById('navMobile');
        mobileMenu.classList.toggle('active');
        
        // Animation hamburger
        const spans = document.querySelectorAll('.hamburger span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    closeMobileMenu() {
        const mobileMenu = document.getElementById('navMobile');
        mobileMenu.classList.remove('active');
        
        // Réinitialiser l'animation hamburger
        const spans = document.querySelectorAll('.hamburger span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }

    showAddToCartAnimation() {
        const cartIcon = document.getElementById('cartIcon');
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);
    }

    sendWhatsAppOrder() {
        if (this.items.length === 0) {
            alert('Votre panier est vide !');
            return;
        }

        let message = "Bonjour ! Je souhaite commander les articles suivants :%0A%0A";
        
        this.items.forEach(item => {
            message += `• ${item.name} - ${item.quantity}x - ${item.price * item.quantity}$%0A`;
        });

        const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        message += `%0ATotal : ${total.toFixed(2)}$%0A%0A`;
        message += "Merci de me recontacter pour finaliser la commande.";

        // ⚠️ REMPLACER PAR LE VRAI NUMÉRO WHATSAPP ⚠️
        // Format: 243000000000 (sans le +)
        const phoneNumber = "243979801164"; // À MODIFIER
        
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Navigation fluide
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

// Header fixe avec fond au scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#1a1a1a';
        header.style.backdropFilter = 'none';
    }
});

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    new Cart();
});