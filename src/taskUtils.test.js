/**
 * @jest-environment jsdom
 */

import {
  tasks, addTask, deleteTask, editTask, renderTasks,
} from './taskUtils.js';

describe('To-Do List: Add, Delete, and Edit Functions', () => {
  beforeEach(() => {
    tasks.length = 0;
    localStorage.clear();
    document.body.innerHTML = '<ul id="todo-list"></ul>';
  });

  describe('addTask', () => {
    test('should add a new task to the tasks array and save to localStorage', () => {
      addTask('Complete unit tests');

      expect(tasks).toHaveLength(1);
      expect(tasks[0]).toEqual({
        description: 'Complete unit tests',
        completed: false,
        index: 1,
      });

      const storedTasks = JSON.parse(localStorage.getItem('todo-tasks'));
      expect(storedTasks).toHaveLength(1);
      expect(storedTasks[0].description).toBe('Complete unit tests');
    });

    test('should add exactly one <li> element to the DOM when rendered', () => {
      addTask('First task');
      renderTasks();

      const listItems = document.querySelectorAll('#todo-list li');
      expect(listItems).toHaveLength(1);
      expect(listItems[0].querySelector('.todo-text-input').value).toBe('First task');
    });
  });

  describe('deleteTask', () => {
    test('should remove the specified task, update remaining indexes, and save to localStorage', () => {
      addTask('Task 1');
      addTask('Task 2');
      addTask('Task 3');

      deleteTask(2);

      expect(tasks).toHaveLength(2);
      expect(tasks[0]).toEqual({ description: 'Task 1', completed: false, index: 1 });
      expect(tasks[1]).toEqual({ description: 'Task 3', completed: false, index: 2 });

      const storedTasks = JSON.parse(localStorage.getItem('todo-tasks'));
      expect(storedTasks).toHaveLength(2);
      expect(storedTasks[1].index).toBe(2);
    });

    test('should not modify tasks if index does not exist', () => {
      addTask('Task 1');
      deleteTask(99);

      expect(tasks).toHaveLength(1);
    });

    test('should remove exactly one <li> element from the DOM when rendered', () => {
      addTask('Task 1');
      addTask('Task 2');
      renderTasks();
      expect(document.querySelectorAll('#todo-list li')).toHaveLength(2);

      deleteTask(1);
      renderTasks();

      const listItems = document.querySelectorAll('#todo-list li');
      expect(listItems).toHaveLength(1);
      expect(listItems[0].querySelector('.todo-text-input').value).toBe('Task 2');
    });
  });

  describe('editTask', () => {
    test('should update the task description in the array, localStorage, and DOM', () => {
      addTask('Old description');
      editTask(1, 'Updated description');
      renderTasks();

      expect(tasks[0].description).toBe('Updated description');

      const storedTasks = JSON.parse(localStorage.getItem('todo-tasks'));
      expect(storedTasks[0].description).toBe('Updated description');

      const textInput = document.querySelector('#todo-list li .todo-text-input');
      expect(textInput.value).toBe('Updated description');
    });

    test('should do nothing if task index does not exist', () => {
      addTask('Original task');
      editTask(99, 'New description');

      expect(tasks[0].description).toBe('Original task');
    });
  });
});
