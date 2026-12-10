function demoDate(daysAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(part => String(part).padStart(2, '0')).join('-');
}

const demoItems = [
  { id: 1, name: 'Почитать 15 минут', type: 'HABIT', days: new Set([demoDate(), demoDate(1), demoDate(3)]) },
  { id: 2, name: 'Сделать зарядку', type: 'HABIT', days: new Set([demoDate(1), demoDate(2)]) },
  { id: 3, name: 'Подготовить портфолио', type: 'TASK', dueDate: demoDate(), done: false },
];
let nextDemoId = 4;

const demoActions = {
  getHabits() {
    const today = demoDate();
    return demoItems.map(item => ({
      id: item.id,
      name: item.name,
      type: item.type,
      dueDate: item.dueDate,
      done: item.type === 'HABIT' ? item.days.has(today) : item.done,
    }));
  },
  addHabit(name, type, dueDate) {
    const title = name.trim();
    if (!title) throw new Error('Введи название привычки или задачи.');
    demoItems.push({
      id: nextDemoId++,
      name: title,
      type,
      dueDate: type === 'TASK' ? dueDate : '',
      days: new Set(),
      done: false,
    });
    return demoActions.getHabits();
  },
  toggleHabit(id) {
    const item = demoItems.find(entry => entry.id === id);
    if (item.type === 'TASK') {
      item.done = !item.done;
    } else {
      const today = demoDate();
      if (!item.days.delete(today)) item.days.add(today);
    }
    return demoActions.getHabits();
  },
  getWeeklyStats() {
    const lastSevenDays = Array.from({ length: 7 }, (_, index) => demoDate(index));
    return demoItems.filter(item => item.type === 'HABIT').map(item => ({
      name: item.name,
      count: lastSevenDays.filter(day => item.days.has(day)).length,
    }));
  },
  exportForAI() {
    const rows = demoActions.getWeeklyStats().map(item => `- ${item.name}: ${item.count} из 7 дней`);
    return ['Проанализируй прогресс моих привычек за последние 7 дней и предложи один небольшой следующий шаг.', ...rows].join('\n');
  },
};
