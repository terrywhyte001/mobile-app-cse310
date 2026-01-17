import { format, differenceInDays, isToday, isTomorrow } from 'date-fns';

/**
 * Utility functions for the Productivity Tracker App
 */

/**
 * Format a date to a readable string
 * @param {Date|string} date - The date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  const dateObj = new Date(date);
  if (isToday(dateObj)) {
    return 'Today';
  }
  if (isTomorrow(dateObj)) {
    return 'Tomorrow';
  }
  return format(dateObj, 'MMM d, yyyy');
};

/**
 * Get relative time from now
 * @param {Date|string} date - The date to compare
 * @returns {string} Relative time string
 */
export const getRelativeTime = (date) => {
  const dateObj = new Date(date);
  const now = new Date();
  const days = differenceInDays(dateObj, now);

  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days > 0) return `In ${days} days`;
  return `${Math.abs(days)} days ago`;
};

/**
 * Check if a task is overdue
 * @param {Date|string} dueDate - The task's due date
 * @param {boolean} completed - Whether the task is completed
 * @returns {boolean} True if task is overdue
 */
export const isTaskOverdue = (dueDate, completed) => {
  if (completed) return false;
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
};

/**
 * Calculate productivity percentage
 * @param {number} completed - Number of completed tasks
 * @param {number} total - Total number of tasks
 * @returns {number} Percentage (0-100)
 */
export const calculatePercentage = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

/**
 * Get priority color based on priority level
 * @param {string} priority - Priority level (low, medium, high)
 * @returns {string} Color hex code
 */
export const getPriorityColor = (priority) => {
  const colors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981',
  };
  return colors[priority] || '#6366f1';
};

/**
 * Get category color based on category name
 * @param {string} category - Category name
 * @returns {string} Color hex code
 */
export const getCategoryColor = (category) => {
  const colors = {
    work: '#3b82f6',
    personal: '#8b5cf6',
    health: '#10b981',
    shopping: '#f59e0b',
    education: '#6366f1',
  };
  return colors[category] || '#6b7280';
};

/**
 * Sort tasks by criteria
 * @param {Array} tasks - Array of tasks
 * @param {string} sortBy - Sort criteria (priority, dueDate, created)
 * @returns {Array} Sorted tasks
 */
export const sortTasks = (tasks, sortBy = 'dueDate') => {
  const tasksCopy = [...tasks];

  switch (sortBy) {
    case 'priority': {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return tasksCopy.sort(
        (a, b) => (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3)
      );
    }
    case 'dueDate':
      return tasksCopy.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    case 'created':
      return tasksCopy.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    default:
      return tasksCopy;
  }
};

/**
 * Filter tasks by multiple criteria
 * @param {Array} tasks - Array of tasks to filter
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered tasks
 */
export const filterTasks = (tasks, filters = {}) => {
  let filtered = [...tasks];

  if (filters.completed !== undefined) {
    filtered = filtered.filter(t => t.completed === filters.completed);
  }

  if (filters.category) {
    filtered = filtered.filter(t => t.category === filters.category);
  }

  if (filters.priority) {
    filtered = filtered.filter(t => t.priority === filters.priority);
  }

  if (filters.dueDate) {
    filtered = filtered.filter(t => {
      const taskDate = new Date(t.dueDate).toDateString();
      const filterDate = new Date(filters.dueDate).toDateString();
      return taskDate === filterDate;
    });
  }

  return filtered;
};

/**
 * Generate task statistics
 * @param {Array} tasks - Array of tasks
 * @returns {Object} Statistics object
 */
export const generateTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(t => isTaskOverdue(t.dueDate, t.completed)).length;

  return {
    total,
    completed,
    pending,
    overdue,
    completionRate: calculatePercentage(completed, total),
  };
};

/**
 * Validate task data
 * @param {Object} taskData - Task object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateTask = (taskData) => {
  const errors = [];

  if (!taskData.title || taskData.title.trim() === '') {
    errors.push('Task title is required');
  }

  if (taskData.title && taskData.title.length > 100) {
    errors.push('Task title must be less than 100 characters');
  }

  if (taskData.description && taskData.description.length > 500) {
    errors.push('Task description must be less than 500 characters');
  }

  const validCategories = ['work', 'personal', 'health', 'shopping', 'education'];
  if (!validCategories.includes(taskData.category)) {
    errors.push('Invalid category');
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (!validPriorities.includes(taskData.priority)) {
    errors.push('Invalid priority');
  }

  if (new Date(taskData.dueDate) < new Date()) {
    // Allow past dates as they might be historical data
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Get task statistics by category
 * @param {Array} tasks - Array of tasks
 * @returns {Object} Category statistics
 */
export const getStatsByCategory = (tasks) => {
  const stats = {};

  tasks.forEach(task => {
    const category = task.category || 'Uncategorized';
    if (!stats[category]) {
      stats[category] = { total: 0, completed: 0, pending: 0 };
    }
    stats[category].total += 1;
    if (task.completed) {
      stats[category].completed += 1;
    } else {
      stats[category].pending += 1;
    }
  });

  return stats;
};

/**
 * Export tasks data (for potential future export feature)
 * @param {Array} tasks - Array of tasks
 * @returns {string} JSON string of tasks
 */
export const exportTasksAsJSON = (tasks) => {
  return JSON.stringify(tasks, null, 2);
};

/**
 * Get upcoming tasks within N days
 * @param {Array} tasks - Array of tasks
 * @param {number} days - Number of days to look ahead (default: 7)
 * @returns {Array} Upcoming tasks
 */
export const getUpcomingTasks = (tasks, days = 7) => {
  const now = new Date();
  const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  return tasks.filter(task => {
    if (task.completed) return false;
    const dueDate = new Date(task.dueDate);
    return dueDate >= now && dueDate <= futureDate;
  });
};
