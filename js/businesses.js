// Данные о бизнесах из таблицы
const businesses = [
    { name: 'Заправка #28', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/28.jpg' },
    { name: 'Заправка #27', price: 600000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/27.jpg' },
    { name: 'Заправка #26', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/26.jpg' },
    { name: 'Заправка #25', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/25.jpg' },
    { name: 'Заправка #24', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/24.jpg' },
    { name: 'Заправка #23', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/23.jpg' },
    { name: 'Заправка #22', price: 600000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/22.jpg' },
    { name: 'Заправка #21', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/21.jpg' },
    { name: 'Заправка #20', price: 750000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/20.jpg' },
    { name: 'Заправка #19', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/19.jpg' },
    { name: 'Заправка #18', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/18.jpg' },
    { name: 'Заправка #17', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/17.jpg' },
    { name: 'Заправка #16', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/16.jpg' },
    { name: 'Заправка #15', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/15.jpg' },
    { name: 'Заправка #14', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/14.jpg' },
    { name: 'Заправка #13', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/13.jpg' },
    { name: 'Заправка #12', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/12.jpg' },
    { name: 'Заправка #11', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/11.jpg' },
    { name: 'Заправка #10', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/10.jpg' },
    { name: 'Заправка #9', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/9.jpg' },
    { name: 'Заправка #8', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/8.jpg' },
    { name: 'Заправка #7', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/7.jpg' },
    { name: 'Заправка #6', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/6.jpg' },
    { name: 'Заправка #5', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/5.jpg' },
    { name: 'Заправка #4', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/4.jpg' },
    { name: 'Заправка #3', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/3.jpg' },
    { name: 'Заправка #2', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/2.jpg' },
    { name: 'Заправка #1', price: 500000, imageUrl: 'https://cdn.majestic-files.com/public/master/static/img/playermenu/property/fuel_stations/1.jpg' }
];

// Функция для форматирования цены
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Функция для создания карточки бизнеса
function createBusinessCard(business) {
    const card = document.createElement('div');
    card.className = 'business-card';
    card.innerHTML = `
        <div class="business-image-container">
            <img src="${business.imageUrl}" alt="${business.name}" class="business-image" onerror="this.src='https://via.placeholder.com/400x250/1a1a2e/667eea?text=${encodeURIComponent(business.name)}'">
        </div>
        <div class="business-info">
            <h3 class="business-name">${business.name}</h3>
            <div class="business-price">${formatPrice(business.price)}</div>
        </div>
    `;
    return card;
}

// Загрузка бизнесов на страницу
function loadBusinesses(businessesToShow = businesses) {
    const businessesGrid = document.getElementById('businessesGrid');
    if (businessesGrid) {
        businessesGrid.innerHTML = '';
        businessesToShow.forEach(business => {
            const card = createBusinessCard(business);
            businessesGrid.appendChild(card);
        });
    }
}

// Функция поиска
function filterBusinesses(searchTerm) {
    const filtered = businesses.filter(business => 
        business.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filtered;
}

// Функция сортировки
function sortBusinesses(businessesList, sortType) {
    const sorted = [...businessesList];
    switch(sortType) {
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
            break;
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
    }
    return sorted;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadBusinesses();

    // Поиск
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value;
            let filtered = filterBusinesses(searchTerm);
            
            const sortSelect = document.getElementById('sortSelect');
            if (sortSelect) {
                filtered = sortBusinesses(filtered, sortSelect.value);
            }
            
            loadBusinesses(filtered);
        });
    }

    // Сортировка
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            let businessesToShow = businesses;
            
            const searchInput = document.getElementById('searchInput');
            if (searchInput && searchInput.value) {
                businessesToShow = filterBusinesses(searchInput.value);
            }
            
            businessesToShow = sortBusinesses(businessesToShow, e.target.value);
            loadBusinesses(businessesToShow);
        });
    }
});

// Анимация появления элементов при прокрутке
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применение анимации к карточкам бизнесов
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const cards = document.querySelectorAll('.business-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }, 100);
});

