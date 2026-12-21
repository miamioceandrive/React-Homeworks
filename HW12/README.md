# React Homework 12

Приложение на React + Vite, которое показывает текущее и предыдущее значение пропса.

- в `App` текст из поля хранится в `useState` и передается в `ValueDisplay` как пропс `value`
- в `ValueDisplay` предыдущее значение хранится в `useRef` и обновляется в `useEffect` при каждом изменении `value`
- стили в `App.css`

## Запуск

```bash
npm install
npm run dev
```
