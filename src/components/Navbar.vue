<template>
  <nav class="navbar">
    <h2>🎟️ TicketApp</h2>
    <div class="nav-links">
      <router-link to="/dashboard">Dashboard</router-link>
      <router-link to="/tickets">Tickets</router-link>
      <button @click="logout">Logout</button>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from "vue-router";
import { clearSession } from "../store/session";

const router = useRouter();
const logout = () => {
  clearSession();
  router.push("/login");
};
</script>
