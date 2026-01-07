/**
 * Лабораторная работа 4: Асинхронный JavaScript
 * JSONPlaceholder API: https://jsonplaceholder.typicode.com
 */

// ============================================
// 1. РЕАЛИЗАЦИЯ С ИСПОЛЬЗОВАНИЕМ CALLBACKS
// ============================================

/**
 * Объяснение: Callback (обратный вызов) - это функция, 
 * которая передается в другую функцию как аргумент и 
 * выполняется после завершения какой-либо операции.
 */

/**
 * Функция для выполнения HTTP запроса с использованием callback
 * @param {string} url - URL для запроса
 * @param {function} callback - функция обратного вызова
 * @param {function} errorCallback - функция обработки ошибок
 */
function makeRequest(url, callback, errorCallback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            callback(data);
        } else {
            errorCallback(`Ошибка: ${xhr.status}`);
        }
    };
    
    xhr.onerror = function() {
        errorCallback('Ошибка сети');
    };
    
    xhr.send();
}

/**
 * Получить посты и отсортировать по убыванию длины поля title
 */
function getPostsWithCallback() {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    makeRequest(
        url,
        function(data) {
            // Сортируем по убыванию длины title
            const sortedPosts = data.sort((a, b) => b.title.length - a.title.length);
            
            // Форматируем вывод
            const result = sortedPosts.map(post => 
                `ID: ${post.id}\nTitle (${post.title.length} chars): ${post.title}\n---`
            ).join('\n');
            
            document.getElementById('callback-result').innerHTML = 
                `<h3>Посты (отсортированы по длине title):</h3><pre>${result}</pre>`;
        },
        function(error) {
            document.getElementById('callback-result').innerHTML = 
                `<p style="color: red;">Ошибка: ${error}</p>`;
        }
    );
}

/**
 * Получить комментарии и отсортировать по имени автора
 */
function getCommentsWithCallback() {
    const url = 'https://jsonplaceholder.typicode.com/comments';
    
    makeRequest(
        url,
        function(data) {
            // Сортируем по полю name (имя автора)
            const sortedComments = data.sort((a, b) => 
                a.name.localeCompare(b.name)
            );
            
            // Форматируем вывод
            const result = sortedComments.map(comment => 
                `Имя: ${comment.name}\nEmail: ${comment.email}\nКомментарий: ${comment.body.substring(0, 50)}...\n---`
            ).join('\n');
            
            document.getElementById('callback-result').innerHTML = 
                `<h3>Комментарии (отсортированы по имени):</h3><pre>${result}</pre>`;
        },
        function(error) {
            document.getElementById('callback-result').innerHTML = 
                `<p style="color: red;">Ошибка: ${error}</p>`;
        }
    );
}

// ============================================
// 2. РЕАЛИЗАЦИЯ С ИСПОЛЬЗОВАНИЕМ PROMISES
// ============================================

/**
 * Объяснение: Promise (Обещание) - это объект, представляющий 
 * результат асинхронной операции. У него есть три состояния:
 * 1. pending (ожидание)
 * 2. fulfilled (выполнено успешно)
 * 3. rejected (выполнено с ошибкой)
 */

/**
 * Получить пользователей и оставить только нужные поля
 */
function getUsersWithPromise() {
    const url = 'https://jsonplaceholder.typicode.com/users';
    
    // Создаем Promise для запроса
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(users => {
            // Оставляем только нужные поля
            const filteredUsers = users.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
            
            // Форматируем вывод
            const result = filteredUsers.map(user => 
                `ID: ${user.id}\nИмя: ${user.name}\nUsername: ${user.username}\nEmail: ${user.email}\nТелефон: ${user.phone}\n---`
            ).join('\n');
            
            document.getElementById('promise-result').innerHTML = 
                `<h3>Пользователи (только нужные поля):</h3><pre>${result}</pre>`;
        })
        .catch(error => {
            document.getElementById('promise-result').innerHTML = 
                `<p style="color: red;">Ошибка: ${error.message}</p>`;
        });
}

/**
 * Получить задачи и отфильтровать по полю completed (только false)
 */
