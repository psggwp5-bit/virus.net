// Плавная прокрутка к секциям
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Обработчики для навигации
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем обработчики для ссылок навигации
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Обработчик для кнопок «Выбрать» в секции подписки
    document.querySelectorAll('.pricing .btn').forEach(button => {
        button.addEventListener('click', function() {
            alert('Переход к оформлению подписки...');
            // Здесь можно добавить логику перенаправления на страницу подписки
        });
    });
});

// Простая валидация формы регистрации
function validateRegistrationForm() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Пожалуйста, заполните все поля');
        return false;
    }

    if (password.length < 6) {
        alert('Пароль должен содержать минимум 6 символов');
        return false;
    }

    return true;
}
// Функция для отображения сообщений
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    // Автоматически скрываем сообщение через 5 секунд
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Функция проверки валидности пароля
function isValidPassword(password) {
    return password.length >= 6;
}

// Функция проверки совпадения паролей
function passwordsMatch(password, confirmPassword) {
    return password === confirmPassword;
}

// Функция сохранения пользователя в локальное хранилище
function saveUserToStorage(userData) {
    const users = JSON.parse(localStorage.getItem('virusnet_users') || '[]');
    users.push(userData);
    localStorage.setItem('virusnet_users', JSON.stringify(users));
}

// Обработчик отправки формы регистрации
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registration-form');

    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Получаем значения полей формы
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const subscription = document.getElementById('subscription').value;

            // Валидация формы
            if (!name) {
                showMessage('Пожалуйста, введите имя и фамилию', 'error');
                return;
            }

            if (!email) {
                showMessage('Пожалуйста, введите email', 'error');
                return;
            }

            if (!isValidPassword(password)) {
                showMessage('Пароль должен содержать минимум 6 символов', 'error');
                return;
            }

            if (!passwordsMatch(password, confirmPassword)) {
                showMessage('Пароли не совпадают', 'error');
                return;
            }

            // Проверяем, не зарегистрирован ли уже пользователь с таким email
            const users = JSON.parse(localStorage.getItem('virusnet_users') || '[]');
            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                showMessage('Пользователь с таким email уже зарегистрирован', 'error');
                return;
            }

            // Создаём объект пользователя
            const userData = {
                id: Date.now(), // Уникальный ID на основе времени
                name: name,
                email: email,
                password: password, // В реальном приложении пароль нужно хэшировать
                subscription: subscription,
                registrationDate: new Date().toLocaleDateString('ru-RU'),
                isActive: true
            };

            // Сохраняем пользователя
            saveUserToStorage(userData);

            // Показываем успешное сообщение
            showMessage('Регистрация успешна! Вы будете перенаправлены в личный кабинет...', 'success');

            // Перенаправляем в личный кабинет через 2 секунды
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        });
    }
});

