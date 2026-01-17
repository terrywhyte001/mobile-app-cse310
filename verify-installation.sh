#!/bin/bash
# Installation Verification Script
# Run this to verify all files are in place

echo "🔍 Verifying Productivity Tracker App Installation..."
echo ""

# Check root files
echo "📁 Checking root files..."
files_ok=0
files_total=0

check_file() {
  files_total=$((files_total + 1))
  if [ -f "$1" ]; then
    echo "✅ $1"
    files_ok=$((files_ok + 1))
  else
    echo "❌ $1 (MISSING)"
  fi
}

check_file "App.js"
check_file "app.json"
check_file "babel.config.js"
check_file "package.json"
check_file ".gitignore"

echo ""
echo "📁 Checking documentation..."
check_file "README.md"
check_file "QUICKSTART.md"
check_file "DEVELOPMENT.md"
check_file "PROJECT_FILES.md"
check_file "SUMMARY.md"

echo ""
echo "📁 Checking service files..."
check_file "src/services/TaskService.js"
check_file "src/services/ReminderService.js"
check_file "src/services/AnalyticsService.js"

echo ""
echo "📁 Checking screen files..."
check_file "src/screens/TasksScreen.js"
check_file "src/screens/TaskFormScreen.js"
check_file "src/screens/TaskDetailScreen.js"
check_file "src/screens/RemindersScreen.js"
check_file "src/screens/AnalyticsScreen.js"

echo ""
echo "📁 Checking component files..."
check_file "src/components/Cards.js"
check_file "src/components/Charts.js"

echo ""
echo "📁 Checking utility files..."
check_file "src/utils/helpers.js"

echo ""
echo "📁 Checking node_modules..."
if [ -d "node_modules" ]; then
  echo "✅ node_modules directory exists"
else
  echo "⚠️  node_modules not found (need to run: npm install)"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 Installation Status: $files_ok/$files_total files found"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ "$files_ok" -eq "$files_total" ]; then
  echo "✅ All files are in place!"
  echo ""
  echo "Next steps:"
  echo "1. Run: npm install"
  echo "2. Run: npm start"
  echo "3. Open in Expo Go or emulator"
  exit 0
else
  echo "⚠️  Some files are missing. Please check the output above."
  exit 1
fi
