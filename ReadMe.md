# Лабораторная работа 4: Асинхронный JavaScript

Теоретическая часть

 Event Loop (Цикл событий)

Event Loop - это механизм в JavaScript, который позволяет обрабатывать асинхронные операции без блокировки основного потока.

 Компоненты Event Loop:
1. **Call Stack (Стек вызовов)** - хранит синхронные вызовы функций
2. **Web APIs** - браузерные API для асинхронных операций (fetch, setTimeout)
3. **Callback Queue (Очередь обратных вызовов)** - хранит callbacks готовые к выполнению
4. **Event Loop** - постоянно проверяет стек и перемещает callbacks из очереди в стек

 Методы асинхронного программирования:

 1. Callbacks
- Функция передается как аргумент
- Выполняется после завершения асинхронной операции
- **Проблема**: Callback Hell (вложенные колбэки)

 2. Promises (Обещания)
- Объект, представляющий будущий результат
- Состояния: pending, fulfilled, rejected
- Методы: then(), catch(), finally()

 3. Async/Await
- Синтаксический сахар над Promises
- Делает асинхронный код похожим на синхронный
- Ключевые слова: async, await

 Запуск проекта

1. Клонируйте репозиторий
2. Откройте `index.html` в браузере
3. Используйте кнопки для тестирования разных методов

 Задания

 1. Использование Callbacks
- Получить посты и отсортировать по убыванию длины поля `title`
- Получить комментарии и отсортировать по имени автора

 2. Использование Promises
- Получить пользователей, оставив только поля: id, name, username, email, phone
- Получить задачи и отфильтровать по полю `completed` (только false)

 3. Использование Async/Await
- Выполнить все операции из пунктов 1 и 2

Технологии
- HTML5
- CSS3
- JavaScript (ES6+)
- JSONPlaceholder API
- Fetch API
- XMLHttpRequest (для callbacks)

 API Endpoints
- Посты: `https://jsonplaceholder.typicode.com/posts`
- Комментарии: `https://jsonplaceholder.typicode.com/comments`
- Пользователи: `https://jsonplaceholder.typicode.com/users`
- Задачи: `https://jsonplaceholder.typicode.com/todos`
 Ключевые понятия

- Асинхронное программирование
- Event Loop
- Callback functions
- Promise chain
- Async/Await
- Обработка ошибок (try/catch)
- HTTP запросы (GET)
- Работа с JSON данными