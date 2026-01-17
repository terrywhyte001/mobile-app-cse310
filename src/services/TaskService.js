import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

const TASKS_KEY = '@productivity_app_tasks';

export class TaskService {
  static async getAllTasks() {
    try {
      const data = await AsyncStorage.getItem(TASKS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting tasks:', error);
      return [];
    }
  }

  static async addTask(taskData) {
    try {
      const tasks = await this.getAllTasks();
      const newTask = {
        id: uuidv4(),
        ...taskData,
        createdAt: new Date().toISOString(),
        completed: false,
        completedAt: null,
      };
      tasks.push(newTask);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
      return newTask;
    } catch (error) {
      console.error('Error adding task:', error);
      throw error;
    }
  }

  static async updateTask(taskId, updates) {
    try {
      const tasks = await this.getAllTasks();
      const index = tasks.findIndex(t => t.id === taskId);
      if (index !== -1) {
        tasks[index] = { ...tasks[index], ...updates };
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
        return tasks[index];
      }
      throw new Error('Task not found');
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  static async deleteTask(taskId) {
    try {
      const tasks = await this.getAllTasks();
      const filtered = tasks.filter(t => t.id !== taskId);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  static async completeTask(taskId) {
    try {
      return await this.updateTask(taskId, {
        completed: true,
        completedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error completing task:', error);
      throw error;
    }
  }

  static async getTasksByCategory(category) {
    try {
      const tasks = await this.getAllTasks();
      return tasks.filter(t => t.category === category);
    } catch (error) {
      console.error('Error getting tasks by category:', error);
      return [];
    }
  }

  static async getTasksByStatus(status) {
    try {
      const tasks = await this.getAllTasks();
      if (status === 'completed') {
        return tasks.filter(t => t.completed);
      } else if (status === 'pending') {
        return tasks.filter(t => !t.completed);
      }
      return tasks;
    } catch (error) {
      console.error('Error getting tasks by status:', error);
      return [];
    }
  }

  static async getTasksForToday() {
    try {
      const tasks = await this.getAllTasks();
      const today = new Date().toDateString();
      return tasks.filter(t => {
        const taskDate = new Date(t.dueDate).toDateString();
        return taskDate === today;
      });
    } catch (error) {
      console.error('Error getting tasks for today:', error);
      return [];
    }
  }
}
