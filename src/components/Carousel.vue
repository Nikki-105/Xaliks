<template>
  <div class="relative w-full overflow-hidden rounded-lg shadow-lg">
    <div
      class="flex transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <div
        v-for="slide in slides"
        :key="slide.id"
        class="flex-shrink-0 w-full"
      >
        <img :src="slide.image" :alt="slide.alt" class="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover rounded-lg shadow-md" />
      </div>
    </div>
    <button
      @click="prev"
      class="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition"
      aria-label="Previous Slide"
    >
      ‹
    </button>
    <button
      @click="next"
      class="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition"
      aria-label="Next Slide"
    >
      ›
    </button>
    <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
      <button
        v-for="(slide, index) in slides"
        :key="slide.id"
        @click="goTo(index)"
        :class="['w-4 h-4 rounded-full transition-all duration-300', currentIndex === index ? 'bg-blue-600 scale-125 shadow-lg' : 'bg-gray-400 hover:bg-blue-400']"
        aria-label="'Go to slide ' + (index + 1)"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()
const slides = ref(store.carouselSlides)

const currentIndex = ref(0)
let intervalId = null

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.value.length
}

const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.value.length) % slides.value.length
}

const goTo = (index) => {
  currentIndex.value = index
}

const startAutoScroll = () => {
  intervalId = setInterval(() => {
    next()
  }, 3000)
}

const stopAutoScroll = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

watch(
  () => store.carouselSlides,
  (newSlides) => {
    slides.value = newSlides
    if (currentIndex.value >= newSlides.length) {
      currentIndex.value = 0
    }
  }
)

onMounted(() => {
  startAutoScroll()
})

onBeforeUnmount(() => {
  stopAutoScroll()
})
</script>

<style scoped>
/* Add any additional styling if needed */
</style>
