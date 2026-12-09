// ГОТОВО (образец). Возвращает новую активную задачу.
// Бросает ошибку "Название задачи обязательно" на пустом названии.
export function createTask(title) {
  if (!title) {
    throw new Error("Название задачи обязательно");
  }
  return { title, done: false };
}

// Возвращает КОПИЮ задачи с инвертированным done (исходную не менять).
export function toggleTask(task) {
  return { ...task, done: !task.done };
}

// Возвращает НОВЫЙ массив с добавленной задачей (используйте createTask).
export function addTask(tasks, title) {
  const newTask = createTask(title);
  return [...tasks, newTask];
}

// Возвращает НОВЫЙ массив без задачи с этим названием.
export function removeTask(tasks, title) {
  return tasks.filter((task) => task.title !== title);
}

// Возвращает задачу с этим названием или undefined.
export function findTask(tasks, title) {
  return tasks.find((task) => task.title === title);
}

// Возвращает число невыполненных задач.
export function countActive(tasks) {
  return tasks.filter((task) => !task.done).length;
}

// Возвращает объект { total, active, done, titles }.
export function summarizeTasks(tasks) {
  const total = tasks.length;
  const active = countActive(tasks);
  const done = total - active;
  const titles = tasks.map((task) => task.title);

  return { total, active, done, titles };
}

// (async): взять api.fetchTitles() -> массив названий,
// вернуть массив задач. Ошибку сети пробросить.
export async function loadTasks(api) {
  const titles = await api.fetchTitles();
  return titles.map((title) => createTask(title));
}

// Запланировать storage.save(tasks) через delay мс (по умолчанию 1000).
// Вернуть id таймера.
export function scheduleAutosave(storage, tasks, delay = 1000) {
  return setTimeout(() => {
    storage.save(tasks);
  }, delay);
}