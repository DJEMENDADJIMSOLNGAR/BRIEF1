
        const contactSubmitBtn = document.getElementById('contact-submit');
        const confirmationMessage = document.getElementById('confirmation-message');
        const form = document.querySelector('.contact-form');
        
        contactSubmitBtn.addEventListener('click', () => {
            confirmationMessage.style.display = 'block';
            
            setTimeout(() => {
                confirmationMessage.style.display = 'none';
            }, 3000);

            form.reset();
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        
        const toggleThemeBtn = document.getElementById('toggle-theme');
        toggleThemeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                toggleThemeBtn.textContent = 'Mode Jour';
            } else {
                toggleThemeBtn.textContent = 'Mode Nuit';
            }
        });
        
        const toggleProductsBtn = document.getElementById('toggle-products');
        const productsGrid = document.getElementById('products-grid');
        
        toggleProductsBtn.addEventListener('click', () => {
            if (productsGrid.style.display === 'none') {
                productsGrid.style.display = 'grid';
                toggleProductsBtn.textContent = 'Masquer les produits';
            } else {
                productsGrid.style.display = 'none';
                toggleProductsBtn.textContent = 'Afficher les produits';
            }
        });
