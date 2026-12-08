<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, BarElement, LinearScale, CategoryScale, Tooltip } from 'chart.js'
import formatHour from '@/utils/formatHour'

ChartJS.register(BarElement, LinearScale, CategoryScale, Tooltip)

const props = defineProps({
  hours: Array,
})

const BAR_COLOR = '#32064F'

const totalRain = computed(() => props.hours.reduce((total, hour) => total + hour.precip_in, 0))

const chartData = computed(() => ({
  labels: props.hours.map((hour) => formatHour(hour.time)),
  datasets: [
    {
      label: 'Rain',
      data: props.hours.map((hour) => hour.precip_in),
      backgroundColor: BAR_COLOR,
      borderRadius: { topLeft: 4, topRight: 4 },
      borderSkipped: 'bottom',
      chanceOfRain: props.hours.map((hour) => hour.chance_of_rain),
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
        label: (context) => {
          const chance = context.dataset.chanceOfRain[context.dataIndex]
          return `${context.parsed.y.toFixed(2)} in (${chance}% chance)`
        },
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { maxTicksLimit: 8, color: '#52514e' },
    },
    y: {
      beginAtZero: true,
      suggestedMax: 0.1,
      grid: { color: '#e5e4e0' },
      border: { display: false },
      ticks: { color: '#52514e', callback: (value) => `${value} in` },
    },
  },
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6 singleDayCard">
    <div class="flex items-baseline justify-between mb-2">
      <h2 class="text-3xl">Rain today</h2>
      <p class="text-2xl text-[#52514e]">{{ totalRain.toFixed(2) }} in total</p>
    </div>
    <div class="h-64">
      <Bar
        :data="chartData"
        :options="chartOptions"
        aria-label="Hourly rain amounts for today"
        role="img"
      />
    </div>
  </div>
</template>
