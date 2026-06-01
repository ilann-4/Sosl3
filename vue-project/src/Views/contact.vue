<template>
  <div class="bg-gradient-to-br from-gray-50 to-green-50 min-h-screen">
    <!-- Hero Section -->
    <div class="relative h-[40vh] bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1578659242544-fa2eea5a1c5a?w=1600')">
      <div class="absolute inset-0 bg-black bg-opacity-60">
        <div class="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 class="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p class="text-xl text-green-500 max-w-2xl">We're here to help plan your perfect Rwandan adventure</p>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      <!-- Contact Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <!-- Phone Card -->
        <div class="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="text-5xl mb-4">📞</div>
          <h3 class="text-xl font-bold text-green-800 mb-2">Phone Numbers</h3>
          <p class="text-gray-600 mb-1">+250 795017807</p>
          <p class="text-gray-600 mb-1">+250 788761468</p>
          <p class="text-gray-500 text-sm mt-2">24/7 Emergency Support</p>
        </div>

        <!-- Email Card -->
        <div class="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="text-5xl mb-4">📧</div>
          <h3 class="text-xl font-bold text-green-800 mb-2">Email Addresses</h3>
          <p class="text-gray-600 mb-1">Visitrwanda@gmail.com</p>
          <p class="text-gray-600 mb-1">mugishailan30@gmail.com</p>
          <p class="text-gray-500 text-sm mt-2">Response within 2 hours</p>
        </div>

        <!-- Office Card -->
        <div class="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="text-5xl mb-4">📍</div>
          <h3 class="text-xl font-bold text-green-800 mb-2">Office Location</h3>
          <p class="text-gray-600 mb-1">KG 541 St, Kacyiru</p>
          <p class="text-gray-600 mb-1">P.O. Box 4567</p>
          <p class="text-gray-600 mb-1">Kigali, Rwanda</p>
          <p class="text-gray-500 text-sm mt-2">Mon-Fri: 8AM-6PM</p>
        </div>

        <!-- WhatsApp Card -->
        <div class="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="text-5xl mb-4">💬</div>
          <h3 class="text-xl font-bold text-green-800 mb-2">WhatsApp</h3>
          <p class="text-gray-600 mb-1">+250 795017807 </p>
          <p class="text-gray-600 mb-1">+250 788520070 </p>
          <button class="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition">
            Chat Now 💬
          </button>
          <p class="text-gray-500 text-sm mt-2">Instant response</p>
        </div>
      </div>

      <!-- Contact Form & Map Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <!-- Contact Form -->
        <div class="bg-white rounded-2xl shadow-xl p-8">
          <h3 class="text-2xl font-bold text-green-800 mb-2">Send Us a Message</h3>
          <p class="text-gray-600 mb-6">We'll get back to you within 24 hours</p>
          
          <form @submit.prevent="submitForm" class="space-y-5">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-gray-700 font-semibold mb-2">Full Name *</label>
                <input type="text" v-model="form.name" required
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200">
              </div>
              <div>
                <label class="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input type="tel" v-model="form.phone"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200">
              </div>
            </div>
            
            <div>
              <label class="block text-gray-700 font-semibold mb-2">Email Address *</label>
              <input type="email" v-model="form.email" required
                     class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200">
            </div>
            
            <div>
              <label class="block text-gray-700 font-semibold mb-2">Subject *</label>
              <select v-model="form.subject" required
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200">
                <option value="">Select a subject</option>
                <option>General Inquiry</option>
                <option>Tour Booking</option>
                <option>Group Travel</option>
                <option>Custom Itinerary</option>
                <option>Business Partnership</option>
                <option>Feedback/Complaint</option>
              </select>
            </div>
            
            <div>
              <label class="block text-gray-700 font-semibold mb-2">Message *</label>
              <textarea v-model="form.message" rows="5" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
                        placeholder="Tell us about your travel plans, number of people, preferred dates..."></textarea>
            </div>
            
            <div class="flex items-center gap-3">
              <input type="checkbox" v-model="form.newsletter" class="w-4 h-4 text-green-600">
              <label class="text-gray-600">Subscribe to our newsletter for travel tips and special offers</label>
            </div>
            
            <button type="submit" 
                    class="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300">
              Send Message 📧
            </button>
            
            <p class="text-center text-gray-500 text-sm">* Required fields | We respect your privacy</p>
          </form>
        </div>

        <!-- Map & Business Hours -->
        <div class="space-y-8">
          <!-- Map -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="h-64 bg-gray-200 flex items-center justify-center">
              <div class="text-center p-4">
                <div class="text-6xl mb-2">🗺️</div>
                <p class="text-gray-600">Google Maps Location</p>
                <p class="text-sm text-gray-500 mt-2">KG 541 St, Kacyiru, Kigali</p>
              </div>
            </div>
            <div class="p-4 bg-gray-50">
              <p class="text-center text-gray-600">📍 Located in Kacyiru, Kigali - Opposite Rwanda Development Board</p>
            </div>
          </div>

          <!-- Business Hours -->
          <div class="bg-white rounded-2xl shadow-xl p-8">
            <h3 class="text-2xl font-bold text-green-800 mb-4">🕒 Business Hours</h3>
            <div class="space-y-3">
              <div class="flex justify-between items-center pb-2 border-b">
                <span class="font-semibold text-gray-700">Monday - Friday:</span>
                <span class="text-gray-600">8:00 AM - 6:00 PM</span>
              </div>
              <div class="flex justify-between items-center pb-2 border-b">
                <span class="font-semibold text-gray-700">Saturday:</span>
                <span class="text-gray-600">9:00 AM - 4:00 PM</span>
              </div>
              <div class="flex justify-between items-center pb-2 border-b">
                <span class="font-semibold text-gray-700">Sunday:</span>
                <span class="text-gray-600">Closed (Emergency support available)</span>
              </div>
              <div class="flex justify-between items-center pt-2">
                <span class="font-semibold text-gray-700">24/7 Emergency:</span>
                <span class="text-green-600 font-bold">+250 788 123 456</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Social Media Links -->
      <div class="bg-gradient-to-r from-green-900 to-green-800 rounded-2xl p-10 text-white text-center mb-16">
        <h3 class="text-3xl font-bold mb-4">Connect With Us</h3>
        <p class="mb-8 text-lg">Follow us on social media for travel inspiration and special offers</p>
        <div class="flex justify-center gap-6 flex-wrap">
          <a href="https://github.com/ilann-4" class="bg-white/20 hover:bg-white/30 p-4 rounded-full transition-all duration-300 text-3xl hover:scale-110">
            ⚜️
          </a>
          <a href="https://www.instagram.com/___.ilann/" class="bg-white/20 hover:bg-white/30 p-4 rounded-full transition-all duration-300 text-3xl hover:scale-110">
            ♟️
          </a>
          <a href="#" class="bg-white/20 hover:bg-white/30 p-4 rounded-full transition-all duration-300 text-3xl hover:scale-110">
            ⚡
          </a>
          <a href="#" class="bg-white/20 hover:bg-white/30 p-4 rounded-full transition-all duration-300 text-3xl hover:scale-110">
            ❕
          </a>
          <a href="#" class="bg-white/20 hover:bg-white/30 p-4 rounded-full transition-all duration-300 text-3xl hover:scale-110">
            🩸
          </a>
        </div>
      </div>

      <!-- FAQ Section -->
      <div>
        <h3 class="text-3xl font-bold text-green-900 text-center mb-8">Frequently Asked Questions</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white rounded-xl p-6 shadow-md">
            <h4 class="font-bold text-green-800 mb-2">❓ How do I book a tour?</h4>
            <p class="text-gray-600">You can book directly through our website, call us, or visit our office. A 30% deposit is required to confirm all bookings.</p>
          </div>
          <div class="bg-white rounded-xl p-6 shadow-md">
            <h4 class="font-bold text-green-800 mb-2">❓ What payment methods do you accept?</h4>
            <p class="text-gray-600">We accept Visa, Mastercard, American Express, bank transfer, Mobile Money, and cash (USD or RWF).</p>
          </div>
          <div class="bg-white rounded-xl p-6 shadow-md">
            <h4 class="font-bold text-green-800 mb-2">❓ Can I cancel or change my booking?</h4>
            <p class="text-gray-600">Yes, free cancellation up to 14 days before tour. Changes subject to availability and permit policies.</p>
          </div>
          <div class="bg-white rounded-xl p-6 shadow-md">
            <h4 class="font-bold text-green-800 mb-2">❓ Do I need a visa to visit Rwanda?</h4>
            <p class="text-gray-600">Most nationalities get visa on arrival ($50) or e-visa online. We can assist with visa applications.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { onMounted } from 'vue'

const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
  newsletter: false
})

const submitForm = () => {
  alert(`✅ Thank you ${form.name}!\n\nWe'll respond to ${form.email} within 24 hours.`)
  
  // Reset form
  Object.assign(form, {
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    newsletter: false
  })
}

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>