<script setup>
defineProps({
  place: Object,
})
</script>

<template>
  <div class="block bg-white/80 backdrop-blur-sm text-[#6322a9] rounded-t-lg p-8 singleDayCard">
    <div class="flex items-center justify-between gap-6 mb-20">
      <!-- Wind speed -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-wind mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">{{ place.current.wind_kph }} kp/h</p>
        <p class="text-black">wind</p>
      </div>
      <!-- Humidity level -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-droplet mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">{{ place.current.humidity }} %</p>
        <p class="text-black">humidity</p>
      </div>
      <!-- Precipitation -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-umbrella mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">{{ place.current.precip_mm }} mm</p>
        <p class="text-black">precipitation</p>
      </div>
    </div>
    <div class="flex items-center justify-between gap-6 mb-10">
      <!-- Wind direction -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-fan mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">{{ place.current.wind_dir }}</p>
        <p class="text-black">direction</p>
      </div>
      <!-- Feels like -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-temperature-half mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">
          {{ Math.round(place.current.feelslike_c) }}
        </p>
        <p class="text-black">Feels</p>
      </div>
      <!-- UV -->
      <div class="text-center flex-1">
        <i class="fa-solid fa-sun mb text-6xl"></i>
        <p class="text-3xl leading-7 text-black font-bold">{{ place.current.uv }}</p>
        <p class="text-black">UV index</p>
      </div>
    </div>
  </div>
</template>