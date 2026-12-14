/**
 * @jest-environment jsdom
 */

import { tasks, addTask, renderTasks } from './taskUtils.js';
import { toggleTaskStatus, clearCompletedTasks } from './statusUpdates.js';

describe('To-Do List: Status Updates and Clear Completed', () => {
  beforeEach(() => {
    tasks.length = 0;
    localStorage.clear();
    document.body.innerHTML = '<ul id="todo-list"></ul>';
  });

  describe('toggleTaskStatus', () => {
    test('should update completed status in tasks array, localStorage, and DOM', () => {
      addTask('Learn Jest');
      toggleTaskStatus(1, true);
      renderTasks();

      expect(tasks[0].completed).toBe(true);

      const storedTasks = JSON.parse(localStorage.getItem('todo-tasks'));
      expect(storedTasks[0].completed).toBe(true);

      const listItem = document.querySelector('#todo-list li');
      const checkbox = listItem.querySelector('.todo-checkbox');
      expect(checkbox.checked).toBe(true);
      expect(listItem.classList.contains('completed')).toBe(true);
    });

    test('should toggle a completed task back to incomplete', () => {
      addTask('Learn Jest');
      toggleTaskStatus(1, true);
      toggleTaskStatus(1, false);
      renderTasks();

      expect(tasks[0].completed).toBe(false);

      const listItem = document.querySelector('#todo-list li');
      expect(listItem.classList.contains('completed')).toBe(false);
    });

    test('should do nothing if task index does not exist', () => {
      addTask('Learn Jest');
      toggleTaskStatus(99, true);

      expect(tasks[0].completed).toBe(false);
    });
  });

  describe('clearCompletedTasks', () => {
    test('should remove all completed tasks, re-index remaining tasks, and update localStorage and DOM', () => {
      addTask('Task 1');
      addTask('Task 2');
      addTask('Task 3');

      toggleTaskStatus(1, true);
      toggleTaskStatus(3, true);

      clearCompletedTasks();
      renderTasks();

      expect(tasks).toHaveLength(1);
      expect(tasks[0]).toEqual({
        description: 'Task 2',
        completed: false,
        index: 1,
      });

      const storedTasks = JSON.parse(localStorage.getItem('todo-tasks'));
      expect(storedTasks).toHaveLength(1);
      expect(storedTasks[0].description).toBe('Task 2');

      const listItems = document.querySelectorAll('#todo-list li');
      expect(listItems).toHaveLength(1);
      expect(listItems[0].querySelector('.todo-text-input').value).toBe('Task 2');
    });
  });
});
