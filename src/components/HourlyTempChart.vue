<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from 'chart.js'
import formatHour from '@/utils/formatHour'

// Chart.js is tree-shaken, so each chart registers only the pieces it uses
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip)

const props = defineProps({
  hours: Array,
})

const LINE_COLOR = '#510B9B'

const chartData = computed(() => ({
  labels: props.hours.map((hour) => formatHour(hour.time)),
  datasets: [
    {
      label: 'Temperature',
      data: props.hours.map((hour) => Math.round(hour.temp_f)),
      borderColor: LINE_COLOR,
      backgroundColor: LINE_COLOR,
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 0,
      pointHoverRadius: 5,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    tooltip: {
      callbacks: {
        label: (context) => `${context.parsed.y}°F`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { maxTicksLimit: 8, color: '#52514e' },
    },
    y: {
      grid: { color: '#e5e4e0' },
      border: { display: false },
      ticks: { color: '#52514e', callback: (value) => `${value}°` },
    },
  },
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6 singleDayCard">
    <h2 class="text-3xl mb-2">Temperature By Hour</h2>
    <div class="h-64">
      <Line
        :data="chartData"
        :options="chartOptions"
        aria-label="Hourly temperature for today"
        role="img"
      />
    </div>
  </div>
</template>
