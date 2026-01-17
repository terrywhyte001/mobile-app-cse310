import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import * as Notifications from 'expo-notifications';

// Screens
import TasksScreen from './src/screens/TasksScreen';
import RemindersScreen from './src/screens/RemindersScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';
import TaskFormScreen from './src/screens/TaskFormScreen';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TasksNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#6366f1',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="TasksList" 
      component={TasksScreen}
      options={{ title: 'My Tasks' }}
    />
    <Stack.Screen 
      name="TaskDetail" 
      component={TaskDetailScreen}
      options={{ title: 'Task Details' }}
    />
    <Stack.Screen 
      name="TaskForm" 
      component={TaskFormScreen}
      options={{ title: 'Add/Edit Task' }}
    />
  </Stack.Navigator>
);

const RemindersNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#f59e0b',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="RemindersList" 
      component={RemindersScreen}
      options={{ title: 'Reminders' }}
    />
  </Stack.Navigator>
);

const AnalyticsNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#10b981',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}
  >
    <Stack.Screen 
      name="AnalyticsList" 
      component={AnalyticsScreen}
      options={{ title: 'Analytics & Trends' }}
    />
  </Stack.Navigator>
);

export default function App() {
  useEffect(() => {
    // Request notification permissions
    requestNotificationPermissions();
  }, []);

  const requestNotificationPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permissions denied');
    }
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Tasks') {
              iconName = focused ? 'checklist' : 'checklist';
            } else if (route.name === 'Reminders') {
              iconName = focused ? 'notifications-active' : 'notifications';
            } else if (route.name === 'Analytics') {
              iconName = focused ? 'analytics' : 'analytics';
            }

            return <MaterialIcons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6366f1',
          tabBarInactiveTintColor: '#9ca3af',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        })}
      >
        <Tab.Screen 
          name="Tasks" 
          component={TasksNavigator}
          options={{ title: 'Tasks' }}
        />
        <Tab.Screen 
          name="Reminders" 
          component={RemindersNavigator}
          options={{ title: 'Reminders' }}
        />
        <Tab.Screen 
          name="Analytics" 
          component={AnalyticsNavigator}
          options={{ title: 'Analytics' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
