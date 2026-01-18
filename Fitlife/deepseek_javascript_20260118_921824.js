// Мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Для приложения
let appState = {
    userName: 'Атлет',
    level: null,
    days: null,
    theme: 'light'
};

function saveState() {
    localStorage.setItem('fitlife_state', JSON.stringify(appState));
}

function loadState() {
    const saved = localStorage.getItem('fitlife_state');
    if (saved) {
        appState = JSON.parse(saved);
    }
}

function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        appState.theme = 'dark';
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        appState.theme = 'light';
    }
    saveState();
}

// Загрузка при старте
window.addEventListener('load', function() {
    loadState();
    
    // Применяем сохраненную тему
    if (appState.theme === 'dark') {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
    }
    
    // Запрашиваем имя при первом посещении
    if (!localStorage.getItem('fitlife_visited')) {
        setTimeout(function() {
            const name = prompt("Привет! Как тебя зовут?");
            if (name) {
                appState.userName = name;
                saveState();
            }
            localStorage.setItem('fitlife_visited', 'true');
        }, 1000);
    }
});