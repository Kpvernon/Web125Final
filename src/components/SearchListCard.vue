<script setup>
import { PhCaretDoubleRight, PhTrash } from '@phosphor-icons/vue'
import { RouterLink } from 'vue-router'
defineProps({
  place: Object,
})

const emit = defineEmits(['delete-place'])

const removePlace = (placeName) => {
  emit('delete-place', placeName)
}
</script>

<template>
  <div
    class="group bg-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:bg-[#e4d7ff] flex items-center justify-between"
  >
    <p class="font-bold text-2xl">{{ place.location.name }}</p>
    <div
      class="flex controls items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-y-0"
    >
      <RouterLink
        :to="{ name: 'weather-detail', params: { city: place.location.name } }"
        :aria-label="`View weather for ${place.location.name}`"
      >
        <PhCaretDoubleRight :size="32" class="cursor-pointer opacity-50 hover:opacity-100" />
      </RouterLink>
      <PhTrash
        :size="32"
        class="cursor-pointer opacity-50 hover:opacity-100"
        @click="removePlace(place.location.name)"
      />
    </div>
  </div>
</template>

<style scoped>
</style>