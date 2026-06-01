<template>
  <div class="bg-gradient-to-br from-gray-50 to-green-50">
    <!-- Hero Section -->
    <div class="relative h-[50vh] bg-cover bg-center" style="background-image: url('/src/Assets/safe1.jpg')">
      <div class="absolute inset-0 bg-black bg-opacity-60">
        <div class="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
          <p class="text-xl text-bold text-green-500 max-w-3xl">Experience Rwanda with East Africa's most trusted tour operator</p>
        </div>
      </div>
    </div>

    <!-- What We're Best At Section -->
    <div class="container mx-auto px-6 py-20">
      <div class="text-center mb-12">
        <span class="text-yellow-600 font-semibold text-lg">🏆 Our Expertise</span>
        <h2 class="text-4xl md:text-5xl font-bold text-green-900 mt-2 mb-4">What We're Best At</h2>
        <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
        <p class="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">Years of experience and thousands of happy travelers</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="item in servicesData.bestAt" :key="item.id" 
             class="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
          <div class="relative h-64 overflow-hidden">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
            <div class="absolute top-4 left-4 text-5xl">{{ item.icon }}</div>
          </div>
          <div class="p-6">
            <h3 class="text-2xl font-bold text-green-800 mb-2">{{ item.title }}</h3>
            <p class="text-gray-600 mb-4">{{ item.description }}</p>
            <p class="text-gray-700 text-sm mb-4">{{ item.longDescription }}</p>
            
            <div class="mb-4">
              <div class="flex flex-wrap gap-2">
                <span v-for="achievement in item.achievements" :key="achievement" 
                      class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold">
                  {{ achievement }}
                </span>
              </div>
            </div>
            
            <div class="flex justify-between items-center pt-4 border-t">
              <div>
                <p class="text-sm text-gray-500">Starting from</p>
                <p class="text-2xl font-bold text-green-700">{{ item.price }}</p>
              </div>
              <p class="text-sm text-gray-500">⏱️ {{ item.duration }}</p>
            </div>
            
            <button class="w-full mt-4 bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300">
              Book This Experience →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- What We Offer Section -->
    <div class="bg-gray-100 py-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-12">
          <span class="text-yellow-600 font-semibold text-lg">📦 Packages</span>
          <h2 class="text-4xl md:text-5xl font-bold text-green-900 mt-2 mb-4">What We Offer</h2>
          <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
          <p class="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">Tailored experiences for every type of traveler</p>
        </div>

        <div v-for="category in servicesData.whatWeOffer" :key="category.id" class="mb-16">
          <div class="flex items-center gap-3 mb-8">
            <div class="text-4xl">{{ category.icon }}</div>
            <h3 class="text-3xl font-bold text-green-800">{{ category.category }}</h3>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div v-for="service in category.services" :key="service.name" 
                 class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div class="h-48 overflow-hidden">
                <img :src="service.image" :alt="service.name" class="w-full h-full object-cover hover:scale-110 transition duration-500">
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-green-800 mb-2">{{ service.name }}</h4>
                <p class="text-gray-600 text-sm mb-4">{{ service.description }}</p>
                
                <div class="mb-4">
                  <p class="font-semibold text-green-800 mb-2 text-sm">✓ Includes:</p>
                  <ul class="space-y-1">
                    <li v-for="item in service.includes.slice(0, 4)" :key="item" class="text-sm text-gray-600 flex items-center gap-2">
                      <span class="text-green-600">•</span> {{ item }}
                    </li>
                    <li v-if="service.includes.length > 4" class="text-xs text-gray-500">+ {{ service.includes.length - 4 }} more</li>
                  </ul>
                </div>
                
                <div class="flex justify-between items-center pt-4 border-t">
                  <div>
                    <p class="text-xs text-gray-500">Price</p>
                    <p class="text-xl font-bold text-green-700">{{ service.price }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-gray-500">Duration</p>
                    <p class="text-sm font-semibold">{{ service.duration }}</p>
                  </div>
                </div>
                
                <button class="w-full mt-4 bg-green-100 text-green-800 py-2 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all duration-300">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- What We Have Section -->
    <div class="container mx-auto px-6 py-20">
      <div class="text-center mb-12">
        <span class="text-yellow-600 font-semibold text-lg">⭐ Resources & Advantages</span>
        <h2 class="text-4xl md:text-5xl font-bold text-green-900 mt-2 mb-4">What We Have</h2>
        <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
        <p class="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">The tools, team, and partnerships to give you the best experience</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="item in servicesData.whatWeHave" :key="item.id" 
             class="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
          <div class="relative h-48 overflow-hidden">
            <img :src="item.image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <div class="text-white">
                <div class="text-3xl mb-1">{{ item.icon }}</div>
                <h3 class="text-xl font-bold">{{ item.title }}</h3>
              </div>
            </div>
          </div>
          <div class="p-6">
            <p class="text-gray-700 font-semibold mb-3">{{ item.description }}</p>
            
            <div class="mb-4">
              <ul class="space-y-1">
                <li v-for="detail in item.details.slice(0, 3)" :key="detail" class="text-sm text-gray-600 flex items-start gap-2">
                  <span class="text-green-600 mt-1">✓</span> {{ detail }}
                </li>
                <li v-if="item.details.length > 3" class="text-xs text-gray-500">+ {{ item.details.length - 3 }} more advantages</li>
              </ul>
            </div>
            
            <div class="bg-green-50 p-3 rounded-lg mt-4">
              <p class="text-xs text-green-800 font-semibold">📊 {{ item.stats }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Why Choose Us Section -->
    <div class="bg-gradient-to-r from-green-900 to-green-800 py-20 text-white">
      <div class="container mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-bold mb-4">Why Choose Us?</h2>
          <div class="w-24 h-1 bg-yellow-500 mx-auto"></div>
          <p class="mt-4 text-lg">Over 10,000 travelers trust us with their Rwandan adventure</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="reason in servicesData.whyChooseUs" :key="reason.id" 
               class="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
            <div class="text-4xl mb-3">{{ reason.icon }}</div>
            <h3 class="text-xl font-bold mb-2">{{ reason.title }}</h3>
            <p class="text-gray-200">{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Call to Action -->
    <div class="container mx-auto px-6 py-16">
      <div class="bg-yellow-500 rounded-2xl p-12 text-center shadow-xl">
        <h3 class="text-3xl md:text-4xl font-bold text-green-900 mb-4">Ready to Start Your Adventure?</h3>
        <p class="text-green-900 text-lg mb-8">Contact us today for a free consultation and custom itinerary</p>
        <div class="flex gap-4 justify-center flex-wrap">
          <button class="bg-green-900 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-800 transform hover:scale-105 transition-all duration-300">
            Request a Quote
          </button>
          <button class="border-2 border-green-900 text-green-900 px-8 py-3 rounded-full font-bold text-lg hover:bg-green-900 hover:text-white transition-all duration-300">
            WhatsApp Chat 💬
          </button>
        </div>
        <p class="mt-6 text-green-900">📞 Emergency support: +250 788 123 456 | 24/7 Available</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { servicesData } from '../data/servicesdata'
import { onMounted } from 'vue'

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>