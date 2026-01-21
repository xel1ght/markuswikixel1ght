// Серверы Markus RP
const servers = [
    { name: 'MCL', online: 1, status: 'online' },
    { name: 'New York', online: 1889, status: 'online' },
    { name: 'Washington', online: 1657, status: 'online' },
    { name: 'Dallas', online: 1781, status: 'online' },
    { name: 'Boston', online: 1684, status: 'online' },
    { name: 'Houston', online: 1845, status: 'online' },
    { name: 'Seattle', online: 3009, status: 'online' },
    { name: 'Phoenix', online: 4909, status: 'online' },
    { name: 'Denver', online: 5037, status: 'online' },
    { name: 'Portland', online: 5083, status: 'online' },
    { name: 'Detroit', online: 1646, status: 'online' },
    { name: 'Chicago', online: 1833, status: 'online' },
    { name: 'San Francisco', online: 1713, status: 'online' },
    { name: 'Atlanta', online: 1760, status: 'online' },
    { name: 'San Diego', online: 1767, status: 'online' },
    { name: 'Los Angeles', online: 1751, status: 'online' },
    { name: 'Miami', online: 1715, status: 'online' },
    { name: 'Las Vegas', online: 1806, status: 'online' }
];

// Функция для форматирования числа онлайн игроков
function formatOnline(online) {
    return online.toLocaleString('ru-RU');
}

// Функция для создания карточки сервера
function createServerCard(server) {
    const card = document.createElement('div');
    card.className = 'server-card';
    card.innerHTML = `
        <div class="server-name">${server.name}</div>
        <div class="server-status">
            <span class="status-dot ${server.status}"></span>
            <span>${server.status === 'online' ? 'Онлайн' : 'Оффлайн'}</span>
        </div>
        <div class="server-online">${formatOnline(server.online)} онлайн</div>
    `;
    return card;
}

// Загрузка серверов на страницу
function loadServers() {
    const serversGrid = document.getElementById('serversGrid');
    if (serversGrid) {
        servers.forEach(server => {
            const card = createServerCard(server);
            serversGrid.appendChild(card);
        });
    }
}

// Симуляция обновления онлайн (можно заменить на реальный API)
function updateServerOnline() {
    const cards = document.querySelectorAll('.server-card');
    cards.forEach((card, index) => {
        if (servers[index] && servers[index].status === 'online') {
            // Случайное изменение онлайн в пределах ±50
            const change = Math.floor(Math.random() * 100) - 50;
            const newOnline = Math.max(0, servers[index].online + change);
            servers[index].online = newOnline;
            
            const onlineElement = card.querySelector('.server-online');
            if (onlineElement) {
                onlineElement.textContent = `${formatOnline(newOnline)} онлайн`;
            }
        }
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadServers();
    
    // Обновление онлайн каждые 30 секунд
    setInterval(updateServerOnline, 30000);
    
    // Плавная прокрутка для якорных ссылок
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

// Применение анимации к карточкам
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.category-card, .server-card, .quick-link-section');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

