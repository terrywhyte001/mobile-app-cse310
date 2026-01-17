# Quick Start Guide

## Getting Started with Productivity Tracker

### Installation

1. **Install Node.js and npm** if you haven't already:
   - Download from [nodejs.org](https://nodejs.org/)

2. **Install Expo CLI**:
   ```bash
   npm install -g expo-cli
   ```

3. **Navigate to the project**:
   ```bash
   cd mobile-app-cse310
   ```

4. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the App

#### Option 1: Expo Go (Easiest for Testing)
1. Install **Expo Go** app on your phone (iOS App Store or Google Play Store)
2. Start the dev server:
   ```bash
   npm start
   ```
3. Scan the QR code with Expo Go app

#### Option 2: Android Emulator
1. Make sure you have Android Studio installed with an emulator set up
2. Start the dev server:
   ```bash
   npm start
   ```
3. Press `a` to open in Android emulator

#### Option 3: iOS Simulator (Mac Only)
1. Have Xcode installed
2. Start the dev server:
   ```bash
   npm start
   ```
3. Press `i` to open in iOS simulator

#### Option 4: Web Browser
1. Start the dev server:
   ```bash
   npm start
   ```
2. Press `w` to open web preview

### First Steps in the App

1. **Go to Tasks Tab** → Create your first task
2. **Add Details** → Fill in title, category, priority, due date
3. **Optional: Set Reminder** → Toggle reminder and set time
4. **Save** → Your task is now tracked
5. **Complete Tasks** → Check off completed tasks
6. **View Analytics** → See your productivity trends!

### Key Screens

**Tasks Screen**
- View all your tasks
- Filter by status (all, pending, completed, today)
- Create new tasks with the + button
- Mark tasks complete or delete them

**Reminders Screen**
- View all upcoming reminders
- See how long until each reminder
- Reminders sync with task creation

**Analytics Screen**
- Choose weekly or monthly view
- See productivity charts and trends
- View category breakdown
- Check daily summary

### Features to Explore

✅ **Task Management**
- Create tasks with categories and priorities
- Set due dates
- Add descriptions

🔔 **Reminders**
- Set reminders when creating tasks
- Get push notifications
- Track overdue reminders

📊 **Analytics**
- View productivity trends
- See completion rates
- Analyze by category

💾 **Offline First**
- All data stored locally
- No account needed
- Works without internet

### Tips & Tricks

1. **Organize by Category** - Use categories to keep tasks organized
2. **Use Priorities Wisely** - Mark high-priority tasks for focus
3. **Set Realistic Dates** - Due dates help with planning
4. **Review Analytics** - Check weekly to identify patterns
5. **Keep Reminders Active** - Notifications keep you on track

### Troubleshooting

**App won't start?**
```bash
# Clear cache and restart
npm start --clear
```

**Dependencies not installing?**
```bash
# Clear npm cache
npm cache clean --force
npm install
```

**Port already in use?**
```bash
# Use a different port
expo start --port 19000
```

### Project Structure

```
src/
├── screens/          # App screens (Tasks, Reminders, Analytics)
├── services/         # Business logic (Task, Reminder, Analytics)
└── components/       # Reusable UI components
```

### Next Steps

- Create your first task
- Test the reminder system
- Complete some tasks and check analytics
- Explore different views and filters
- Customize categories if needed

### Need Help?

Check the main [README.md](./README.md) for detailed documentation

---

Happy Tracking! 📊✅
