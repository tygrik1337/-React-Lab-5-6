graph TD
    A[App.jsx] --> B[TodoList.jsx]
    B --> C[SearchBar.jsx]
    B --> D[AddTodoForm.jsx]
    B --> E[PaginationControls.jsx]
    B --> F[TodoItem.jsx]

    B --> G[useTodos.js]

    subgraph Components
      C
      D
      E
      F
    end

    subgraph Hooks
      G
    end

    subgraph Styles
      H[main.css]
    end

    A --> H
    B --> H
    F --> H



Опис діаграми

Додаток побудований за компонентною архітектурою React із розподілом на логіку (hooks) і відображення (UI-компоненти):

App.jsx — головний компонент, підключає стилі й рендерить TodoList.

TodoList.jsx — головний контейнер для списку задач.

Використовує користувацький хук useTodos для отримання, додавання, видалення, редагування та фільтрації даних.

Рендерить усі допоміжні компоненти:

SearchBar — поле пошуку.

AddTodoForm — форма додавання нової задачі.

PaginationControls — керування сторінками.

TodoItem — окремий елемент списку.

useTodos.js — кастомний хук, що містить бізнес-логіку:

отримання даних з API,

зміна стану задач,

фільтрація (пошук),

пагінація,

редагування.

main.css — глобальні стилі для всіх компонентів (зовнішній вигляд, кольори, відступи, анімації).