document.addEventListener('DOMContentLoaded', async () => {
    const menuGrid = document.querySelector('.menu-grid');
    if(!menuGrid) return;

    let items = await fetchMenu();
    
    function renderMenu(menuItems) {
        menuGrid.innerHTML = '';
        menuItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card hover-card page-transition';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-card-content">
                    <h3>${item.name}</h3>
                    <p class="category">${item.category}</p>
                    <div class="rating">⭐ ${item.rating}</div>
                    <div class="price-row">
                        <span class="price">$${parseFloat(item.price).toFixed(2)}</span>
                        <button class="btn btn-primary add-to-cart" data-id="${item.id}">Add to Cart</button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = items.find(i => i.id === id);
                addToCart(item);
            });
        });
    }

    renderMenu(items);

    // Filters
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            let cat = e.target.innerText;
            if(cat === 'All') renderMenu(items);
            else renderMenu(items.filter(i => i.category === cat));
        });
    });

    // Search
    const searchInput = document.getElementById('menu-search');
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            renderMenu(items.filter(i => i.name.toLowerCase().includes(val) || i.category.toLowerCase().includes(val)));
        });
    }
});
