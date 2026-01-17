# Development Guide

## Setup Instructions

### Prerequisites
- Node.js v14+ and npm
- Expo CLI: `npm install -g expo-cli`
- For iOS: Mac with Xcode
- For Android: Android Studio with emulator

### Initial Setup
```bash
cd mobile-app-cse310
npm install
npm start
```

## Development Workflow

### Adding a New Feature

1. **Create the Service** (if data-related)
   ```javascript
   // src/services/NewService.js
   export class NewService {
     static async getData() {
       // Implementation
     }
   }
   ```

2. **Create the Screen** (if UI-related)
   ```javascript
   // src/screens/NewScreen.js
   import { NewService } from '../services/NewService';
   
   export default function NewScreen() {
     // Implementation
   }
   ```

3. **Add to Navigation** (in App.js)
   ```javascript
   <Stack.Screen name="New" component={NewScreen} />
   ```

4. **Test** on device/emulator

### Adding a New Component

1. Create component in `src/components/`
2. Export from component file
3. Import in relevant screens
4. Style consistently with existing components

### Working with Data

#### Creating a Task
```javascript
import { TaskService } from '../services/TaskService';

const newTask = await TaskService.addTask({
  title: 'Task Title',
  description: 'Description',
  category: 'work',
  priority: 'high',
  dueDate: new Date().toISOString(),
});
```

#### Getting Tasks
```javascript
const tasks = await TaskService.getAllTasks();
const pending = await TaskService.getTasksByStatus('pending');
const today = await TaskService.getTasksForToday();
```

#### Updating a Task
```javascript
await TaskService.updateTask(taskId, {
  completed: true,
  priority: 'low',
});
```

#### Scheduling a Reminder
```javascript
import { ReminderService } from '../services/ReminderService';

await ReminderService.scheduleReminder({
  title: 'Reminder Title',
  description: 'Description',
  reminderTime: new Date().toISOString(),
  taskId: taskId,
});
```

#### Getting Analytics
```javascript
import { AnalyticsService } from '../services/AnalyticsService';

const weekly = await AnalyticsService.getWeeklySummary();
const monthly = await AnalyticsService.getMonthlySummary();
const categories = await AnalyticsService.getCategoryStats(tasks);
```

## Project Structure Best Practices

### Services Layer
- Handle all business logic
- Manage data persistence
- Use AsyncStorage for local data
- Return plain objects/arrays
- Handle errors gracefully

### Screens
- Handle UI and user interactions
- Call services to get/update data
- Use React hooks (useState, useEffect, useFocusEffect)
- Keep logic minimal, delegate to services
- Use useFocusEffect for screen refresh

### Components
- Be reusable and self-contained
- Accept props for configuration
- Keep styling local to component
- Don't access AsyncStorage directly
- Handle props properly with propTypes (optional)

### Utilities
- Pure functions
- No side effects
- Helper calculations
- Data transformation
- Format/validation functions

## Common Tasks

### Refresh Data When Screen Focuses
```javascript
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

useFocusEffect(
  useCallback(() => {
    loadData();
  }, [])
);
```

### Handle Loading States
```javascript
const [loading, setLoading] = useState(false);

const loadData = async () => {
  setLoading(true);
  try {
    // Load data
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setLoading(false);
  }
};
```

### Display Charts
```javascript
import { LineChart } from 'react-native-svg-charts';

const data = [10, 20, 30, 40];
<LineChart
  style={{ height: 200 }}
  data={data}
  svg={{ stroke: '#6366f1' }}
/>
```

### Use Date Utilities
```javascript
import { format, differenceInDays } from 'date-fns';
import { formatDate, isTaskOverdue } from '../utils/helpers';

const formatted = formatDate(taskDate);
const overdue = isTaskOverdue(dueDate, completed);
```

## Styling Guidelines

### Color Constants (Use These)
```javascript
const COLORS = {
  primary: '#6366f1',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  background: '#f9fafb',
  text: '#1f2937',
  textLight: '#6b7280',
};
```

### Common StyleSheet Pattern
```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
```

## Testing

### Test Task Service
```javascript
import { TaskService } from '../services/TaskService';

const testTasks = async () => {
  // Add
  const task = await TaskService.addTask({
    title: 'Test',
    category: 'work',
    priority: 'high',
    dueDate: new Date().toISOString(),
  });
  console.log('Created:', task);

  // Get all
  const all = await TaskService.getAllTasks();
  console.log('All tasks:', all);

  // Complete
  await TaskService.completeTask(task.id);
  console.log('Task completed');

  // Delete
  await TaskService.deleteTask(task.id);
  console.log('Task deleted');
};
```

## Debugging

### Console Logging
```javascript
console.log('Value:', value);
console.error('Error:', error);
```

### Use React Native Debugger
1. Install: `npm install -g react-native-debugger`
2. Run debugger
3. Connect from Expo app

### Check Storage
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// View all data
const keys = await AsyncStorage.getAllKeys();
const items = await AsyncStorage.multiGet(keys);
console.log(items);

// Clear specific key
await AsyncStorage.removeItem('@productivity_app_tasks');
```

## Performance Tips

1. **Use FlatList** for long lists with `keyExtractor`
2. **Memoize callbacks** with `useCallback`
3. **Use useFocusEffect** instead of useEffect for screen refresh
4. **Limit re-renders** with proper state management
5. **Lazy load data** when possible
6. **Debounce search** if implementing search feature

## Common Errors & Solutions

### AsyncStorage Not Working
```javascript
// Make sure you're importing correctly
import AsyncStorage from '@react-native-async-storage/async-storage';

// Wrap in try-catch
try {
  const data = await AsyncStorage.getItem(key);
} catch (error) {
  console.error('Storage error:', error);
}
```

### Navigation Not Working
```javascript
// Make sure screen is registered
<Stack.Screen name="ScreenName" component={ScreenComponent} />

// Use correct navigation prop
navigation.navigate('ScreenName', { params });
```

### Notifications Not Working
```javascript
// Request permissions first
const { status } = await Notifications.requestPermissionsAsync();

// Test with immediate notification
await Notifications.scheduleNotificationAsync({
  content: { title: 'Test', body: 'Test message' },
  trigger: null, // Triggers immediately
});
```

## Building for Production

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

### Web
```bash
expo build:web
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

## Documentation

- Add comments to complex logic
- Document service methods with JSDoc
- Keep README updated
- Update CHANGELOG when releasing

## Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Date-fns](https://date-fns.org/)

---

Happy Coding! 🚀
