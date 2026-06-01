<template>
  <div class="bg-gradient-to-br from-gray-50 to-green-50 min-h-screen">
    <!-- Hero Section -->
    <div class="relative h-[40vh] bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600')">
      <div class="absolute inset-0 bg-black bg-opacity-50">
        <div class="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">Rwanda Photo Gallery</h1>
          <p class="text-xl text-green-500  max-w-2xl">Discover the beauty of the Land of a Thousand Hills through our lens</p>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      <!-- Category Filters -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button 
          @click="activeCategory = 'all'" 
          :class="activeCategory === 'all' ? 'bg-green-700 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'"
          class="px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-md">
          All Photos
        </button>
        <button 
          v-for="category in photosData.categories" 
          :key="category.id"
          @click="activeCategory = category.slug"
          :class="activeCategory === category.slug ? 'bg-green-700 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'"
          class="px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-md">
          {{ category.name }}
        </button>
      </div>

      <!-- Photos Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="place in filteredPhotos" :key="place.id"
             class="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
             @click="openLightbox(place)">
          <!-- Image -->
          <div class="relative h-72 overflow-hidden">
            <img :src="place.image" :alt="place.name" 
                 class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
            
            <!-- Overlay Gradient -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 class="text-lg font-bold mb-1">{{ place.name }}</h3>
                <p class="text-sm text-gray-200">{{ place.location }}</p>
                <p class="text-xs mt-2">{{ place.description }}</p>
              </div>
            </div>
            
            <!-- Location Badge -->
            <div class="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
              📍 {{ place.location.split(',')[0] }}
            </div>
            
            <!-- Zoom Icon -->
            <div class="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="text-white text-sm">🔍</span>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="filteredPhotos.length === 0" class="text-center py-20">
        <div class="text-6xl mb-4">📸</div>
        <p class="text-gray-500 text-lg">No photos found in this category.</p>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div v-if="lightboxOpen" class="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center" @click="closeLightbox">
      <div class="relative max-w-5xl w-full mx-4" @click.stop>
        <!-- Close Button -->
        <button @click="closeLightbox" class="absolute -top-12 right-0 text-white text-3xl hover:text-yellow-400 transition">
          ✕
        </button>
        
        <!-- Image -->
        <img :src="currentPhoto.image" :alt="currentPhoto.name" class="w-full rounded-lg shadow-2xl">
        
        <!-- Caption -->
        <div class="mt-4 text-center text-white">
          <h3 class="text-2xl font-bold mb-2">{{ currentPhoto.name }}</h3>
          <p class="text-gray-300 mb-2">{{ currentPhoto.description }}</p>
          <p class="text-yellow-400">📍 {{ currentPhoto.location }}</p>
        </div>
        
        <!-- Navigation Buttons -->
        <button @click="prevPhoto" class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-3 transition">
          <span class="text-white text-2xl">←</span>
        </button>
        <button @click="nextPhoto" class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-3 transition">
          <span class="text-white text-2xl">→</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { photosData } from '../data/Photosdata'

const activeCategory = ref('all')
const lightboxOpen = ref(false)
const currentPhotoIndex = ref(0)

// Flatten all photos from all categories
const allPhotos = computed(() => {
  const photos = []
  photosData.categories.forEach(category => {
    category.places.forEach(place => {
      photos.push(place)
    })
  })
  return photos
})

// Filter photos based on active category
const filteredPhotos = computed(() => {
  if (activeCategory.value === 'all') {
    return allPhotos.value
  }
  const category = photosData.categories.find(c => c.slug === activeCategory.value)
  return category ? category.places : []
})

// Lightbox functions
const openLightbox = (photo) => {
  const index = allPhotos.value.findIndex(p => p.id === photo.id)
  currentPhotoIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = 'auto'
}

const currentPhoto = computed(() => {
  return allPhotos.value[currentPhotoIndex.value] || {}
})

const prevPhoto = () => {
  if (currentPhotoIndex.value > 0) {
    currentPhotoIndex.value--
  } else {
    currentPhotoIndex.value = allPhotos.value.length - 1
  }
}

const nextPhoto = () => {
  if (currentPhotoIndex.value < allPhotos.value.length - 1) {
    currentPhotoIndex.value++
  } else {
    currentPhotoIndex.value = 0
  }
}
</script>