function getTodosWithPromise() {
    const url = 'https://jsonplaceholder.typicode.com/todos';
    
    fetch(url)
        .then(response => response.json())
        .then(todos => {
            // Фильтруем: оставляем только те, где completed === false
            const uncompletedTodos = todos.filter(todo => !todo.completed);
            
            // Форматируем вывод
            const result = uncompletedTodos.map(todo => 
                `ID: ${todo.id}\nЗадача: ${todo.title}\nВыполнено: ${todo.completed ? 'Да' : 'Нет'}\n---`
            ).join('\n');
            
            document.getElementById('promise-result').innerHTML = 
                `<h3>Невыполненные задачи (completed = false):</h3><pre>${result}</pre>`;
        })
        .catch(error => {
            document.getElementById('promise-result').innerHTML = 
                `<p style="color: red;">Ошибка: ${error.message}</p>`;
        });
}

// ============================================
// 3. РЕАЛИЗАЦИЯ С ИСПОЛЬЗОВАНИЕМ ASYNC/AWAIT
// ============================================

/**
 * Объяснение: Async/Await - синтаксический сахар над Promises.
 * Ключевое слово `async` делает функцию асинхронной (возвращает Promise).
 * Ключевое слово `await` приостанавливает выполнение функции до 
 * завершения Promise.
 */

/**
 * Функция-обертка для обработки ошибок в async функциях
 */
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
        throw error;
    }
}

/**
 * Получить посты с использованием async/await
 */
async function getPostsAsync() {
    try {
        const posts = await fetchData('https://jsonplaceholder.typicode.com/posts');
        return posts.sort((a, b) => b.title.length - a.title.length);
    } catch (error) {
        throw error;
    }
}

/**
 * Получить комментарии с использованием async/await
 */
async function getCommentsAsync() {
    try {
        const comments = await fetchData('https://jsonplaceholder.typicode.com/comments');
        return comments.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
        throw error;
    }
}

/**
 * Получить пользователей с использованием async/await
 */
async function getUsersAsync() {
    try {
        const users = await fetchData('https://jsonplaceholder.typicode.com/users');
        return users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
    } catch (error) {
        throw error;
    }
}

/**
 * Получить задачи с использованием async/await
 */
async function getTodosAsync() {
    try {
        const todos = await fetchData('https://jsonplaceholder.typicode.com/todos');
        return todos.filter(todo => !todo.completed);
    } catch (error) {
        throw error;
    }
}

/**
 * Получить все данные одним вызовом (аналог п. 1 и 2)
 */
async function getAllDataWithAsync() {
    try {
        // Выполняем все запросы параллельно для скорости
        const [posts, comments, users, todos] = await Promise.all([
            getPostsAsync(),
            getCommentsAsync(),
            getUsersAsync(),
            getTodosAsync()
        ]);
        
        // Форматируем результат
        let result = '';
        
        result += '=== ПОСТЫ (отсортированы по длине title) ===\n';
        posts.slice(0, 3).forEach(post => {
            result += `ID: ${post.id} | Title (${post.title.length} chars): ${post.title}\n`;
        });
        
        result += '\n=== КОММЕНТАРИИ (отсортированы по имени) ===\n';
        comments.slice(0, 3).forEach(comment => {
            result += `Имя: ${comment.name} | Email: ${comment.email}\n`;
        });
        
        result += '\n=== ПОЛЬЗОВАТЕЛИ (только нужные поля) ===\n';
        users.slice(0, 3).forEach(user => {
            result += `ID: ${user.id} | Имя: ${user.name} | Username: ${user.username}\n`;
        });
        
        result += '\n=== ЗАДАЧИ (только невыполненные) ===\n';
        todos.slice(0, 3).forEach(todo => {
            result += `ID: ${todo.id} | Задача: ${todo.title} | Выполнено: Нет\n`;
        });
        
        result += `\n\nИтого:\n• Постов: ${posts.length}\n• Комментариев: ${comments.length}\n`;
        result += `• Пользователей: ${users.length}\n• Невыполненных задач: ${todos.length}`;
        
        document.getElementById('async-result').innerHTML = 
            `<h3>Все данные (получены через Async/Await):</h3><pre>${result}</pre>`;
            
    } catch (error) {
        document.getElementById('async-result').innerHTML = 
            `<p style="color: red;">Ошибка: ${error.message}</p>`;
    }
}