import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { LineChart, BarChart } from 'react-native-svg-charts';
import { useFocusEffect } from '@react-navigation/native';
import { TaskService } from '../services/TaskService';
import { AnalyticsService } from '../services/AnalyticsService';
import { StatCard, CategoryProgressBar } from '../components/Cards';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [period, setPeriod] = useState('weekly');
  const [weeklyStats, setWeeklyStats] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState(null);
  const [dailyStats, setDailyStats] = useState(null);
  const [categoryStats, setCategoryStats] = useState([]);
  const [chartData, setChartData] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadAnalytics();
    }, [])
  );

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const weekly = await AnalyticsService.getWeeklySummary();
      const monthly = await AnalyticsService.getMonthlySummary();
      const daily = await AnalyticsService.getDailySummary();
      const tasks = await TaskService.getAllTasks();
      const categories = await AnalyticsService.getCategoryStats(tasks);

      setWeeklyStats(weekly);
      setMonthlyStats(monthly);
      setDailyStats(daily);
      setCategoryStats(categories);

      if (period === 'weekly') {
        setChartData(weekly.details);
      } else {
        setChartData(monthly.details);
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodChange = (newPeriod) => {
    setPeriod(newPeriod);
    if (newPeriod === 'weekly' && weeklyStats) {
      setChartData(weeklyStats.details);
    } else if (newPeriod === 'monthly' && monthlyStats) {
      setChartData(monthlyStats.details);
    }
  };

  const lineChartData = chartData.map(item => item.percentage || 0);
  const barChartData = chartData.map(item => item.completed || 0);

  const currentStats = period === 'weekly' ? weeklyStats : monthlyStats;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <TouchableOpacity
            style={[
              styles.periodBtn,
              period === 'weekly' && styles.periodBtnActive,
            ]}
            onPress={() => handlePeriodChange('weekly')}
          >
            <Text
              style={[
                styles.periodBtnText,
                period === 'weekly' && styles.periodBtnTextActive,
              ]}
            >
              Weekly
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodBtn,
              period === 'monthly' && styles.periodBtnActive,
            ]}
            onPress={() => handlePeriodChange('monthly')}
          >
            <Text
              style={[
                styles.periodBtnText,
                period === 'monthly' && styles.periodBtnTextActive,
              ]}
            >
              Monthly
            </Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        {loading ? (
          <ActivityIndicator size="large" color="#10b981" style={styles.loader} />
        ) : currentStats ? (
          <>
            <View style={styles.statsGrid}>
              <StatCard
                icon="assignment-turned-in"
                label={`Completed (${period})`}
                value={currentStats.totalCompleted}
                color="#10b981"
              />
              <StatCard
                icon="assignment"
                label={`Created (${period})`}
                value={currentStats.totalCreated}
                color="#6366f1"
              />
              <StatCard
                icon="trending-up"
                label={`Avg Completion`}
                value={`${currentStats.averagePercentage}%`}
                color="#f59e0b"
              />
            </View>

            {/* Charts */}
            {chartData.length > 0 && (
              <>
                {/* Productivity Trend Line Chart */}
                <View style={styles.chartContainer}>
                  <View style={styles.chartHeader}>
                    <Text style={styles.chartTitle}>Productivity Trend</Text>
                    <Text style={styles.chartSubtitle}>Daily percentage</Text>
                  </View>
                  <LineChart
                    style={{ height: 200, marginVertical: 16 }}
                    data={lineChartData}
                    svg={{
                      stroke: '#10b981',
                      strokeWidth: 2,
                    }}
                    contentInset={{ top: 10, bottom: 10, left: 0, right: 0 }}
                    curve="monotonic"
                  />
                </View>

                {/* Completion Bar Chart */}
                <View style={styles.chartContainer}>
                  <View style={styles.chartHeader}>
                    <Text style={styles.chartTitle}>Tasks Completed</Text>
                    <Text style={styles.chartSubtitle}>Daily completed count</Text>
                  </View>
                  <BarChart
                    style={{ height: 200, marginVertical: 16 }}
                    data={barChartData}
                    svg={{ fill: '#6366f1' }}
                    contentInset={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  />
                </View>
              </>
            )}

            {/* Category Statistics */}
            {categoryStats.length > 0 && (
              <View style={styles.categorySection}>
                <Text style={styles.sectionTitle}>Category Breakdown</Text>
                {categoryStats.map(category => (
                  <CategoryProgressBar
                    key={category.category}
                    category={category.category}
                    completed={category.completed}
                    total={category.total}
                    percentage={category.percentage}
                  />
                ))}
              </View>
            )}

            {/* Daily Stats Card */}
            {dailyStats && (
              <View style={styles.dailyStatsCard}>
                <View style={styles.dailyStatsHeader}>
                  <Text style={styles.dailyStatsTitle}>Today's Summary</Text>
                  <Text style={styles.dailyStatsDate}>
                    {new Date().toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.dailyStatsContent}>
                  <View style={styles.dayStat}>
                    <MaterialIcons name="done-all" size={24} color="#10b981" />
                    <Text style={styles.dayStatLabel}>Completed</Text>
                    <Text style={styles.dayStatValue}>{dailyStats.completed}</Text>
                  </View>
                  <View style={styles.dayStat}>
                    <MaterialIcons name="assignment" size={24} color="#6366f1" />
                    <Text style={styles.dayStatLabel}>Total</Text>
                    <Text style={styles.dayStatValue}>{dailyStats.total}</Text>
                  </View>
                  <View style={styles.dayStat}>
                    <MaterialIcons name="show-chart" size={24} color="#f59e0b" />
                    <Text style={styles.dayStatLabel}>Percentage</Text>
                    <Text style={styles.dayStatValue}>
                      {dailyStats.percentage}%
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Insights */}
            <View style={styles.insightsCard}>
              <Text style={styles.insightsTitle}>Insights</Text>
              <View style={styles.insight}>
                <MaterialIcons name="lightbulb" size={20} color="#f59e0b" />
                <Text style={styles.insightText}>
                  {currentStats.totalCompleted > 0
                    ? `Great job! You've completed ${currentStats.totalCompleted} tasks this ${period}`
                    : `Start creating tasks to track your productivity`}
                </Text>
              </View>
              <View style={styles.insight}>
                <MaterialIcons name="trending-up" size={20} color="#10b981" />
                <Text style={styles.insightText}>
                  Your average completion rate is {currentStats.averagePercentage}%
                </Text>
              </View>
            </View>
          </>
        ) : null}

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
  periodSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  periodBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
  },
  periodBtnActive: {
    backgroundColor: '#10b981',
  },
  periodBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
  },
  periodBtnTextActive: {
    color: '#fff',
  },
  statsGrid: {
    marginBottom: 20,
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartHeader: {
    marginBottom: 8,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  chartSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  categorySection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  dailyStatsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dailyStatsHeader: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  dailyStatsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  dailyStatsDate: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  dailyStatsContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  dayStat: {
    alignItems: 'center',
    gap: 4,
  },
  dayStatLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  dayStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  insightsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  insightsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  insight: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  insightText: {
    flex: 1,
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 18,
  },
  loader: {
    marginTop: 40,
  },
});
