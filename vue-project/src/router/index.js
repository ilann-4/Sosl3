import { createRouter, createWebHistory } from "vue-router";

import Home from "../Views/Home.vue";
import About from "../Views/About.vue";
import Services from "../Views/services.vue";
import Destination from "../Views/destination.vue";
import Contact from "../Views/contact.vue";

import Photos from "../Views/photos.vue";
import Videos from "../Views/videos.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },

  {
    path: "/about",
    name: "About",
    component: About
  },

  {
    path: "/services",
    name: "Services",
    component: Services
  },

  {
    path: "/destinations",
    name: "Destinations",
    component: Destination
  },

  {
    path: "/contact",
    name: "Contact",
    component: Contact
  },

  {
    path: "/photos",
    name: "Photos",
    component: Photos
  },

  {
    path: "/videos",
    name: "Videos",
    component: Videos
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;