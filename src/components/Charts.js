import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LineChart, BarChart, ProgressChart } from 'react-native-svg-charts';

export const ProductivityChart = ({ data, height = 200 }) => {
  const chartData = data.map(item => item.percentage || 0);

  return (
    <View style={styles.chartContainer}>
      <LineChart
        style={{ height }}
        data={chartData}
        svg={{
          stroke: '#6366f1',
          strokeWidth: 2,
          fill: '#6366f1',
        }}
        contentInset={{ top: 20, bottom: 20 }}
        curve="monotonic"
      />
    </View>
  );
};

export const CompletionChart = ({ data, height = 200 }) => {
  const completed = data.map(item => item.completed || 0);

  return (
    <View style={styles.chartContainer}>
      <BarChart
        style={{ height }}
        data={completed}
        svg={{ fill: '#10b981' }}
        contentInset={{ top: 20, bottom: 20, left: 10, right: 10 }}
      />
    </View>
  );
};

export const ProgressChartComponent = ({ data, height = 150 }) => {
  const chartData = {
    labels: data.map(item => item.category),
    data: data.map(item => item.percentage / 100),
  };

  return (
    <View style={styles.chartContainer}>
      <ProgressChart
        style={{ height }}
        data={chartData}
        width={350}
        height={height}
        strokeWidth={8}
        radius={32}
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
          barPercentage: 0.5,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
});
