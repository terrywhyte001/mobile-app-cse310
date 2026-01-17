import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

const REMINDERS_KEY = '@productivity_app_reminders';

export class ReminderService {
  static async scheduleReminder(remindData) {
    try {
      const reminderId = uuidv4();
      
      // Schedule notification
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: remindData.title,
          body: remindData.description || '',
          data: {
            reminderId,
            taskId: remindData.taskId,
          },
        },
        trigger: new Date(remindData.reminderTime),
      });

      // Save reminder to storage
      const reminders = await this.getAllReminders();
      const reminder = {
        id: reminderId,
        notificationId,
        ...remindData,
        createdAt: new Date().toISOString(),
        sent: false,
      };
      reminders.push(reminder);
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));

      return reminder;
    } catch (error) {
      console.error('Error scheduling reminder:', error);
      throw error;
    }
  }

  static async getAllReminders() {
    try {
      const data = await AsyncStorage.getItem(REMINDERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting reminders:', error);
      return [];
    }
  }

  static async deleteReminder(reminderId) {
    try {
      const reminders = await this.getAllReminders();
      const reminder = reminders.find(r => r.id === reminderId);
      
      if (reminder && reminder.notificationId) {
        await Notifications.cancelNotificationAsync(reminder.notificationId);
      }
      
      const filtered = reminders.filter(r => r.id !== reminderId);
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting reminder:', error);
      throw error;
    }
  }

  static async getUpcomingReminders() {
    try {
      const reminders = await this.getAllReminders();
      const now = new Date();
      return reminders.filter(r => {
        const reminderTime = new Date(r.reminderTime);
        return reminderTime > now && !r.sent;
      }).sort((a, b) => new Date(a.reminderTime) - new Date(b.reminderTime));
    } catch (error) {
      console.error('Error getting upcoming reminders:', error);
      return [];
    }
  }

  static async markReminderAsSent(reminderId) {
    try {
      const reminders = await this.getAllReminders();
      const index = reminders.findIndex(r => r.id === reminderId);
      if (index !== -1) {
        reminders[index].sent = true;
        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
      }
    } catch (error) {
      console.error('Error marking reminder as sent:', error);
    }
  }
}
