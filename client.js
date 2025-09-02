// client.js

// Устанавливаем соединение с сервером
const socket = io();

// Получаем элементы со страницы
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

// Обрабатываем отправку формы
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Отменяем стандартное поведение (перезагрузку страницы)
    if (input.value) {
        // Отправляем событие 'chat message' на сервер с текстом сообщения
        socket.emit('chat message', input.value);
        input.value = ''; // Очищаем поле ввода
    }
});

// Слушаем событие 'chat message' от сервера
socket.on('chat message', (msg) => {
    // Создаем новый элемент списка
    const item = document.createElement('li');
    item.textContent = msg;
    messages.appendChild(item);
    // Прокручиваем контейнер сообщений вниз
    messages.scrollTop = messages.scrollHeight;
});