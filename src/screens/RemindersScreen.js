import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import { ReminderService } from '../services/ReminderService';
import { formatDistanceToNow } from 'date-fns';

export default function RemindersScreen({ navigation }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('upcoming');

  useFocusEffect(
    useCallback(() => {
      loadReminders();
    }, [])
  );

  const loadReminders = async () => {
    setLoading(true);
    try {
      const allReminders = await ReminderService.getUpcomingReminders();
      setReminders(allReminders);
    } catch (error) {
      console.error('Error loading reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReminder = async (reminderId) => {
    try {
      await ReminderService.deleteReminder(reminderId);
      loadReminders();
    } catch (error) {
      console.error('Error deleting reminder:', error);
    }
  };

  const ReminderItem = ({ reminder }) => {
    const reminderDate = new Date(reminder.reminderTime);
    const isOverdue = reminderDate < new Date();

    return (
      <View style={[styles.reminderCard, isOverdue && styles.overdueCard]}>
        <View style={styles.reminderContent}>
          <View style={styles.reminderIcon}>
            <MaterialIcons
              name="notifications"
              size={24}
              color={isOverdue ? '#ef4444' : '#f59e0b'}
            />
          </View>
          <View style={styles.reminderInfo}>
            <Text style={styles.reminderTitle}>{reminder.title}</Text>
            {reminder.description && (
              <Text style={styles.reminderDesc}>{reminder.description}</Text>
            )}
            <Text style={styles.reminderTime}>
              {reminderDate.toLocaleString()}
            </Text>
            {!isOverdue && (
              <Text style={styles.reminderDue}>
                in {formatDistanceToNow(reminderDate)}
              </Text>
            )}
            {isOverdue && (
              <Text style={styles.overdueText}>Overdue</Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          onPress={() => handleDeleteReminder(reminder.id)}
          style={styles.deleteBtn}
        >
          <MaterialIcons name="close" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Card */}
        <View style={styles.infoCard}>
          <MaterialIcons name="info" size={20} color="#3b82f6" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Set Task Reminders</Text>
            <Text style={styles.infoText}>
              Create a task with a reminder to get notified at the specified time
            </Text>
          </View>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterSection}>
          <TouchableOpacity
            style={[
              styles.filterBtn,
              filter === 'upcoming' && styles.filterBtnActive,
            ]}
            onPress={() => setFilter('upcoming')}
          >
            <Text
              style={[
                styles.filterBtnText,
                filter === 'upcoming' && styles.filterBtnTextActive,
              ]}
            >
              Upcoming ({reminders.filter(r => !r.sent).length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Reminders List */}
        {loading ? (
          <ActivityIndicator size="large" color="#f59e0b" style={styles.loader} />
        ) : reminders.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="notifications-none" size={64} color="#d1d5db" />
            <Text style={styles.emptyStateText}>No reminders yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Create a task with a reminder to see them here
            </Text>
          </View>
        ) : (
          <View style={styles.remindersList}>
            {reminders.map(reminder => (
              <ReminderItem key={reminder.id} reminder={reminder} />
            ))}
          </View>
        )}

        <View style={{ marginBottom: 20 }} />
      </ScrollView>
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
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    alignItems: 'flex-start',
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 2,
  },
  infoText: {
    fontSize: 12,
    color: '#1e40af',
    lineHeight: 16,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
  },
  filterBtnActive: {
    backgroundColor: '#f59e0b',
  },
  filterBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterBtnTextActive: {
    color: '#fff',
  },
  remindersList: {
    marginBottom: 20,
  },
  reminderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overdueCard: {
    backgroundColor: '#fef2f2',
    borderLeftColor: '#ef4444',
  },
  reminderContent: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  reminderIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  reminderDesc: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  reminderTime: {
    fontSize: 12,
    fontWeight: '500',
    color: '#f59e0b',
  },
  reminderDue: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 2,
  },
  overdueText: {
    fontSize: 11,
    color: '#ef4444',
    fontWeight: '600',
    marginTop: 2,
  },
  deleteBtn: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  loader: {
    marginTop: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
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
    textAlign: 'center',
  },
});
