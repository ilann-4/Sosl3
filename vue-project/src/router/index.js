import { createRouter, createWebHistory } from "vue-router";

import Home from "../Views/Home.vue";
import About from "../Views/About.vue";
import Services from "../Views/services.vue";
import Destination from "../Views/destination.vue";
import Contact from "../Views/contact.vue";
import NorthernRegion from "../Views/northernregion.vue";
import EasternRegion from  "../Views/Easternregion.vue";
import WesternRegion from  "../Views/Westernregion .vue";
import SouthernRegion from  "../Views/Southernregion.vue";
import KigaliCity from "../Views/Kigalicity.vue";
import Photos from "@/Views/photos.vue";


const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/About",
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
    path: '/Northernregion',
    name: 'Northern',
    component: NorthernRegion
  },
  {
    path: '/Easternregion',
    name: 'Eastern',
    component: EasternRegion
  },
  {
    path: '/Westernregion',
    name: 'Western',
    component: WesternRegion
  },
  {
    path: '/Southernregion',
    name: 'Southern',
    component: SouthernRegion
  },
  {
    path: '/Kigalicity',
    name: 'Kigali',
    component: KigaliCity
  },
  {
    path: '/photos',
    name: 'Photos',
    component: Photos
  }
  ];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;