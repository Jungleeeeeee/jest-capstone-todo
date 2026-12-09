import {
  createTask,
  toggleTask,
  addTask,
  removeTask,
  findTask,
  countActive,
  summarizeTasks,
  loadTasks,
  scheduleAutosave,
} from "./todo";

describe("createTask", () => {
  test("создаёт активную задачу", () => {
    expect(createTask("Хлеб")).toEqual({ title: "Хлеб", done: false });
  });

  test.each([[""], [null], [undefined]])(
    "бросает ошибку на входе %p",
    (bad) => {
      expect(() => createTask(bad)).toThrow("Название задачи обязательно");
    }
  );
});

describe("toggleTask", () => {
  test("возвращает копию задачи с инвертированным done без мутации исходной", () => {
    const original = { title: "Купить молоко", done: false };
    const toggled = toggleTask(original);

    expect(toggled).toEqual({ title: "Купить молоко", done: true });
    expect(original).toEqual({ title: "Купить молоко", done: false });
    expect(toggled).not.toBe(original);
  });

  test("переключает done из true в false", () => {
    const original = { title: "Сдать проект", done: true };
    expect(toggleTask(original)).toEqual({ title: "Сдать проект", done: false });
  });
});

describe("addTask", () => {
  test("возвращает новый массив с добавленной задачей без мутации исходного", () => {
    const tasks = [{ title: "Хлеб", done: false }];
    const updated = addTask(tasks, "Молоко");

    expect(updated).toEqual([
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false },
    ]);
    expect(tasks).toEqual([{ title: "Хлеб", done: false }]);
    expect(updated).not.toBe(tasks);
  });

  test("бросает ошибку при попытке добавить задачу с пустым названием", () => {
    expect(() => addTask([], "")).toThrow("Название задачи обязательно");
  });
});

describe("removeTask", () => {
  test("возвращает новый массив без указанной задачи и не мутирует исходный", () => {
    const tasks = [
      { title: "Хлеб", done: false },
      { title: "Молоко", done: true },
    ];
    const updated = removeTask(tasks, "Хлеб");

    expect(updated).toEqual([{ title: "Молоко", done: true }]);
    expect(tasks).toHaveLength(2);
    expect(updated).not.toBe(tasks);
  });

  test("возвращает копию массива, если задача не найдена", () => {
    const tasks = [{ title: "Хлеб", done: false }];
    const updated = removeTask(tasks, "Сыр");

    expect(updated).toEqual(tasks);
    expect(updated).not.toBe(tasks);
  });
});

describe("findTask", () => {
  const tasks = [
    { title: "Хлеб", done: false },
    { title: "Молоко", done: true },
  ];

  test("находит существующую задачу", () => {
    const found = findTask(tasks, "Молоко");
    expect(found).toBeDefined();
    expect(found).toEqual({ title: "Молоко", done: true });
  });

  test("возвращает undefined, если задача не найдена", () => {
    expect(findTask(tasks, "Кофе")).toBeUndefined();
  });
});

describe("countActive", () => {
  test("возвращает 0 для пустого списка", () => {
    expect(countActive([])).toBe(0);
  });

  test("возвращает число невыполненных задач в смешанном списке", () => {
    const tasks = [
      { title: "Хлеб", done: false },
      { title: "Молоко", done: true },
      { title: "Сыр", done: false },
    ];
    expect(countActive(tasks)).toBe(2);
  });
});

describe("summarizeTasks", () => {
  test("возвращает корректную сводку и совпадает со снимком", () => {
    const tasks = [
      { title: "Написать код", done: true },
      { title: "Покрыть тестами", done: false },
      { title: "Настроить CI", done: false },
    ];
    const summary = summarizeTasks(tasks);

    expect(summary).toEqual({
      total: 3,
      active: 2,
      done: 1,
      titles: ["Написать код", "Покрыть тестами", "Настроить CI"],
    });
    expect(summary).toMatchSnapshot();
  });
});

describe("loadTasks", () => {
  test("загружает названия из api и преобразует их в задачи", async () => {
    const mockApi = {
      fetchTitles: jest.fn().mockResolvedValue(["Хлеб", "Молоко"]),
    };

    const result = await loadTasks(mockApi);

    expect(mockApi.fetchTitles).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false },
    ]);
  });

  test("пробрасывает ошибку сети при сбое api", async () => {
    const mockApi = {
      fetchTitles: jest.fn().mockRejectedValue(new Error("Network Error")),
    };

    await expect(loadTasks(mockApi)).rejects.toThrow("Network Error");
    expect(mockApi.fetchTitles).toHaveBeenCalledTimes(1);
  });
});

describe("scheduleAutosave", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("вызывает storage.save(tasks) через указанный delay и возвращает id таймера", () => {
    const mockStorage = { save: jest.fn() };
    const tasks = [{ title: "Хлеб", done: false }];

    const timerId = scheduleAutosave(mockStorage, tasks, 2500);

    expect(timerId).toBeDefined();
    expect(mockStorage.save).not.toHaveBeenCalled();

    jest.advanceTimersByTime(2500);

    expect(mockStorage.save).toHaveBeenCalledTimes(1);
    expect(mockStorage.save).toHaveBeenCalledWith(tasks);
  });

  test("использует задержку 1000 мс по умолчанию, если delay не передан", () => {
    const mockStorage = { save: jest.fn() };
    const tasks = [{ title: "Автосохранение", done: false }];

    scheduleAutosave(mockStorage, tasks);

    expect(mockStorage.save).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1000);

    expect(mockStorage.save).toHaveBeenCalledTimes(1);
    expect(mockStorage.save).toHaveBeenCalledWith(tasks);
  });
});