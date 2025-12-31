// صبر برای لود شدن کامل صفحه
document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================
    // 1. تنظیمات عمومی (منو، اسکرول و...)
    // =========================================
    
    // منوی موبایل
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // نوار چسبان (Sticky Navbar)
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // دکمه بازگشت به بالا
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // فرم خبرنامه (فقط نمایش پیام موفقیت)
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const button = newsletterForm.querySelector('.newsletter-button');
            if (button) {
                const originalText = button.textContent;
                button.textContent = 'عضو شدید! ✓';
                button.style.background = '#4caf50';
                button.style.color = '#fff';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = '';
                    button.style.color = '';
                    newsletterForm.reset();
                }, 2000);
            }
        });
    }

    // =========================================
    // 2. اسلایدر نظرات مشتریان (Testimonials)
    // =========================================
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialDotsContainer = document.getElementById('sliderDots');
    
    if (testimonialTrack) {
        const slides = testimonialTrack.querySelectorAll('.testimonial');
        let slideIndex = 0;

        // ساخت نقطه‌ها برای نظرات
        if (testimonialDotsContainer && testimonialDotsContainer.innerHTML === '') {
            slides.forEach((_, i) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                
                dot.addEventListener('click', () => {
                    slideIndex = i;
                    updateTestimonial();
                });
                testimonialDotsContainer.appendChild(dot);
            });
        }

        function updateTestimonial() {
            // حرکت اسلایدر نظرات
            testimonialTrack.style.transform = `translateX(${slideIndex * 100}%)`; // در حالت RTL و CSS تنظیم شده، مثبت یا منفی تست شود
            
            // آپدیت کلاس active نقطه‌ها
            const dots = document.querySelectorAll('#sliderDots .dot');
            dots.forEach((d, i) => {
                d.classList.toggle('active', i === slideIndex);
            });
        }

        // حرکت خودکار نظرات
        setInterval(() => {
            slideIndex = (slideIndex + 1) % slides.length;
            updateTestimonial();
        }, 5000);
    }

    // =========================================
    // 3. اسلایدر محصولات (بخش جدید اضافه شده) ✅
    // =========================================
    // این بخش تمام کارت‌های محصول دارای کلاس product-slider را پیدا می‌کند
    const productSliders = document.querySelectorAll('.product-slider');

    productSliders.forEach(slider => {
        const track = slider.querySelector('.product-track');
        const images = track.querySelectorAll('img');
        const dotsContainer = slider.querySelector('.slider-dots');
        
        // اگر فقط یک عکس باشد، نیازی به اسلایدر نیست
        if (images.length <= 1) return;

        let currentIndex = 0;

        // ساخت نقطه‌ها به تعداد عکس‌ها
        images.forEach((_, index) => {
            const dot = document.createElement('span'); // مطابق CSS شما span است
            if (index === 0) dot.classList.add('active');
            
            // رویداد کلیک روی نقطه
            dot.addEventListener('click', (e) => {
                e.preventDefault(); // جلوگیری از کلیک روی لینک کارت محصول
                e.stopPropagation(); // جلوگیری از رفتن به صفحه محصول
                
                currentIndex = index;
                updateProductSlider(track, dotsContainer, currentIndex);
            });
            
            dotsContainer.appendChild(dot);
        });
    });

    function updateProductSlider(track, dotsContainer, index) {
        // حرکت دادن نوار عکس‌ها
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // آپدیت وضعیت نقطه‌ها
        const allDots = dotsContainer.querySelectorAll('span');
        allDots.forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    }

    // =========================================
    // 4. منطق سبد خرید (Cart Logic)
    // =========================================
    
    // خواندن سبد از حافظه
    let cart = JSON.parse(localStorage.getItem('luxuryBeautyCart')) || [];

    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.querySelector('.cart-modal');
    const cartOverlay = document.querySelector('.cart-overlay');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCountElement = document.querySelector('.cart-count');
    const cartTotalElement = document.querySelector('.cart-total span:last-child');
    const checkoutBtn = document.querySelector('.checkout-button');

    // تابع ذخیره در حافظه
    function saveCart() {
        localStorage.setItem('luxuryBeautyCart', JSON.stringify(cart));
        updateCartUI();
    }

    // باز و بسته کردن مودال
    function toggleCart(show) {
        if (show) {
            cartModal.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            cartModal.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (cartIcon) cartIcon.addEventListener('click', () => toggleCart(true));
    if (closeCart) closeCart.addEventListener('click', () => toggleCart(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

    // تبدیل اعداد فارسی به انگلیسی و پارس کردن قیمت
    function parsePrice(priceString) {
        if (!priceString) return 0;
        const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
        let englishString = priceString.toString().replace(/[۰-۹]/g, w => persianNumbers.indexOf(w));
        let cleanString = englishString.replace(/[^0-9.]/g, '');
        return parseFloat(cleanString) || 0;
    }

    // بروزرسانی ظاهر سبد
    function updateCartUI() {
        if (cartCountElement) {
            cartCountElement.textContent = cart.length;
            cartCountElement.style.display = cart.length > 0 ? 'flex' : 'none';
        }

        let total = 0;
        cart.forEach(item => total += parsePrice(item.price));

        if (cartTotalElement) {
            cartTotalElement.textContent = total.toLocaleString() + ' تومان';
        }

        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '';
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 20px;">سبد خرید خالی است</p>';
            } else {
                cart.forEach((item, index) => {
                    const cartItemDiv = document.createElement('div');
                    cartItemDiv.className = 'cart-item';
                    cartItemDiv.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                        <div class="cart-item-info" style="flex:1;">
                            <h4 style="margin: 0; font-size: 14px;">${item.name}</h4>
                            <p style="margin: 5px 0 0; color: #666; font-size: 12px;">${item.price}</p>
                        </div>
                        <button class="cart-item-remove" data-index="${index}" style="background: none; border: none; color: red; font-size: 20px; cursor: pointer;">×</button>
                    `;
                    cartItemsContainer.appendChild(cartItemDiv);
                });

                // رویداد حذف آیتم
                document.querySelectorAll('.cart-item-remove').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const index = this.getAttribute('data-index');
                        cart.splice(index, 1);
                        saveCart();
                    });
                });
            }
        }
    }

    // افزودن محصول به سبد (برای دکمه‌های صفحه اصلی)
    const addCartButtons = document.querySelectorAll('.add-cart');
    addCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); // جلوگیری از رفتن به لینک
            e.stopPropagation(); // جلوگیری از کلیک روی کارت والد

            const productCard = button.closest('.product-card');
            if (productCard) {
                const nameElement = productCard.querySelector('h3');
                const priceElement = productCard.querySelector('.price');
                // پیدا کردن عکس فعال در اسلایدر یا اولین عکس
                let imgElement = productCard.querySelector('.product-track img'); 
                
                const productName = nameElement ? nameElement.textContent.trim() : 'محصول';
                const productPrice = priceElement ? priceElement.textContent.trim() : '0';
                const productImage = imgElement ? imgElement.src : '';

                const product = {
                    id: Date.now(),
                    name: productName,
                    price: productPrice,
                    image: productImage
                };

                cart.push(product);
                saveCart();

                // انیمیشن دکمه
                const originalText = button.textContent;
                button.textContent = 'اضافه شد ✓';
                button.style.backgroundColor = '#28a745';
                button.style.color = '#fff';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.backgroundColor = '';
                    button.style.color = '';
                }, 1500);
                
                toggleCart(true); // باز کردن سبد برای نمایش
            }
        });
    });

    if(checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if(cart.length > 0) {
                alert('سفارش شما ثبت شد!');
                cart = [];
                saveCart();
                toggleCart(false);
            } else {
                alert('سبد خرید خالی است');
            }
        });
    }

    // بارگذاری اولیه سبد خرید
    updateCartUI();

});














// =========================================
// انیمیشن پرتاب استیکرها (کلیک + ورود)
// =========================================
document.addEventListener('DOMContentLoaded', function() {
    const emitter = document.getElementById('stickerEmitter');
    // انتخاب دایره لوگو برای کلیک
    const logoButton = document.querySelector('.brand-logo-circle'); 

    if (!emitter || !logoButton) return;

    const stickersList = ['💄', '💅', '💋', '🌸', '🧴', '🎀', '✨', '🪞', '👝', '💎', '💖', '👁️', '😊', '💆‍♀️'];

    // تابعی که استیکرها را می‌سازد و پرتاب می‌کند
    function explodeStickers() {
        // تنظیمات (می‌توانید تعداد را برای کلیک‌های بعدی تغییر دهید)
        const numStickers = 30; 
        const minDistance = 140; 
        const maxDistance = 380; 

        for (let i = 0; i < numStickers; i++) {
            const sticker = document.createElement('div');
            sticker.classList.add('sticker');
            sticker.innerText = stickersList[Math.floor(Math.random() * stickersList.length)];
            
            emitter.appendChild(sticker);

            // محاسبات ریاضی مسیر
            const angle = Math.random() * Math.PI * 2;
            const distance = minDistance + Math.random() * (maxDistance - minDistance);
            
            const tx = `calc(-50% + ${Math.cos(angle) * distance}px)`;
            const ty = `calc(-50% + ${Math.sin(angle) * distance}px)`;
            const rotation = (Math.random() * 720 - 360) + 'deg';

            sticker.style.setProperty('--tx', tx);
            sticker.style.setProperty('--ty', ty);
            sticker.style.setProperty('--r', rotation);

            const delay = Math.random() * 0.5; // تاخیر کمتر برای حس سریع‌تر دکمه
            const duration = 1 + Math.random() * 1.5;
            
            sticker.style.animation = `explodeAnimation ${duration}s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s forwards`;

            setTimeout(() => {
                sticker.remove();
            }, (duration + delay) * 1000 + 100);
        }
    }

    // 1. اجرا هنگام لود شدن صفحه (یک بار)
    setTimeout(explodeStickers, 500); // نیم ثانیه بعد از لود تا کاربر آماده باشد

    // 2. اجرا هنگام کلیک روی دایره
    logoButton.addEventListener('click', function(e) {
        e.preventDefault(); // اگر لینک باشد جلوگیری می‌کند
        explodeStickers();
    });
});