# React Homework 13

Приложение на React + Vite для фильтрации списка пользователей с помощью Redux.

- store создается через `createStore`, в состоянии список пользователей и строка фильтра
- действие `setFilter` меняет фильтр, редьюсер обрабатывает `SET_FILTER`
- компоненты `Filter` и `UserList` подключены к store через `connect`
- стили для каждого компонента через CSS Modules в папке `styles`

## Запуск

```bash
npm install
npm run dev
```
