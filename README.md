# overview
# Mobile App CSE310

A comprehensive personal productivity mobile app built with React Native and Expo. Track tasks, set reminders, and analyze your productivity trends.

[ Software Demo Video](https://vimeo.com/1155564632/35f7e018e3?share=copy&fl=sv&fe=ci)

### 📋 Task Management
- **Create, read, update, and delete tasks** with ease
- **Organize tasks by categories**: Work, Personal, Health, Shopping, Education
- **Priority levels**: Low, Medium, High
- **Set due dates** for each task
- **Task descriptions** for detailed notes
- **Mark tasks as complete** and track completion
- **Real-time filtering**: View all, pending, completed, or today's tasks

### 🔔 Reminder System
- **Schedule reminders** for tasks at specific times
- **Push notifications** to keep you on track
- **Upcoming reminders list** with countdown time
- **Overdue reminders** highlight
- **Easy reminder management** - view, delete, and organize reminders

### 📊 Productivity Analytics
- **Daily summary**: Track completed vs. total tasks
- **Weekly insights**: View productivity trends across 7 days
- **Monthly analytics**: Comprehensive 30-day productivity report
- **Productivity charts**: Visual line charts for trend analysis
- **Completion charts**: Bar charts showing daily completion rates
- **Category breakdown**: Performance by task category
- **Completion percentage**: Track your daily productivity percentage

### 💾 Data Persistence
- **Local storage** using AsyncStorage
- **Automatic data saving** for all tasks and reminders
- **No internet required** - works completely offline
- **Reliable data backup** across app sessions

### 🎨 User Interface
- **Clean and intuitive design** with modern UI patterns
- **Bottom tab navigation** for easy access to all sections
- **Color-coded priorities and categories** for quick identification
- **Status badges** showing task completion status
- **Interactive charts** for data visualization
- **Responsive layout** that works on all screen sizes

## Project Structure

```
mobile-app-cse310/
├── src/
│   ├── services/
│   │   ├── TaskService.js       # Task management logic
│   │   ├── ReminderService.js   # Reminder scheduling and management
│   │   └── AnalyticsService.js  # Analytics and statistics
│   ├── screens/
│   │   ├── TasksScreen.js       # Main tasks list screen
│   │   ├── TaskFormScreen.js    # Create/edit task screen
│   │   ├── TaskDetailScreen.js  # Task details screen
│   │   ├── RemindersScreen.js   # Reminders list screen
│   │   └── AnalyticsScreen.js   # Analytics dashboard screen
│   └── components/
│       ├── Cards.js             # Reusable card components
│       └── Charts.js            # Chart visualization components
├── App.js                        # Main app entry point with navigation
├── app.json                      # Expo configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Setup Steps

1. **Clone or navigate to the project folder**:
```bash
cd mobile-app-cse310
```

2. **Install dependencies**:
```bash
npm install
# or
yarn install
```

3. **Start the Expo server**:
```bash
npm start
# or
expo start
```

4. **Run on device or emulator**:
   - **iOS**: Press `i` or scan QR code with Expo Go app
   - **Android**: Press `a` or scan QR code with Expo Go app
   - **Web**: Press `w` for web preview

## Technologies Used

- **React Native** - Cross-platform mobile development
- **Expo** - Development framework and build service
- **React Navigation** - App routing and navigation
- **AsyncStorage** - Local data persistence
- **Date-fns** - Date manipulation and formatting
- **React Native Vector Icons** - Icon library
- **React Native SVG Charts** - Data visualization
- **Expo Notifications** - Push notification system
- **UUID** - Unique identifier generation

## Usage Guide

### Creating a Task
1. Go to the **Tasks** tab
2. Tap the **+** button (FAB) at the bottom
3. Fill in task details:
   - Enter task title (required)
   - Add description (optional)
   - Select category
   - Set priority level
   - Choose due date
   - Optional: Set reminder
4. Tap "Save Task"

### Setting Reminders
1. When creating a task, toggle "Set Reminder"
2. Select the reminder date and time
3. The app will notify you at the scheduled time

### Tracking Productivity
1. Go to the **Analytics** tab
2. Choose between **Weekly** or **Monthly** view
3. View:
   - Total tasks created and completed
   - Average completion percentage
   - Productivity trend line chart
   - Daily completion bar chart
   - Category-wise performance
   - Today's summary

### Managing Tasks
- **Mark as Complete**: Tap the checkbox on any task card
- **View Details**: Tap on a task card for full details
- **Edit Task**: Open task details and tap "Edit Task"
- **Delete Task**: Tap the X button on task card
- **Filter Tasks**: Use filter buttons to view by status or date

## Key Features Explained

### Task Categories
Tasks are organized into 5 categories to help you manage different areas:
- **Work**: Professional and career-related tasks
- **Personal**: Personal errands and activities
- **Health**: Health and wellness tasks
- **Shopping**: Shopping and purchases
- **Education**: Learning and educational tasks

### Priority Levels
- **High** (Red): Urgent, time-sensitive tasks
- **Medium** (Orange): Normal priority tasks
- **Low** (Green): Lower priority, flexible tasks

### Analytics Insights
- Track your daily productivity percentage
- View completion trends over time
- Identify your most productive categories
- Understand patterns in task completion

## Tips for Best Experience

1. **Set realistic deadlines** for better productivity tracking
2. **Use reminders** for important tasks to stay on track
3. **Review analytics regularly** to identify patterns
4. **Categorize tasks properly** for better organization
5. **Mark tasks complete** as soon as you finish them for accurate analytics

## Troubleshooting

### Tasks not saving?
- Check that your device has storage available
- Restart the app and try again

### Reminders not working?
- Ensure notification permissions are granted
- Check that reminder time is set to future date/time
- Restart the app

### Charts not displaying?
- Ensure you have created and completed some tasks
- Try navigating to a different screen and back

## Future Enhancements

- Cloud sync across devices
- Task collaboration and sharing
- Recurring tasks
- Custom categories and tags
- Advanced export to PDF/CSV
- Goal setting and tracking
- Integration with calendar apps
- Dark mode theme
- Multi-language support

## License

This project is open source and available for personal use.

## Support

For issues or suggestions, please create an issue in the project repository.

---

# Useful website link
[https://www.example.com](https://www.example.com)

**Built with ❤️ using React Native and Expo**
