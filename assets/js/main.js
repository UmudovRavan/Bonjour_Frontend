// Initialization and interactions for Bonjour Baku menu app

document.addEventListener('DOMContentLoaded', () => {
    // Drawer Logic
    const openDrawerBtns = document.querySelectorAll('.open-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const drawerMenu = document.getElementById('drawer-menu');

    function openDrawer() {
        if(drawerOverlay && drawerMenu) {
            drawerOverlay.classList.remove('opacity-0', 'pointer-events-none');
            drawerOverlay.classList.add('opacity-100');
            drawerMenu.classList.remove('translate-x-full');
            drawerMenu.classList.add('translate-x-0');
        }
    }

    function closeDrawer() {
        if(drawerOverlay && drawerMenu) {
            drawerOverlay.classList.remove('opacity-100');
            drawerOverlay.classList.add('opacity-0', 'pointer-events-none');
            drawerMenu.classList.remove('translate-x-0');
            drawerMenu.classList.add('translate-x-full');
        }
    }

    openDrawerBtns.forEach(btn => {
        btn.addEventListener('click', openDrawer);
    });

    if(closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if(drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    // Menu Category Logic
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state styles
            categoryBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-on-primary');
                b.classList.add('border', 'border-secondary-container', 'text-secondary', 'hover:bg-secondary-container/20');
            });
            btn.classList.add('bg-primary', 'text-on-primary');
            btn.classList.remove('border', 'border-secondary-container', 'text-secondary', 'hover:bg-secondary-container/20');

            // Filter items
            const category = btn.getAttribute('data-category');
            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-item-category') === category) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Food Modal Logic
    const foodModal = document.getElementById('food-modal');
    const foodModalBackdrop = document.getElementById('food-modal-backdrop');
    const foodModalContent = document.getElementById('food-modal-content');
    const closeFoodModalBtn = document.getElementById('close-food-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');

    function openFoodModal(item) {
        if(!foodModal) return;
        
        // Extract data right from the clicked item DOM
        const imgEl = item.querySelector('img');
        const titleEl = item.querySelector('h3');
        const priceEl = item.querySelector('span.font-bold');
        const descEl = item.querySelector('p');
        
        if(imgEl) modalImg.src = imgEl.src;
        if(titleEl) modalTitle.textContent = titleEl.textContent;
        if(priceEl) modalPrice.textContent = priceEl.textContent;
        if(descEl) modalDesc.textContent = descEl.textContent.trim();

        // Reveal modal with animations
        foodModal.classList.remove('opacity-0', 'pointer-events-none');
        foodModal.classList.add('opacity-100');
        if(foodModalContent) {
            foodModalContent.classList.remove('scale-90');
            foodModalContent.classList.add('scale-100');
        }
    }

    function closeFoodModal() {
        if(!foodModal) return;
        foodModal.classList.remove('opacity-100');
        foodModal.classList.add('opacity-0', 'pointer-events-none');
        if(foodModalContent) {
            foodModalContent.classList.remove('scale-100');
            foodModalContent.classList.add('scale-90');
        }
    }

    menuItems.forEach(item => {
        item.addEventListener('click', () => openFoodModal(item));
    });

    if(closeFoodModalBtn) closeFoodModalBtn.addEventListener('click', closeFoodModal);
    if(foodModalBackdrop) foodModalBackdrop.addEventListener('click', closeFoodModal);
    
    console.log('Bonjour Baku app initialized successfully.');
});
