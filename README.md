# Todo Capstone — Модуль управления задачами (TDD & Jest)

Учебный портфолио-проект по проектированию и тестированию JavaScript-модуля по методологии TDD с использованием Jest и GitHub Actions.

## Реализованный функционал (`src/todo.js`)

* **Чистые функции (иммутабельные):**
  * `createTask(title)` — создание новой задачи с валидацией названия.
  * `toggleTask(task)` — переключение статуса выполнения без мутации исходного объекта.
  * `addTask(tasks, title)` — добавление задачи в новый массив.
  * `removeTask(tasks, title)` — удаление задачи по названию.
  * `findTask(tasks, title)` — поиск задачи по названию.
  * `countActive(tasks)` — подсчёт количества невыполненных задач.
  * `summarizeTasks(tasks)` — формирование статистики (`total`, `active`, `done`, `titles`).
* **Функции с внешними зависимостями:**
  * `loadTasks(api)` — асинхронная загрузка задач через внешний API с обработкой ошибок.
  * `scheduleAutosave(storage, tasks, delay)` — отложенное автосохранение через таймер.

## Применённые техники тестирования (`src/todo.test.js`)

* Проверка значений объектов и массивов (`toEqual`) и иммутабельности (`not.toBe`).
* Проверка исключений (`toThrow`) и параметризованные тесты (`test.each`).
* Снэпшот-тестирование (`toMatchSnapshot`).
* Изоляция зависимостей с помощью моков (`jest.fn`, `mockResolvedValue`, `mockRejectedValue`).
* Управление виртуальным временем (`jest.useFakeTimers`, `jest.advanceTimersByTime`).

## Запуск проекта

```bash
# Установка зависимостей
npm install

# Запуск тестов
npm test

# Запуск тестов с отчётом о покрытии
npm run test:coverage
```

## Покрытие тестами (100%)

![Покрытие тестами](./coverage.png)