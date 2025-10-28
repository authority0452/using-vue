<template>
  <div class="app">
    <Navbar v-if="!isAuthPage" />
    <router-view />
    <Footer v-if="!isAuthPage" />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";


const route = useRoute();
const isAuthPage = computed(() =>
  ["/login", "/signup"].includes(route.path)
);
</script>
