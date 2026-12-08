
<script setup>
import { computed } from 'vue'
import getWeatherBackground from '../utils/getWeatherBg.js'
import { PhThermometerSimple } from '@phosphor-icons/vue';

const props = defineProps({
  day: Object
})

const backgroundStyle = computed(() => {
  const code = props.day?.day?.condition?.code
  if (!code) return null

  const backgroundUrl = getWeatherBackground(code)
  if (!backgroundUrl) return null

  return {
    backgroundImage: `linear-gradient(rgba(50, 6, 79, 0.9), rgba(50, 6, 79, 0.8)), url('${backgroundUrl}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }
})
</script>

<template>
  <div
    class="mb-2 flex items-center justify-between text-white bg-cover bg-center p-4"
    :style="backgroundStyle"
  >
    <table class="w-full">
      <tr>
        <!-- Day of the week -->
        <td class="w-1/2 text-6xl">
          {{
            new Date(day.date).toLocaleDateString('en-US', {
              weekday: 'long'
            })
          }}
        </td>

        <!-- High/low temperature -->
        <td class="w-1/2 text-right text-7xl">
          {{ Math.round(day.day.maxtemp_f) }} /
          {{ Math.round(day.day.mintemp_f) }}
        </td>
      </tr>
    </table>
  </div>
</template>
