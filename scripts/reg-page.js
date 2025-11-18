document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('registerBtn').addEventListener('click', async function() {
        const username = document.querySelector('input[placeholder="Имя"]').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const region = document.getElementById('pet-select').value;
        const additionalInfo = document.getElementById('story').value;

        const success = await registerUser(username, password, email, region, additionalInfo);

        if (success) {
            alert('Регистрация прошла успешно!');
            window.location.href = 'sign-in-page.html';
        } else {
            alert('Ошибка регистрации. Возможно, пользователь уже существует.');
        }
    });
});