<script setup>
import { ref, onMounted, watch } from 'vue'
import SearchInput from '@/components/SearchInput.vue'
import SearchListCard from '@/components/SearchListCard.vue'
import { PhClock } from '@phosphor-icons/vue'

const places = ref([])

// Load saved places when HomeView mounts (including when coming back from the detail page)
onMounted(() => {
  const saved = localStorage.getItem('saved_places')
  if (saved) {
    places.value = JSON.parse(saved)
  }
})

// Save to localStorage whenever a place is added or deleted
watch(
  places,
  (updatedPlaces) => {
    localStorage.setItem('saved_places', JSON.stringify(updatedPlaces))
  },
  { deep: true },
)

const addPlace = (data) => {
  // Optional: prevent adding duplicate cities
  const exists = places.value.some((p) => p.location.name === data.location.name)
  if (!exists) {
    places.value.push(data)
  }
}

const deletePlace = (name) => {
  places.value = places.value.filter((p) => p.location.name !== name)
}
</script>

<template>
  <div>
    <!--Date-->
    <h1 class="text-4xl text-center mb-6">Weather App</h1>
    <div class="text-3xl text-center mb-6 flex items-center justify-center gap-2">
      <PhClock :size="32" />
      {{
        new Date().toLocaleDateString('en-us', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      }}
    </div>
    <h2 class="text-2xl text-center capitalize">
      Start by Searching For a City or Select from your saved list below
    </h2>

    <!--Search-->
    <div class="w-full mx-auto my-3 md:w-3/4">
      <SearchInput @place-data="addPlace" />
    </div>

    <!--Saved Cards Grid-->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
      <div v-for="place in places" :key="place.location.name">
        <SearchListCard :place="place" @delete-place="deletePlace" />
      </div>
    </div>
  </div>
</template>
