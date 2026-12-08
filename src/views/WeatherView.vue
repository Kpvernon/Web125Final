<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { PhCaretDoubleLeft } from '@phosphor-icons/vue'
import WeatherCard from '@/components/WeatherCard.vue'
import HourlyTempChart from '@/components/HourlyTempChart.vue'
import HourlyRainChart from '@/components/HourlyRainChart.vue'
import WeatherForecastDay from '@/components/WeatherForecastDay.vue'

const API_KEY = '9de90b2fc8a7468ab20172159260212'
const STORAGE_KEY = 'saved_places'

const route = useRoute()
const router = useRouter()

const place = ref(null)
const errorMessage = ref('')

const getSavedPlaces = () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return []
  return JSON.parse(saved)
}

const fetchWeather = async (query) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(query)}&days=3&aqi=no&alerts=no`,
    )
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)
    return await response.json()
  } catch (error) {
    console.error(error)
    return null
  }
}

const loadPlace = async () => {
  const cityName = route.params.city
  const savedPlace = getSavedPlaces().find((saved) => saved.location.name === cityName)

  if (savedPlace) place.value = savedPlace

  const query = savedPlace ? `${savedPlace.location.lat},${savedPlace.location.lon}` : cityName
  const freshPlace = await fetchWeather(query)

  if (freshPlace) {
    place.value = freshPlace
    return
  }

  if (!place.value) errorMessage.value = `Couldn't load weather for ${cityName}.`
}

const deletePlace = (name) => {
  const remainingPlaces = getSavedPlaces().filter((saved) => saved.location.name !== name)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(remainingPlaces))
  router.push({ name: 'saved-list' })
}

onMounted(() => {
  loadPlace()
})


function setCheck(toggleResult){
  if (toggleResult){
    const items = document.getElementsByClassName("singleDayCard");
    for( var i= 0; i < items.length; i++){
      items[i].className += " hidden";
    }
    const thirdDay = document.getElementsByClassName("threeDayCard");
    for( var i= 0; i < thirdDay.length; i++){
      thirdDay[i].classList.remove("hidden");
    }
  }
  else{
    const items = document.getElementsByClassName("singleDayCard");
    for( var i= 0; i < items.length; i++){
      items[i].classList.remove("hidden");
    }
    const thirdDay = document.getElementsByClassName("threeDayCard");
    for( var i= 0; i < thirdDay.length; i++){
      thirdDay[i].className += " hidden";
    }
  }
}
</script>

<template>
  <div>
    <RouterLink
      :to="{ name: 'saved-list' }"
      class="inline-flex items-center gap-1 mb-6 opacity-70 hover:opacity-100 transition-opacity duration-300"
    >
      <PhCaretDoubleLeft :size="24" />
      Back to saved locations
    </RouterLink>

    <div class="flex justify-center items-center my-4 gap-4">
      <button class="bg-[#e3dbf3] border-2 border-solid border-black transition-all duration-300 ease-in-out py-2 px-8 text-xl font-bold hover:bg-fuchsia-300 cursor-pointer" @click="setCheck(false)">1 Day</button>
      <button class="bg-[#e3dbf3] border-2 border-solid border-black transition-all duration-300 ease-in-out py-2 px-8 text-xl font-bold hover:bg-fuchsia-300 cursor-pointer" @click="setCheck(true)">3 Day</button>
    </div>

    <template v-if="place">
      <WeatherCard :place="place" @delete-place="deletePlace"/>

      <!-- forecastday[0] is today; its hour array has 24 entries, midnight to 11 PM -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <HourlyTempChart :hours="place.forecast.forecastday[0].hour" />
        <HourlyRainChart :hours="place.forecast.forecastday[0].hour" />
        
      </div>
      <div class="threeDayCard hidden">
        <div v-for="(day, idx) in place.forecast.forecastday" :key="idx">
      <WeatherForecastDay :day="day" />
    </div>
      </div>
    </template>
    <p v-else-if="errorMessage" class="text-center text-xl">{{ errorMessage }}</p>
    <p v-else class="text-center text-xl">Loading...</p>
    
  </div>
</template>

<style scoped>
.hidden{
  display: none !important;
}
</style>