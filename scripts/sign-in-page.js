document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('loginBtn').addEventListener('click', async function() {
        const login = document.getElementById('login').value;
        const password = document.getElementById('password').value;

        const user = await loginUser(login, password);

        if (user) {
            // Сохраните информацию о пользователе в localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
            alert('Вход выполнен успешно!');
            window.location.href = 'LK.html';
        } else {
            alert('Неверные учетные данные. Попробуйте снова.');
        }
    });
});