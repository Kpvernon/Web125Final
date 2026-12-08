<script setup>
import { ref, computed } from 'vue'
import BorderLine from './BorderLine.vue'
import WeatherInfo from './WeatherInfo.vue'
import WeatherForecastDay from './WeatherForecastDay.vue'
import getWeatherBackground from '../utils/getWeatherBg.js'

const props = defineProps({
  place: Object,
})

const backgroundStyle = computed(() => {
  const backgroundUrl = getWeatherBackground(
    props.place.current.condition.code,
    props.place.current.is_day === 1,
  )
  if (!backgroundUrl) return null

  return {
    backgroundImage: `linear-gradient(rgba(50, 6, 79, 0.45), rgba(50, 6, 79, 0.6)), url('${backgroundUrl}')`,
  }
})

const emit = defineEmits(['delete-place'])

const showDetail = ref(false)

const removePlace = (placeName) => {
  emit('delete-place', placeName)
  showDetail.value = false
}
</script>

<template>
  <div class="text-white p-15 gap-6 mb-6 relative isolate overflow-hidden singleDayCard">
    <!-- background layer: masked separately so only the image fades at the edges, not the text -->
    <div
      :class="place.current.is_day === 1 ? 'bg-day' : 'bg-night'"
      :style="backgroundStyle"
      class="weather-card__background absolute inset-0 -z-10 bg-cover bg-center"
    ></div>

    <!-- Location & time -->
    <div class="mb-2 flex justify-between items-center">
      <div class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-location-dot"></i>
        <h1 class="text-3xl">{{ place.location.name }}</h1>
      </div>
      <div class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-clock"></i>
        <h1 class="text-3xl">
          {{
            new Date(place.location.localtime).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            })
          }}
        </h1>
      </div>
    </div>

    <!-- current weather -->
    <div class="text-center flex-1">
      <h1 class="text-[250px] leading-[1] mb-2">{{ Math.round(place.current.temp_f) }}&deg;</h1>
      <!--<p class="text-2xl">{{ place.current.condition.text }}</p>-->
    </div>

    <!-- forecast
    <div v-for="(day, idx) in place.forecast.forecastday" :key="idx">
      <WeatherForecastDay :day="day" />
    </div> -->

    <!-- forecast btn -->
  </div>
  <div>
    <WeatherInfo :place="place" @remove-place="removePlace(place.location.name)" class="mb-6" />
  </div>
</template>

<style scoped>
.weather-card__background {
  mask-image:
    linear-gradient(to bottom, transparent, black 5%, black 90%, transparent),
    linear-gradient(to right, transparent, black 3%, black 97%, transparent);
  mask-composite: intersect;
  -webkit-mask-image:
    linear-gradient(to bottom, transparent, black 5%, black 90%, transparent),
    linear-gradient(to right, transparent, black 3%, black 97%, transparent);
  -webkit-mask-composite: source-in;
  background-position: center center;
  background-size: cover; background-color: #8ec5fc;
}
</style>
