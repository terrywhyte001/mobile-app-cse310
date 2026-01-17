import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { TaskService } from '../services/TaskService';

export default function TaskDetailScreen({ navigation, route }) {
  const { taskId } = route.params;
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTask();
  }, []);

  const loadTask = async () => {
    try {
      const tasks = await TaskService.getAllTasks();
      const foundTask = tasks.find(t => t.id === taskId);
      setTask(foundTask);
    } catch (error) {
      console.error('Error loading task:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!task) {
    return (
      <View style={styles.container}>
        <Text>Task not found</Text>
      </View>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6366f1';
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: task.completed ? '#10b981' : '#f59e0b',
            },
          ]}
        >
          <MaterialIcons
            name={task.completed ? 'check-circle' : 'schedule'}
            size={20}
            color="#fff"
          />
          <Text style={styles.statusText}>
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </View>

      {/* Title */}
      <View style={styles.section}>
        <Text style={styles.title}>{task.title}</Text>
      </View>

      {/* Description */}
      {task.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{task.description}</Text>
        </View>
      )}

      {/* Details */}
      <View style={styles.section}>
        <View style={styles.detailRow}>
          <MaterialIcons name="label" size={20} color="#6366f1" />
          <View style={styles.detailContent}>
            <Text style={styles.detailLabel}>Category</Text>
            <Text style={styles.detailValue}>{task.category}</Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <MaterialIcons name="flag" size={20} color={getPriorityColor(task.priority)} />
          <View style={styles.detailContent}>
            <Text style={styles.detailLabel}>Priority</Text>
            <Text style={styles.detailValue}>{task.priority}</Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <MaterialIcons name="calendar-today" size={20} color="#f59e0b" />
          <View style={styles.detailContent}>
            <Text style={styles.detailLabel}>Due Date</Text>
            <Text style={styles.detailValue}>
              {new Date(task.dueDate).toLocaleDateString()}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <MaterialIcons name="access-time" size={20} color="#10b981" />
          <View style={styles.detailContent}>
            <Text style={styles.detailLabel}>Created</Text>
            <Text style={styles.detailValue}>
              {new Date(task.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>

        {task.completed && task.completedAt && (
          <View style={styles.detailRow}>
            <MaterialIcons name="check-circle" size={20} color="#10b981" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Completed</Text>
              <Text style={styles.detailValue}>
                {new Date(task.completedAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            navigation.navigate('TaskForm', { taskId: task.id })
          }
        >
          <MaterialIcons name="edit" size={20} color="#fff" />
          <Text style={styles.buttonText}>Edit Task</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              backgroundColor: task.completed ? '#9ca3af' : '#10b981',
            },
          ]}
          onPress={async () => {
            if (!task.completed) {
              await TaskService.completeTask(task.id);
              loadTask();
            }
          }}
          disabled={task.completed}
        >
          <MaterialIcons
            name={task.completed ? 'check-circle' : 'done'}
            size={20}
            color="#fff"
          />
          <Text style={styles.buttonText}>
            {task.completed ? 'Completed' : 'Mark Complete'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginBottom: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  header: {
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  section: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  buttonContainer: {
    gap: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});
