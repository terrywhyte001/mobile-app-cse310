import AsyncStorage from '@react-native-async-storage/async-storage';
import { eachDayOfInterval, subDays, format } from 'date-fns';

const ANALYTICS_KEY = '@productivity_app_analytics';

export class AnalyticsService {
  static async calculateProductivityTrends(days = 30) {
    try {
      const data = await AsyncStorage.getItem(ANALYTICS_KEY);
      const analytics = data ? JSON.parse(data) : {};

      const now = new Date();
      const pastDate = subDays(now, days);
      const dateRange = eachDayOfInterval({ start: pastDate, end: now });

      const trends = dateRange.map(date => {
        const dateKey = format(date, 'yyyy-MM-dd');
        return {
          date: dateKey,
          completed: analytics[dateKey]?.completed || 0,
          created: analytics[dateKey]?.created || 0,
          percentage: analytics[dateKey]?.percentage || 0,
        };
      });

      return trends;
    } catch (error) {
      console.error('Error calculating productivity trends:', error);
      return [];
    }
  }

  static async updateAnalytics(taskId, action) {
    try {
      const data = await AsyncStorage.getItem(ANALYTICS_KEY);
      const analytics = data ? JSON.parse(data) : {};

      const today = format(new Date(), 'yyyy-MM-dd');
      if (!analytics[today]) {
        analytics[today] = { created: 0, completed: 0, total: 0 };
      }

      if (action === 'created') {
        analytics[today].created += 1;
        analytics[today].total += 1;
      } else if (action === 'completed') {
        analytics[today].completed += 1;
      }

      // Calculate percentage
      if (analytics[today].total > 0) {
        analytics[today].percentage = Math.round(
          (analytics[today].completed / analytics[today].total) * 100
        );
      }

      await AsyncStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics));
    } catch (error) {
      console.error('Error updating analytics:', error);
    }
  }

  static async getDailySummary(date = new Date()) {
    try {
      const data = await AsyncStorage.getItem(ANALYTICS_KEY);
      const analytics = data ? JSON.parse(data) : {};

      const dateKey = format(date, 'yyyy-MM-dd');
      const summary = analytics[dateKey] || {
        created: 0,
        completed: 0,
        total: 0,
        percentage: 0,
      };

      return summary;
    } catch (error) {
      console.error('Error getting daily summary:', error);
      return { created: 0, completed: 0, total: 0, percentage: 0 };
    }
  }

  static async getWeeklySummary() {
    try {
      const trends = await this.calculateProductivityTrends(7);
      const totalCreated = trends.reduce((sum, day) => sum + day.created, 0);
      const totalCompleted = trends.reduce((sum, day) => sum + day.completed, 0);
      const avgPercentage = Math.round(
        trends.reduce((sum, day) => sum + day.percentage, 0) / trends.length
      );

      return {
        totalCreated,
        totalCompleted,
        averagePercentage: avgPercentage,
        details: trends,
      };
    } catch (error) {
      console.error('Error getting weekly summary:', error);
      return { totalCreated: 0, totalCompleted: 0, averagePercentage: 0, details: [] };
    }
  }

  static async getMonthlySummary() {
    try {
      const trends = await this.calculateProductivityTrends(30);
      const totalCreated = trends.reduce((sum, day) => sum + day.created, 0);
      const totalCompleted = trends.reduce((sum, day) => sum + day.completed, 0);
      const avgPercentage = Math.round(
        trends.reduce((sum, day) => sum + day.percentage, 0) / trends.length
      );

      return {
        totalCreated,
        totalCompleted,
        averagePercentage: avgPercentage,
        details: trends,
      };
    } catch (error) {
      console.error('Error getting monthly summary:', error);
      return { totalCreated: 0, totalCompleted: 0, averagePercentage: 0, details: [] };
    }
  }

  static async getCategoryStats(tasks) {
    try {
      const stats = {};

      tasks.forEach(task => {
        const category = task.category || 'Uncategorized';
        if (!stats[category]) {
          stats[category] = { total: 0, completed: 0 };
        }
        stats[category].total += 1;
        if (task.completed) {
          stats[category].completed += 1;
        }
      });

      const categoryData = Object.entries(stats).map(([category, data]) => ({
        category,
        total: data.total,
        completed: data.completed,
        percentage: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
      }));

      return categoryData;
    } catch (error) {
      console.error('Error getting category stats:', error);
      return [];
    }
  }
}
