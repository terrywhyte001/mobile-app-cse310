# Project Files Overview

## 📁 Directory Structure

```
mobile-app-cse310/
│
├── 📄 App.js                          # Main app entry point with navigation setup
├── 📄 app.json                        # Expo configuration
├── 📄 babel.config.js                 # Babel configuration for React Native
├── 📄 package.json                    # Project dependencies and scripts
├── 📄 .gitignore                      # Git ignore rules
│
├── 📄 README.md                       # Main documentation
├── 📄 QUICKSTART.md                   # Quick start guide
├── 📄 PROJECT_FILES.md                # This file
│
└── 📁 src/
    │
    ├── 📁 services/
    │   ├── 📄 TaskService.js          # Task CRUD operations and management
    │   ├── 📄 ReminderService.js      # Reminder scheduling and notifications
    │   └── 📄 AnalyticsService.js     # Analytics and productivity statistics
    │
    ├── 📁 screens/
    │   ├── 📄 TasksScreen.js          # Main tasks list and management
    │   ├── 📄 TaskFormScreen.js       # Create and edit tasks
    │   ├── 📄 TaskDetailScreen.js     # View task details
    │   ├── 📄 RemindersScreen.js      # Reminders list and management
    │   └── 📄 AnalyticsScreen.js      # Productivity analytics dashboard
    │
    ├── 📁 components/
    │   ├── 📄 Cards.js                # Reusable card components (TaskCard, StatCard, etc.)
    │   └── 📄 Charts.js               # Chart visualization components
    │
    └── 📁 utils/
        └── 📄 helpers.js              # Utility functions and helpers
```

## 📄 File Descriptions

### Root Level Files

#### `App.js`
- Main entry point of the application
- Sets up React Navigation with bottom tab navigation
- Configures notification handler
- Defines 3 main tabs: Tasks, Reminders, Analytics
- Handles notification permissions

#### `app.json`
- Expo configuration file
- App metadata and branding
- Platform-specific settings (iOS, Android, Web)
- Plugin configurations

#### `babel.config.js`
- Babel transpiler configuration
- Configured for React Native/Expo

#### `package.json`
- Project metadata
- All dependencies listed
- NPM scripts for development

### Source Files (`src/`)

#### Services (`src/services/`)

**TaskService.js**
- `getAllTasks()` - Retrieve all stored tasks
- `addTask()` - Create new task
- `updateTask()` - Modify existing task
- `deleteTask()` - Remove task
- `completeTask()` - Mark task as complete
- `getTasksByCategory()` - Filter by category
- `getTasksByStatus()` - Filter by status
- `getTasksForToday()` - Get today's tasks
- Uses AsyncStorage for persistence

**ReminderService.js**
- `scheduleReminder()` - Create and schedule notification
- `getAllReminders()` - Retrieve all reminders
- `deleteReminder()` - Remove reminder
- `getUpcomingReminders()` - Get non-sent reminders
- `markReminderAsSent()` - Update reminder status
- Integrates with expo-notifications

**AnalyticsService.js**
- `calculateProductivityTrends()` - Generate trend data
- `updateAnalytics()` - Record task actions
- `getDailySummary()` - Today's statistics
- `getWeeklySummary()` - Weekly statistics
- `getMonthlySummary()` - Monthly statistics
- `getCategoryStats()` - Statistics by category

#### Screens (`src/screens/`)

**TasksScreen.js**
- Main task list view
- Filter options (all, pending, completed, today)
- Daily statistics display
- FAB (Floating Action Button) for creating tasks
- Pull-to-refresh functionality
- Task completion and deletion

**TaskFormScreen.js**
- Form for creating and editing tasks
- Input fields for title and description
- Category selection
- Priority level selection
- Date picker for due dates
- Reminder configuration with DateTime picker
- Form validation

**TaskDetailScreen.js**
- Detailed view of a single task
- Display all task information
- Status badge showing completion state
- Action buttons (Edit, Mark Complete)
- Task metadata display

**RemindersScreen.js**
- List of upcoming reminders
- Display with countdown time
- Overdue reminder highlighting
- Reminder deletion
- Filter options
- Empty state message

**AnalyticsScreen.js**
- Period selector (Weekly/Monthly)
- Summary statistics cards
- Line chart for productivity trends
- Bar chart for task completion
- Category breakdown with progress bars
- Daily summary card
- Insights and recommendations

#### Components (`src/components/`)

**Cards.js**
- `TaskCard` - Individual task display component
- `StatCard` - Statistics display card
- `CategoryProgressBar` - Progress bar for category stats
- Styled with colors based on priority/category

**Charts.js**
- `ProductivityChart` - Line chart component
- `CompletionChart` - Bar chart component
- `ProgressChartComponent` - Progress visualization
- Uses react-native-svg-charts

#### Utilities (`src/utils/`)

**helpers.js**
- `formatDate()` - Format dates to readable strings
- `getRelativeTime()` - Get relative time description
- `isTaskOverdue()` - Check if task is overdue
- `calculatePercentage()` - Calculate percentages
- `getPriorityColor()` - Get color for priority
- `getCategoryColor()` - Get color for category
- `sortTasks()` - Sort tasks by criteria
- `filterTasks()` - Filter tasks by criteria
- `generateTaskStats()` - Generate statistics
- `validateTask()` - Validate task data
- `getStatsByCategory()` - Stats by category
- `exportTasksAsJSON()` - Export functionality
- `getUpcomingTasks()` - Get upcoming tasks

## 🔄 Data Flow

```
User Interaction
       ↓
Screen Component
       ↓
Service Layer (TaskService, ReminderService, AnalyticsService)
       ↓
AsyncStorage (Local Database)
       ↓
Persisted Data
```

## 🔐 Data Storage

- **Tasks**: Stored in AsyncStorage with key `@productivity_app_tasks`
- **Reminders**: Stored in AsyncStorage with key `@productivity_app_reminders`
- **Analytics**: Stored in AsyncStorage with key `@productivity_app_analytics`

## 🎨 Color Scheme

- **Primary**: #6366f1 (Indigo)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Amber)
- **Error**: #ef4444 (Red)
- **Background**: #f9fafb (Light Gray)
- **Text**: #1f2937 (Dark Gray)

## 📦 Key Dependencies

- **react-native** - Core framework
- **expo** - Development platform
- **@react-navigation** - Navigation library
- **async-storage** - Local data persistence
- **date-fns** - Date utilities
- **react-native-svg-charts** - Chart visualization
- **expo-notifications** - Push notifications

## 🚀 Key Features Implemented

- ✅ Task CRUD operations
- ✅ Task categorization and prioritization
- ✅ Due date management
- ✅ Task completion tracking
- ✅ Local data persistence
- ✅ Reminder scheduling
- ✅ Push notifications
- ✅ Productivity analytics
- ✅ Trend visualization
- ✅ Category-wise performance
- ✅ Daily/Weekly/Monthly summaries
- ✅ Responsive UI design
- ✅ Bottom tab navigation

## 🔮 Potential Extensions

- Cloud synchronization
- User authentication
- Data export (PDF/CSV)
- Recurring tasks
- Task notes/attachments
- Collaborative tasks
- Dark mode theme
- Multiple languages
- Advanced filtering
- Custom categories

---

All files are configured and ready for development!
