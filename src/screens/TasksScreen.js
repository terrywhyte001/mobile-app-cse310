import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import { TaskService } from '../services/TaskService';
import { AnalyticsService } from '../services/AnalyticsService';
import { TaskCard, StatCard } from '../components/Cards';

export default function TasksScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [dailyStats, setDailyStats] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
      loadDailyStats();
    }, [])
  );

  const loadTasks = async () => {
    setLoading(true);
    try {
      const allTasks = await TaskService.getAllTasks();
      setTasks(allTasks);
      applyFilter('all', allTasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDailyStats = async () => {
    try {
      const stats = await AnalyticsService.getDailySummary();
      setDailyStats(stats);
    } catch (error) {
      console.error('Error loading daily stats:', error);
    }
  };

  const applyFilter = (filterType, allTasks = tasks) => {
    let filtered = allTasks;

    switch (filterType) {
      case 'pending':
        filtered = allTasks.filter(t => !t.completed);
        break;
      case 'completed':
        filtered = allTasks.filter(t => t.completed);
        break;
      case 'today':
        filtered = allTasks.filter(t => {
          if (!t.dueDate) return false;
          const today = new Date().toDateString();
          const taskDate = new Date(t.dueDate).toDateString();
          return taskDate === today;
        });
        break;
      default:
        filtered = allTasks;
    }

    setFilter(filterType);
    setFilteredTasks(filtered);
  };

  const handleCompleteTask = async (taskId) => {
    try {
      await TaskService.completeTask(taskId);
      await AnalyticsService.updateAnalytics(taskId, 'completed');
      loadTasks();
      loadDailyStats();
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await TaskService.deleteTask(taskId);
      loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Daily Stats */}
        {dailyStats && (
          <View style={styles.statsSection}>
            <StatCard
              icon="assignment-turned-in"
              label="Completed Today"
              value={dailyStats.completed}
              color="#10b981"
            />
            <StatCard
              icon="assignment"
              label="Total Today"
              value={dailyStats.total}
              color="#6366f1"
            />
            <StatCard
              icon="trending-up"
              label="Daily Percentage"
              value={`${dailyStats.percentage}%`}
              color="#f59e0b"
            />
          </View>
        )}

        {/* Filter Buttons */}
        <View style={styles.filterSection}>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'all' && styles.filterBtnActive]}
            onPress={() => applyFilter('all')}
          >
            <Text style={[styles.filterBtnText, filter === 'all' && styles.filterBtnTextActive]}>
              All ({tasks.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'pending' && styles.filterBtnActive]}
            onPress={() => applyFilter('pending')}
          >
            <Text style={[styles.filterBtnText, filter === 'pending' && styles.filterBtnTextActive]}>
              Pending ({pendingCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'completed' && styles.filterBtnActive]}
            onPress={() => applyFilter('completed')}
          >
            <Text style={[styles.filterBtnText, filter === 'completed' && styles.filterBtnTextActive]}>
              Completed ({completedCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'today' && styles.filterBtnActive]}
            onPress={() => applyFilter('today')}
          >
            <Text style={[styles.filterBtnText, filter === 'today' && styles.filterBtnTextActive]}>
              Today
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tasks List */}
        {loading ? (
          <ActivityIndicator size="large" color="#6366f1" style={styles.loader} />
        ) : filteredTasks.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="assignment" size={64} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No tasks yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Create your first task to get started!
            </Text>
          </View>
        ) : (
          <View style={styles.tasksList}>
            {filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onPress={() =>
                  navigation.navigate('TaskDetail', { taskId: task.id })
                }
                onComplete={() => handleCompleteTask(task.id)}
                onDelete={() => handleDeleteTask(task.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Add Task Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('TaskForm')}
      >
        <MaterialIcons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  statsSection: {
    marginBottom: 20,
  },
  filterSection: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
  },
  filterBtnActive: {
    backgroundColor: '#6366f1',
  },
  filterBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterBtnTextActive: {
    color: '#fff',
  },
  tasksList: {
    marginBottom: 20,
  },
  loader: {
    marginTop: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
