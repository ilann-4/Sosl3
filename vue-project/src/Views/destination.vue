<template>
  <div class="bg-gradient-to-br from-gray-50 to-green-50">
    <!-- Hero Section -->
    <div class="relative h-[60vh] bg-cover bg-center" :style="{ backgroundImage: `url(${data.heroImage})` }">
      <div class="absolute inset-0 bg-white bg-opacity-50">
        <div class="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <h1 class="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
            {{ data.name }}
          </h1>
          <p class="text-2xl text-yellow-400 mb-6 italic">{{ data.tagline }}</p>
          <p class="text-xl text-white max-w-3xl">{{ data.description }}</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mx-auto px-6 py-16">
      
      <!-- Places Cards Section -->
      <div class="mb-20">
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-bold text-green-900 mb-4">✨ Touristic Places ✨</h2>
          <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
          <p class="text-gray-600 mt-4 text-lg">Discover the most amazing destinations in {{ data.name }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="place in data.places" :key="place.id" 
               class="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
            
            <!-- Image Container -->
            <div class="relative h-64 overflow-hidden">
              <img :src="place.image" :alt="place.name" 
                   class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
              
              <!-- Overlay Badge -->
              <div class="absolute top-4 right-4 bg-yellow-500 text-green-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                🌟 Best: {{ place.bestTime }}
              </div>
              
              <!-- Gradient Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <!-- Content -->
            <div class="p-6">
              <h3 class="text-2xl font-bold text-green-800 mb-3 group-hover:text-yellow-600 transition-colors">
                {{ place.name }}
              </h3>
              <p class="text-gray-600 leading-relaxed mb-4">{{ place.description }}</p>
              
              <!-- Activities Tags -->
              <div class="mb-4">
                <p class="text-sm font-semibold text-green-800 mb-2">🎯 Activities:</p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="activity in place.activities" :key="activity" 
                        class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    {{ activity }}
                  </span>
                </div>
              </div>
              
              <!-- Book Button -->
              <button @click="bookTour(place.name)" 
                      class="w-full mt-4 bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
                Book This Experience →
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Videos Section -->
      <div class="mb-20">
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-bold text-green-900 mb-4">🎥 Experience Videos 🎥</h2>
          <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
          <p class="text-gray-600 mt-4 text-lg">Watch and get inspired before your visit</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div v-for="video in data.videos" :key="video.id" 
               class="bg-white rounded-2xl shadow-xl overflow-hidden group">
            <div class="relative pb-[56.25%] h-0 bg-black">
              <!-- Video Thumbnail with Play Button -->
              <div class="absolute inset-0 bg-cover bg-center cursor-pointer" 
                   :style="{ backgroundImage: `url(${video.thumbnail || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600'})` }"
                   @click="playVideo(video.url)">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-all">
                  <div class="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-green-800 mb-2">{{ video.title }}</h3>
              <p class="text-gray-600">Watch this amazing video to see the beauty of {{ data.name }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Travel Tips Section -->
      <div class="bg-gradient-to-r from-green-900 to-green-800 rounded-2xl p-8 text-white">
        <h3 class="text-2xl font-bold mb-4 flex items-center">
          <span class="text-3xl mr-2">💡</span> Travel Tips for {{ data.name }}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="(tip, index) in getTravelTips(data.id)" :key="index" class="flex items-start space-x-2">
            <span class="text-yellow-400 font-bold">{{ index + 1 }}.</span>
            <span>{{ tip }}</span>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="mt-16 text-center">
        <div class="bg-yellow-500 rounded-2xl p-10 shadow-xl">
          <h3 class="text-3xl font-bold text-green-900 mb-4">Ready for Adventure?</h3>
          <p class="text-green-900 text-lg mb-6">Book your {{ data.name }} tour today and create unforgettable memories!</p>
          <button class="bg-green-900 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-800 transform hover:scale-105 transition-all duration-300 shadow-lg">
            Plan Your Trip Now 🎒
          </button>
        </div>
      </div>
    </div>

    <!-- Video Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" @click.self="closeModal">
      <div class="relative w-full max-w-4xl">
        <button @click="closeModal" class="absolute -top-12 right-0 text-white text-3xl hover:text-yellow-400">&times;</button>
        <div class="relative pb-[56.25%] h-0">
          <iframe :src="currentVideo" class="absolute top-0 left-0 w-full h-full rounded-lg" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { tourismData } from '../data/tourismdata.js'

const props = defineProps({
  region: {
    type: String,
    required: true
  }
})

const data = ref({})
const showModal = ref(false)
const currentVideo = ref('')

// Load region data
onMounted(() => {
  data.value = tourismData[props.region] || tourismData.northern
  window.scrollTo(0, 0)
})

// Travel tips for each region
const getTravelTips = (regionId) => {
  const tips = {
    northern: [
      'Book gorilla permits 3-6 months in advance',
      'Pack warm clothes - temperatures can drop to 5°C',
      'Bring waterproof hiking boots and gloves',
      'Hire a professional guide from RDB',
      'Respect the 7-meter distance from gorillas'
    ],
    eastern: [
      'Use a 4x4 vehicle for game drives',
      'Start safaris at 6 AM for best wildlife viewing',
      'Bring binoculars and zoom lens camera',
      'Use mosquito repellent (malaria area)',
      'Stay minimum 2 days in Akagera'
    ],
    western: [
      'Best chimpanzee trekking during dry season',
      'Bring rain gear for Nyungwe Forest',
      'Book canopy walk tickets in advance',
      'Try local fish dishes at Lake Kivu',
      'Weekends are busy at Gisenyi beach'
    ],
    southern: [
      'Hire local guides for historical sites',
      'Visit museums in morning hours',
      'Respect dress code at memorial sites',
      'Photography allowed but ask first',
      'Learn basic Kinyarwanda greetings'
    ],
    kigali: [
      'Use Moto-taxis for quick city travel',
      'Visit markets in the morning',
      'Book art classes in advance',
      'Try local coffee shops',
      'City is very safe for walking'
    ]
  }
  return tips[regionId] || tips.northern
}

const bookTour = (placeName) => {
  alert(`✨ Booking request sent for: ${placeName}\n\nA travel expert will contact you within 24 hours!`)
}

const playVideo = (videoUrl) => {
  currentVideo.value = videoUrl
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  currentVideo.value = ''
}
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}
</style>